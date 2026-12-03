import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/',
    tbValidator(
      'query',
      Type.Object({
        owner: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
        query: Type.Optional(Type.String()),
        sortBy: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator('query', Type.Object({ detailed: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        slug: Type.Optional(
          Type.String({
            maxLength: 50,
            description: 'The new slug for the organization, which needs to be unique.',
          }),
        ),
        name: Type.Optional(
          Type.String({ maxLength: 64, description: 'The new name for the organization.' }),
        ),
        isEarlyAdopter: Type.Optional(
          Type.Boolean({
            description:
              "Specify `true` to opt-in to new features before they're released to the public.",
          }),
        ),
        hideAiFeatures: Type.Optional(
          Type.Boolean({
            description: 'Specify `true` to hide AI features from the organization.',
          }),
        ),
        defaultRole: Type.Optional(
          Type.Union(
            [
              Type.Literal('member'),
              Type.Literal('admin'),
              Type.Literal('manager'),
              Type.Literal('owner'),
            ],
            {
              description:
                'The default role new members will receive.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
            },
          ),
        ),
        openMembership: Type.Optional(
          Type.Boolean({
            description: 'Specify `true` to allow organization members to freely join any team.',
          }),
        ),
        eventsMemberAdmin: Type.Optional(
          Type.Boolean({
            description:
              'Specify `true` to allow members to delete events (including the delete & discard action) by granting them the `event:admin` scope.',
          }),
        ),
        alertsMemberWrite: Type.Optional(
          Type.Boolean({
            description:
              'Specify `true` to allow members to create, edit, and delete alert rules by granting them the `alerts:write` scope.',
          }),
        ),
        attachmentsRole: Type.Optional(
          Type.Union(
            [
              Type.Literal('member'),
              Type.Literal('admin'),
              Type.Literal('manager'),
              Type.Literal('owner'),
            ],
            {
              description:
                'The role required to download event attachments, such as native crash reports or log files.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
            },
          ),
        ),
        debugFilesRole: Type.Optional(
          Type.Union(
            [
              Type.Literal('member'),
              Type.Literal('admin'),
              Type.Literal('manager'),
              Type.Literal('owner'),
            ],
            {
              description:
                'The role required to download debug information files, ProGuard mappings and source maps.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
            },
          ),
        ),
        hasGranularReplayPermissions: Type.Optional(
          Type.Boolean({
            description:
              'Specify `true` to enable granular replay permissions, allowing per-member access control for replay data.',
          }),
        ),
        replayAccessMembers: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer(), {
              description:
                'A list of user IDs who have permission to access replay data. Requires the hasGranularReplayPermissions flag to be true to be enforced.',
            }),
            Type.Null(),
          ]),
        ),
        avatarType: Type.Optional(
          Type.Union([Type.Literal('letter_avatar'), Type.Literal('upload')], {
            description:
              'The type of display picture for the organization.\n\n* `letter_avatar` - Use initials\n* `upload` - Upload an image',
          }),
        ),
        avatar: Type.Optional(
          Type.String({
            description:
              'The image to upload as the organization avatar, in base64. Required if `avatarType` is `upload`.',
          }),
        ),
        require2FA: Type.Optional(
          Type.Boolean({
            description:
              'Specify `true` to require and enforce two-factor authentication for all members.',
          }),
        ),
        allowSharedIssues: Type.Optional(
          Type.Boolean({
            description:
              'Specify `true` to allow sharing of limited details on issues to anonymous users.',
          }),
        ),
        enhancedPrivacy: Type.Optional(
          Type.Boolean({
            description:
              'Specify `true` to enable enhanced privacy controls to limit personally identifiable information (PII) as well as source code in things like notifications.',
          }),
        ),
        scrapeJavaScript: Type.Optional(
          Type.Boolean({
            description:
              'Specify `true` to allow Sentry to scrape missing JavaScript source context when possible.',
          }),
        ),
        storeCrashReports: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(5),
              Type.Literal(10),
              Type.Literal(20),
              Type.Literal(50),
              Type.Literal(100),
              Type.Literal(-1),
            ],
            {
              description:
                'How many native crash reports (such as Minidumps for improved processing and download in issue details) to store per issue.\n\n* `0` - Disabled\n* `1` - 1 per issue\n* `5` - 5 per issue\n* `10` - 10 per issue\n* `20` - 20 per issue\n* `50` - 50 per issue\n* `100` - 100 per issue\n* `-1` - Unlimited',
            },
          ),
        ),
        allowJoinRequests: Type.Optional(
          Type.Boolean({
            description: 'Specify `true` to allow users to request to join your organization.',
          }),
        ),
        dataScrubber: Type.Optional(
          Type.Boolean({
            description: 'Specify `true` to require server-side data scrubbing for all projects.',
          }),
        ),
        dataScrubberDefaults: Type.Optional(
          Type.Boolean({
            description:
              'Specify `true` to apply the default scrubbers to prevent things like passwords and credit cards from being stored for all projects.',
          }),
        ),
        sensitiveFields: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'A list of additional global field names to match against when scrubbing data for all projects.',
          }),
        ),
        safeFields: Type.Optional(
          Type.Array(Type.String(), {
            description: 'A list of global field names which data scrubbers should ignore.',
          }),
        ),
        scrubIPAddresses: Type.Optional(
          Type.Boolean({
            description:
              'Specify `true` to prevent IP addresses from being stored for new events on all projects.',
          }),
        ),
        relayPiiConfig: Type.Optional(
          Type.String({
            description:
              'Advanced data scrubbing rules that can be configured for each project as a JSON string. The new rules will only apply to new incoming events. For more details on advanced data scrubbing, see our [full documentation](/security-legal-pii/scrubbing/advanced-datascrubbing/).\n\n> Warning: Calling this endpoint with this field fully overwrites the advanced data scrubbing rules.\n\nBelow is an example of a payload for a set of advanced data scrubbing rules for masking credit card numbers from the log message (equivalent to `[Mask] [Credit card numbers] from [$message]` in the Sentry app) and removing a specific key called `foo` (equivalent to `[Remove] [Anything] from [extra.foo]` in the Sentry app):\n```json\n{\n    relayPiiConfig: "{\\"rules":{\\"0\\":{\\"type\\":\\"creditcard\\",\\"redaction\\":{\\"method\\":\\"mask\\"}},\\"1\\":{\\"type\\":\\"anything\\",\\"redaction\\":{\\"method\\":\\"remove\\"}}},\\"applications\\":{\\"$message\\":[\\"0\\"],\\"extra.foo\\":[\\"1\\"]}}"\n}\n```\n        ',
          }),
        ),
        trustedRelays: Type.Optional(
          Type.Array(Type.Record(Type.String(), Type.Any()), {
            description:
              'A list of local Relays (the name, public key, and description as a JSON) registered for the organization. This feature is only available for organizations on the Business and Enterprise plans. Read more about Relay [here](/product/relay/).\n\n                                          Below is an example of a list containing a single local Relay registered for the organization:\n                                          ```json\n                                          {\n                                            trustedRelays: [\n                                                {\n                                                    name: "my-relay",\n                                                    publicKey: "eiwr9fdruw4erfh892qy4493reyf89ur34wefd90h",\n                                                    description: "Configuration for my-relay."\n                                                }\n                                            ]\n                                          }\n                                          ```\n                                          ',
          }),
        ),
        relayDsnEndpoint: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'A Relay base URL to use when displaying Client Key DSNs for this organization.',
            }),
            Type.Null(),
          ]),
        ),
        issueAlertsThreadFlag: Type.Optional(
          Type.Boolean({
            description:
              'Specify `true` to allow the Sentry Slack integration to post replies in threads for an Issue Alert notification. Requires a Slack integration.',
          }),
        ),
        metricAlertsThreadFlag: Type.Optional(
          Type.Boolean({
            description:
              'Specify `true` to allow the Sentry Slack integration to post replies in threads for a Metric Alert notification. Requires a Slack integration.',
          }),
        ),
        cancelDeletion: Type.Optional(
          Type.Boolean({
            description: 'Specify `true` to restore an organization that is pending deletion.',
          }),
        ),
        apdexThreshold: Type.Optional(
          Type.Integer({
            description:
              'Deprecated. Response-time threshold in milliseconds previously used to compute Apdex.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/agents/conversations/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        environment: Type.Optional(Type.Array(Type.String())),
        statsPeriod: Type.Optional(Type.String()),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        query: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('-conversation.age'),
            Type.Literal('-conversation.conversationId'),
            Type.Literal('-conversation.errors'),
            Type.Literal('-conversation.generationDuration'),
            Type.Literal('-conversation.inputTokens'),
            Type.Literal('-conversation.llmCalls'),
            Type.Literal('-conversation.outputTokens'),
            Type.Literal('-conversation.timeSpan'),
            Type.Literal('-conversation.toolCalls'),
            Type.Literal('-conversation.toolErrors'),
            Type.Literal('-conversation.totalCost'),
            Type.Literal('-conversation.totalTokens'),
            Type.Literal('conversation.age'),
            Type.Literal('conversation.conversationId'),
            Type.Literal('conversation.errors'),
            Type.Literal('conversation.generationDuration'),
            Type.Literal('conversation.inputTokens'),
            Type.Literal('conversation.llmCalls'),
            Type.Literal('conversation.outputTokens'),
            Type.Literal('conversation.timeSpan'),
            Type.Literal('conversation.toolCalls'),
            Type.Literal('conversation.toolErrors'),
            Type.Literal('conversation.totalCost'),
            Type.Literal('conversation.totalTokens'),
          ]),
        ),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/agents/conversations/:conversation_id/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), conversation_id: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        environment: Type.Optional(Type.Array(Type.String())),
        statsPeriod: Type.Optional(Type.String()),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/artifactbundle/assemble/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          projects: Type.Array(Type.String(), {
            description: 'The IDs or slugs of the projects the bundle belongs to.',
          }),
          checksum: Type.String({
            pattern: '^[0-9a-f]{40}$',
            description: 'The SHA-1 checksum of the whole bundle.',
          }),
          chunks: Type.Array(Type.String({ pattern: '^[0-9a-f]{40}$' }), {
            description:
              "The SHA-1 checksums of the bundle's chunks, in order. Upload missing chunks with the chunk upload endpoint. Send an empty list to poll the bundle's state.",
          }),
          version: Type.Optional(
            Type.String({
              pattern: '^[^/]+$',
              description: 'The release to associate the bundle with.',
            }),
          ),
          dist: Type.Optional(
            Type.String({
              description: 'The distribution to associate the bundle with. Requires `version`.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/available-actions/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('discord'),
              Type.Literal('email'),
              Type.Literal('github'),
              Type.Literal('github_enterprise'),
              Type.Literal('jira'),
              Type.Literal('jira_server'),
              Type.Literal('msteams'),
              Type.Literal('opsgenie'),
              Type.Literal('pagerduty'),
              Type.Literal('seer_workflow'),
              Type.Literal('sentry_app'),
              Type.Literal('slack'),
              Type.Literal('slack_staging'),
              Type.Literal('vsts'),
              Type.Literal('webhook'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/chunk-upload/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/chunk-upload/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        file: Type.Array(Type.String({ format: 'uri' }), {
          description:
            'The chunks to upload. Name each part after the SHA-1 checksum of its uncompressed content. Repeat the field for each chunk, up to `chunksPerRequest` per request.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/code-mappings/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        integrationId: Type.Optional(Type.String()),
        project: Type.Optional(Type.Array(Type.String())),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/code-mappings/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          repository_id: Type.Integer({
            description: 'The ID of a repository belonging to the installed integration.',
          }),
          project_id: Type.Integer({
            description: 'The ID of the project to associate with the code mapping.',
          }),
          stack_root: Type.String({
            pattern: '^[^\\s\'\\"]+$',
            description: 'The path prefix to replace in stack trace filenames.',
          }),
          source_root: Type.String({
            pattern: '^[^\\s\'\\"]+$',
            description: 'The repository path prefix to substitute for the stack trace prefix.',
          }),
          integration_id: Type.Integer({
            description: 'The ID of the installed integration that provides the repository.',
          }),
          default_branch: Type.Optional(
            Type.String({
              pattern: '^(^(?![\\/]))([\\w\\.\\/-]+)(?<![\\/])$',
              description:
                'The default branch to use when resolving source files. May be empty for Perforce.',
            }),
          ),
        },
        {
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/code-mappings/:config_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        config_id: Codec(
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
    tbValidator(
      'json',
      Type.Object(
        {
          repository_id: Type.Integer({
            description: 'The ID of a repository belonging to the installed integration.',
          }),
          project_id: Type.Integer({
            description: 'The ID of the project to associate with the code mapping.',
          }),
          stack_root: Type.String({
            pattern: '^[^\\s\'\\"]+$',
            description: 'The path prefix to replace in stack trace filenames.',
          }),
          source_root: Type.String({
            pattern: '^[^\\s\'\\"]+$',
            description: 'The repository path prefix to substitute for the stack trace prefix.',
          }),
          default_branch: Type.Optional(
            Type.String({
              pattern: '^(^(?![\\/]))([\\w\\.\\/-]+)(?<![\\/])$',
              description:
                'The default branch to use when resolving source files. May be empty for Perforce.',
            }),
          ),
        },
        {
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/code-mappings/:config_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        config_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/code-mappings/bulk/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          project: Type.Union([Type.Integer(), Type.String()], {
            description: 'The ID or slug of the project to configure.',
          }),
          repository: Type.String({ description: 'The repository name as it appears in Sentry.' }),
          mappings: Type.Array(
            Type.Object({
              stack_root: Type.String({
                pattern: '^[^\\s\'\\"]+$',
                description:
                  'The path prefix to strip from matching stack frame filenames before adding sourceRoot.',
              }),
              source_root: Type.String({
                pattern: '^[^\\s\'\\"]+$',
                description:
                  'The repository path prefix that replaces stackRoot. For example, /app/pkg/file.py with stackRoot=/app/ and sourceRoot=src/ resolves to src/pkg/file.py.',
              }),
            }),
            { description: 'One or more stack-root and source-root mappings (maximum 300).' },
          ),
          provider: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Optional repository provider used to disambiguate or find the repository. If no matching Sentry repository exists, the repository is created after the provider confirms it exists.',
              }),
              Type.Null(),
            ]),
          ),
          default_branch: Type.Optional(
            Type.String({
              pattern: '^(^(?![\\/]))([\\w\\.\\/-]+)(?<![\\/])$',
              description:
                'The repository branch to use; inferred from the integration when omitted.',
            }),
          ),
        },
        {
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/codeowners-associations/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        project: Type.Optional(Type.Array(Type.String())),
        provider: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/config/integrations/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator('query', Type.Object({ providerKey: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/dashboards/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('excludeFavorites'),
              Type.Literal('excludePrebuilt'),
              Type.Literal('onlyFavorites'),
              Type.Literal('onlyPrebuilt'),
              Type.Literal('owned'),
              Type.Literal('shared'),
              Type.Literal('showHidden'),
            ]),
          ),
        ),
        query: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        pin: Type.Optional(Type.Literal('favorites')),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/dashboards/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          title: Type.String({
            maxLength: 255,
            description: 'The user defined title for this dashboard.',
          }),
          id: Type.Optional(Type.String({ description: "A dashboard's unique id." })),
          widgets: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  id: Type.Optional(
                    Type.String({
                      description: 'ID of an existing widget. Omit it to create a new widget.',
                    }),
                  ),
                  title: Type.Optional(
                    Type.String({ maxLength: 255, description: 'Title of the widget.' }),
                  ),
                  description: Type.Optional(
                    Type.Union([
                      Type.String({ description: 'Description of the widget.' }),
                      Type.Null(),
                    ]),
                  ),
                  thresholds: Type.Optional(
                    Type.Union([
                      Type.Record(Type.String(), Type.Any(), {
                        description: "Thresholds that color the widget's values.",
                      }),
                      Type.Null(),
                    ]),
                  ),
                  display_type: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('line'),
                        Type.Literal('area'),
                        Type.Literal('bar'),
                        Type.Literal('table'),
                        Type.Literal('big_number'),
                        Type.Literal('details'),
                        Type.Literal('categorical_bar'),
                        Type.Literal('wheel'),
                        Type.Literal('rage_and_dead_clicks'),
                        Type.Literal('server_tree'),
                        Type.Literal('text'),
                        Type.Literal('agents_traces_table'),
                        Type.Literal('heatmap'),
                      ],
                      {
                        description:
                          'How the widget is displayed, such as line, area, bar, table or big_number.\n\n* `line`\n* `area`\n* `bar`\n* `table`\n* `big_number`\n* `details`\n* `categorical_bar`\n* `wheel`\n* `rage_and_dead_clicks`\n* `server_tree`\n* `text`\n* `agents_traces_table`\n* `heatmap`',
                      },
                    ),
                  ),
                  interval: Type.Optional(
                    Type.String({
                      maxLength: 10,
                      description: "Time interval for the widget's series, such as 5m.",
                    }),
                  ),
                  queries: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          id: Type.Optional(Type.String()),
                          fields: Type.Optional(Type.Array(Type.String())),
                          aggregates: Type.Optional(
                            Type.Union([Type.Array(Type.String()), Type.Null()]),
                          ),
                          transformations: Type.Optional(
                            Type.Record(Type.String(), Type.Array(Type.String())),
                          ),
                          columns: Type.Optional(
                            Type.Union([Type.Array(Type.String()), Type.Null()]),
                          ),
                          field_aliases: Type.Optional(
                            Type.Union([Type.Array(Type.String()), Type.Null()]),
                          ),
                          name: Type.Optional(Type.String()),
                          conditions: Type.Optional(Type.String()),
                          orderby: Type.Optional(Type.String()),
                          is_hidden: Type.Optional(Type.Boolean()),
                          on_demand_extraction: Type.Optional(
                            Type.Object(
                              {
                                extraction_state: Type.Optional(Type.String()),
                                enabled: Type.Optional(Type.Boolean()),
                              },
                              {
                                description:
                                  'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                              },
                            ),
                          ),
                          on_demand_extraction_disabled: Type.Optional(Type.Boolean()),
                          selected_aggregate: Type.Optional(
                            Type.Union([Type.Integer(), Type.Null()]),
                          ),
                          linked_dashboards: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Object(
                                  { field: Type.String(), dashboard_id: Type.String() },
                                  {
                                    description:
                                      'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                                  },
                                ),
                              ),
                              Type.Null(),
                            ]),
                          ),
                        },
                        {
                          description:
                            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                        },
                      ),
                      { description: "Queries that provide the widget's data." },
                    ),
                  ),
                  widget_type: Type.Optional(
                    Type.Union([
                      Type.Union(
                        [
                          Type.Literal('discover'),
                          Type.Literal('issue'),
                          Type.Literal('metrics'),
                          Type.Literal('error-events'),
                          Type.Literal('transaction-like'),
                          Type.Literal('spans'),
                          Type.Literal('logs'),
                          Type.Literal('tracemetrics'),
                          Type.Literal('preprod-app-size'),
                        ],
                        {
                          description:
                            'Dataset the widget queries, such as error-events, spans, logs or issue.\n\n* `discover`\n* `issue`\n* `metrics`\n* `error-events`\n* `transaction-like`\n* `spans`\n* `logs`\n* `tracemetrics`\n* `preprod-app-size`',
                        },
                      ),
                      Type.Null(),
                    ]),
                  ),
                  limit: Type.Optional(
                    Type.Union([
                      Type.Integer({
                        minimum: 1,
                        description: 'Maximum number of series or rows the widget shows.',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  layout: Type.Optional(
                    Type.Union([
                      Type.Object(
                        {
                          x: Type.Integer({
                            minimum: 0,
                            maximum: 5,
                            description: 'Column position (0-indexed).',
                          }),
                          y: Type.Integer({ minimum: 0, description: 'Row position (0-indexed).' }),
                          w: Type.Integer({
                            minimum: 1,
                            maximum: 6,
                            description: 'Width in grid columns (1-6).',
                          }),
                          h: Type.Integer({ minimum: 1, description: 'Height in grid rows.' }),
                        },
                        {
                          description:
                            'Widget grid layout position and dimensions for dashboard creation.\n\nThe dashboard uses a 6-column grid. Required keys: x, y, w, h.\nConstraints: x (0-5), y (>= 0), w (1-6), h (>= 1), and x + w <= 6.',
                        },
                      ),
                      Type.Null(),
                    ]),
                  ),
                  axis_range: Type.Optional(
                    Type.Union([
                      Type.Union([Type.Literal('auto'), Type.Literal('dataMin')], {
                        description: 'Y-axis range: auto or dataMin.\n\n* `auto`\n* `dataMin`',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  legend_type: Type.Optional(
                    Type.Union([
                      Type.Union([Type.Literal('default'), Type.Literal('breakdown')], {
                        description:
                          'Legend style: default or breakdown.\n\n* `default`\n* `breakdown`',
                      }),
                      Type.Null(),
                    ]),
                  ),
                },
                {
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                },
              ),
              { description: 'A json list of widgets saved in this dashboard.' },
            ),
          ),
          projects: Type.Optional(
            Type.Array(Type.Integer(), {
              description: 'The saved projects filter for this dashboard.',
            }),
          ),
          environment: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description: 'The saved environment filter for this dashboard.',
              }),
              Type.Null(),
            ]),
          ),
          period: Type.Optional(
            Type.Union([
              Type.String({ description: 'The saved time range period for this dashboard.' }),
              Type.Null(),
            ]),
          ),
          start: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: 'The saved start time for this dashboard.',
              }),
              Type.Null(),
            ]),
          ),
          end: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: 'The saved end time for this dashboard.',
              }),
              Type.Null(),
            ]),
          ),
          filters: Type.Optional(
            Type.Record(Type.String(), Type.Any(), {
              description: 'The saved filters for this dashboard.',
            }),
          ),
          utc: Type.Optional(
            Type.Boolean({
              description:
                'Setting that lets you display saved time range for this dashboard in UTC.',
            }),
          ),
          permissions: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  is_editable_by_everyone: Type.Boolean({
                    description: 'Whether the dashboard is editable by everyone.',
                  }),
                  teams_with_edit_access: Type.Optional(
                    Type.Array(Type.Integer(), {
                      description: 'List of team IDs that have edit access to a dashboard.',
                    }),
                  ),
                },
                {
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                },
              ),
              Type.Null(),
            ]),
          ),
          query_priority: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('normal'), Type.Literal('faster')], {
                description: 'The query priority\n\n* `normal`\n* `faster`',
              }),
              Type.Null(),
            ]),
          ),
          is_favorited: Type.Optional(
            Type.Boolean({
              description: 'Favorite the dashboard automatically for the request user',
              default: false,
            }),
          ),
        },
        {
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        dashboard_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        dashboard_id: Codec(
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
    tbValidator(
      'json',
      Type.Object(
        {
          id: Type.Optional(Type.String({ description: "A dashboard's unique id." })),
          title: Type.Optional(
            Type.String({ maxLength: 255, description: 'The user-defined dashboard title.' }),
          ),
          widgets: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  id: Type.Optional(
                    Type.String({
                      description: 'ID of an existing widget. Omit it to create a new widget.',
                    }),
                  ),
                  title: Type.Optional(
                    Type.String({ maxLength: 255, description: 'Title of the widget.' }),
                  ),
                  description: Type.Optional(
                    Type.Union([
                      Type.String({ description: 'Description of the widget.' }),
                      Type.Null(),
                    ]),
                  ),
                  thresholds: Type.Optional(
                    Type.Union([
                      Type.Record(Type.String(), Type.Any(), {
                        description: "Thresholds that color the widget's values.",
                      }),
                      Type.Null(),
                    ]),
                  ),
                  display_type: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('line'),
                        Type.Literal('area'),
                        Type.Literal('bar'),
                        Type.Literal('table'),
                        Type.Literal('big_number'),
                        Type.Literal('details'),
                        Type.Literal('categorical_bar'),
                        Type.Literal('wheel'),
                        Type.Literal('rage_and_dead_clicks'),
                        Type.Literal('server_tree'),
                        Type.Literal('text'),
                        Type.Literal('agents_traces_table'),
                        Type.Literal('heatmap'),
                      ],
                      {
                        description:
                          'How the widget is displayed, such as line, area, bar, table or big_number.\n\n* `line`\n* `area`\n* `bar`\n* `table`\n* `big_number`\n* `details`\n* `categorical_bar`\n* `wheel`\n* `rage_and_dead_clicks`\n* `server_tree`\n* `text`\n* `agents_traces_table`\n* `heatmap`',
                      },
                    ),
                  ),
                  interval: Type.Optional(
                    Type.String({
                      maxLength: 10,
                      description: "Time interval for the widget's series, such as 5m.",
                    }),
                  ),
                  queries: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          id: Type.Optional(Type.String()),
                          fields: Type.Optional(Type.Array(Type.String())),
                          aggregates: Type.Optional(
                            Type.Union([Type.Array(Type.String()), Type.Null()]),
                          ),
                          transformations: Type.Optional(
                            Type.Record(Type.String(), Type.Array(Type.String())),
                          ),
                          columns: Type.Optional(
                            Type.Union([Type.Array(Type.String()), Type.Null()]),
                          ),
                          field_aliases: Type.Optional(
                            Type.Union([Type.Array(Type.String()), Type.Null()]),
                          ),
                          name: Type.Optional(Type.String()),
                          conditions: Type.Optional(Type.String()),
                          orderby: Type.Optional(Type.String()),
                          is_hidden: Type.Optional(Type.Boolean()),
                          on_demand_extraction: Type.Optional(
                            Type.Object(
                              {
                                extraction_state: Type.Optional(Type.String()),
                                enabled: Type.Optional(Type.Boolean()),
                              },
                              {
                                description:
                                  'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                              },
                            ),
                          ),
                          on_demand_extraction_disabled: Type.Optional(Type.Boolean()),
                          selected_aggregate: Type.Optional(
                            Type.Union([Type.Integer(), Type.Null()]),
                          ),
                          linked_dashboards: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Object(
                                  { field: Type.String(), dashboard_id: Type.String() },
                                  {
                                    description:
                                      'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                                  },
                                ),
                              ),
                              Type.Null(),
                            ]),
                          ),
                        },
                        {
                          description:
                            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                        },
                      ),
                      { description: "Queries that provide the widget's data." },
                    ),
                  ),
                  widget_type: Type.Optional(
                    Type.Union([
                      Type.Union(
                        [
                          Type.Literal('discover'),
                          Type.Literal('issue'),
                          Type.Literal('metrics'),
                          Type.Literal('error-events'),
                          Type.Literal('transaction-like'),
                          Type.Literal('spans'),
                          Type.Literal('logs'),
                          Type.Literal('tracemetrics'),
                          Type.Literal('preprod-app-size'),
                        ],
                        {
                          description:
                            'Dataset the widget queries, such as error-events, spans, logs or issue.\n\n* `discover`\n* `issue`\n* `metrics`\n* `error-events`\n* `transaction-like`\n* `spans`\n* `logs`\n* `tracemetrics`\n* `preprod-app-size`',
                        },
                      ),
                      Type.Null(),
                    ]),
                  ),
                  limit: Type.Optional(
                    Type.Union([
                      Type.Integer({
                        minimum: 1,
                        description: 'Maximum number of series or rows the widget shows.',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  layout: Type.Optional(
                    Type.Union([
                      Type.Object(
                        {
                          x: Type.Integer({
                            minimum: 0,
                            maximum: 5,
                            description: 'Column position (0-indexed).',
                          }),
                          y: Type.Integer({ minimum: 0, description: 'Row position (0-indexed).' }),
                          w: Type.Integer({
                            minimum: 1,
                            maximum: 6,
                            description: 'Width in grid columns (1-6).',
                          }),
                          h: Type.Integer({ minimum: 1, description: 'Height in grid rows.' }),
                          min_h: Type.Integer({
                            minimum: 1,
                            description: 'Minimum height in grid rows.',
                          }),
                        },
                        {
                          description:
                            'Widget grid layout position and dimensions.\n\nThe dashboard uses a 6-column grid. Required keys: x, y, w, h, minH.\nConstraints: x (0-5), y (>= 0), w (1-6), h (>= 1), minH (>= 1), and x + w <= 6.',
                        },
                      ),
                      Type.Null(),
                    ]),
                  ),
                  axis_range: Type.Optional(
                    Type.Union([
                      Type.Union([Type.Literal('auto'), Type.Literal('dataMin')], {
                        description: 'Y-axis range: auto or dataMin.\n\n* `auto`\n* `dataMin`',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  legend_type: Type.Optional(
                    Type.Union([
                      Type.Union([Type.Literal('default'), Type.Literal('breakdown')], {
                        description:
                          'Legend style: default or breakdown.\n\n* `default`\n* `breakdown`',
                      }),
                      Type.Null(),
                    ]),
                  ),
                },
                {
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                },
              ),
              { description: 'A json list of widgets saved in this dashboard.' },
            ),
          ),
          projects: Type.Optional(
            Type.Array(Type.Integer(), {
              description: 'The saved projects filter for this dashboard.',
            }),
          ),
          environment: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description: 'The saved environment filter for this dashboard.',
              }),
              Type.Null(),
            ]),
          ),
          period: Type.Optional(
            Type.Union([
              Type.String({ description: 'The saved time range period for this dashboard.' }),
              Type.Null(),
            ]),
          ),
          start: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: 'The saved start time for this dashboard.',
              }),
              Type.Null(),
            ]),
          ),
          end: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: 'The saved end time for this dashboard.',
              }),
              Type.Null(),
            ]),
          ),
          filters: Type.Optional(
            Type.Record(Type.String(), Type.Any(), {
              description: 'The saved filters for this dashboard.',
            }),
          ),
          utc: Type.Optional(
            Type.Boolean({
              description:
                'Setting that lets you display saved time range for this dashboard in UTC.',
            }),
          ),
          permissions: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  is_editable_by_everyone: Type.Boolean({
                    description: 'Whether the dashboard is editable by everyone.',
                  }),
                  teams_with_edit_access: Type.Optional(
                    Type.Array(Type.Integer(), {
                      description: 'List of team IDs that have edit access to a dashboard.',
                    }),
                  ),
                },
                {
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                },
              ),
              Type.Null(),
            ]),
          ),
          query_priority: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('normal'), Type.Literal('faster')], {
                description: 'The query priority\n\n* `normal`\n* `faster`',
              }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        dashboard_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/revisions/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        dashboard_id: Codec(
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
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/revisions/:revision_id/restore/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        dashboard_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        revision_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/detectors/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        query: Type.Optional(Type.String()),
        sortBy: Type.Optional(Type.String()),
        id: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        type: Type.Optional(Type.Array(Type.String())),
        enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/detectors/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        query: Type.Optional(Type.String()),
        id: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        enabled: Type.Boolean({ description: 'Whether to enable or disable the monitors' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/detectors/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        query: Type.Optional(Type.String()),
        sortBy: Type.Optional(Type.String()),
        id: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/detectors/:detector_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        detector_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/detectors/:detector_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        detector_id: Codec(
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
    tbValidator(
      'json',
      Type.Union(
        [
          Type.Object(
            {
              name: Type.Optional(
                Type.String({ maxLength: 200, description: 'Name of the monitor.' }),
              ),
              type: Type.Optional(Type.Literal('error')),
              workflowIds: Type.Optional(
                Type.Array(Type.Integer(), {
                  description:
                    "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
                }),
              ),
              dataSources: Type.Optional(
                Type.Array(
                  Type.Union([
                    Type.Object(
                      {
                        query_type: Type.Optional(Type.Literal(0)),
                        dataset: Type.Literal('events'),
                        query: Type.String({
                          description:
                            'A search query to filter the events, such as `is:unresolved`.',
                        }),
                        aggregate: Type.Union([
                          Type.Literal('count()'),
                          Type.Literal('count_unique(user)'),
                          Type.Literal('count_unique(dist)'),
                          Type.Literal('count_unique(release)'),
                          Type.Literal('count_unique(tags[sentry:user])'),
                          Type.Literal('count_unique(tags[sentry:dist])'),
                          Type.Literal('count_unique(tags[sentry:release])'),
                        ]),
                        time_window: Type.Integer({
                          description: 'The time window to aggregate over, in seconds.',
                        }),
                        environment: Type.Union([Type.String(), Type.Null()]),
                        event_types: Type.Array(
                          Type.Union([Type.Literal('error'), Type.Literal('default')]),
                          { minItems: 1, maxItems: 2 },
                        ),
                        extrapolation_mode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      { description: 'Counts error events or the users they affect.' },
                    ),
                    Type.Object(
                      {
                        query_type: Type.Optional(Type.Literal(1)),
                        dataset: Type.Literal('events_analytics_platform'),
                        query: Type.String({
                          description:
                            'A search query to filter the events, such as `is:unresolved`.',
                        }),
                        aggregate: Type.String({
                          pattern:
                            '^(?:count|count_unique|avg|p50|p75|p90|p95|p99|p100|max|min|sum|epm|failure_count|failure_rate|eps|apdex|user_misery|performance_score|opportunity_score)\\(.*\\)$',
                        }),
                        time_window: Type.Integer({
                          description: 'The time window to aggregate over, in seconds.',
                        }),
                        environment: Type.Union([Type.String(), Type.Null()]),
                        event_types: Type.Array(Type.Literal('trace_item_span'), {
                          minItems: 1,
                          maxItems: 1,
                        }),
                        extrapolation_mode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      {
                        description:
                          'Aggregates span attributes, such as `p95(span.duration)`. To query transaction spans, add `is_transaction:true` to `query`.',
                      },
                    ),
                    Type.Object(
                      {
                        query_type: Type.Optional(Type.Literal(1)),
                        dataset: Type.Literal('events_analytics_platform'),
                        query: Type.String({
                          description:
                            'A search query to filter the events, such as `is:unresolved`.',
                        }),
                        aggregate: Type.String({
                          pattern:
                            '^(?:count|count_unique|avg|p50|p75|p90|p95|p99|max|min|sum)\\(.*\\)$',
                        }),
                        time_window: Type.Integer({
                          description: 'The time window to aggregate over, in seconds.',
                        }),
                        environment: Type.Union([Type.String(), Type.Null()]),
                        event_types: Type.Array(Type.Literal('trace_item_log'), {
                          minItems: 1,
                          maxItems: 1,
                        }),
                        extrapolation_mode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      { description: 'Aggregates log attributes, such as `count(message)`.' },
                    ),
                    Type.Object(
                      {
                        query_type: Type.Optional(Type.Literal(1)),
                        dataset: Type.Literal('events_analytics_platform'),
                        query: Type.String({
                          description:
                            'A search query to filter the events, such as `is:unresolved`.',
                        }),
                        aggregate: Type.String({
                          pattern:
                            '^(?:(?:avg|avg_if|count|count_if|count_unique|count_unique_if|max|max_if|min|min_if|opportunity_score|p50|p50_if|p75|p75_if|p90|p90_if|p95|p95_if|p99|p99_if|per_minute|per_minute_if|per_second|per_second_if|performance_score|sum|sum_if)\\(.*\\)|equation\\|.+)$',
                        }),
                        time_window: Type.Integer({
                          description: 'The time window to aggregate over, in seconds.',
                        }),
                        environment: Type.Union([Type.String(), Type.Null()]),
                        event_types: Type.Array(Type.Literal('trace_item_metric'), {
                          minItems: 1,
                          maxItems: 1,
                        }),
                        extrapolation_mode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      {
                        description:
                          'Aggregates an application metric. The function arguments name the metric, its type, and its unit, such as `per_second(value,metric_name,counter,-)`. An `equation|` prefix combines several aggregates.',
                      },
                    ),
                    Type.Object(
                      {
                        query_type: Type.Optional(Type.Literal(2)),
                        dataset: Type.Literal('metrics'),
                        query: Type.String({
                          description:
                            'A search query to filter the events, such as `is:unresolved`.',
                        }),
                        aggregate: Type.String({
                          pattern:
                            '^percentage\\([ ]*(sessions_crashed|users_crashed)[ ]*,[ ]*(sessions|users)[ ]*\\)',
                        }),
                        time_window: Type.Integer({
                          description: 'The time window to aggregate over, in seconds.',
                        }),
                        environment: Type.Union([Type.String(), Type.Null()]),
                        event_types: Type.Array(Type.String(), {
                          description: 'Ignored for this dataset. Send an empty list.',
                        }),
                        extrapolation_mode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      {
                        description:
                          'Measures the percentage of crashed sessions or users, such as `percentage(sessions_crashed, sessions) AS _crash_rate_alert_aggregate`.',
                      },
                    ),
                  ]),
                  {
                    description:
                      '\n            The data sources for the metric monitor to use based on what you want to measure.\n\n            The schema of each data source lists the `aggregate` values that its `dataset` and\n            `eventTypes` accept.\n\n            `timeWindow` is measured in seconds. Cron Monitors use schedules instead of this field.\n            Legacy metric alert rules expressed this value in minutes, so multiply a legacy value\n            by 60 when migrating it to a monitor. For example, a legacy 5-minute window becomes\n            `"timeWindow": 300`.\n\n            **Number of Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count()",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n            **Users Experiencing Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count_unique(tags[sentry:user])",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n\n            **Throughput Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"count(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Duration Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"p95(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Failure Rate Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"failure_rate()",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Largest Contentful Paint Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are `avg(measurements.lcp)`, `p50(measurements.lcp)`, `p75(measurements.lcp)`, `p95(measurements.lcp)`, `p99(measurements.lcp)`, and `p100(measurements.lcp)`.\n\n            ```json\n                [\n                    {\n                        "aggregate":"p95(measurements.lcp)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"is_transaction:true",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Custom Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are:\n            `avg(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p50(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p75(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p95(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p99(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p100(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `failure_rate()`\n            `apdex(x)`, where `x` is the value of the Apdex score.\n            `count()`\n\n            ```json\n            [\n                {\n                    "aggregate": "p75(measurements.ttfb)",\n                    "dataset": "events_analytics_platform",\n                    "environment": "prod",\n                    "queryType": 1,\n                    "eventTypes": ["trace_item_span"],\n                    "query": "is_transaction:true",\n                    "timeWindow": 3600,\n                    "extrapolationMode": "unknown"\n                }\n            ]\n            ```\n',
                  },
                ),
              ),
              config: Type.Optional(Type.Object({}, { additionalProperties: false })),
              conditionGroup: Type.Optional(
                Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
              ),
              owner: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
                  }),
                  Type.Null(),
                ]),
              ),
              description: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'A description of the monitor. Will be used in the resulting issue.',
                  }),
                  Type.Null(),
                ]),
              ),
              enabled: Type.Optional(
                Type.Boolean({ description: 'Set to False if you want to disable the monitor.' }),
              ),
              fingerprintingRules: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              resolveAge: Type.Optional(
                Type.Union([
                  Type.Integer({
                    description:
                      "Automatically resolve an issue if it hasn't been seen for this many hours. Set to `0` to disable auto-resolve.",
                  }),
                  Type.Null(),
                ]),
              ),
            },
            {
              description:
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            },
          ),
          Type.Object(
            {
              name: Type.Optional(
                Type.String({ maxLength: 200, description: 'Name of the monitor.' }),
              ),
              type: Type.Optional(Type.Literal('metric_issue')),
              workflowIds: Type.Optional(
                Type.Array(Type.Integer(), {
                  description:
                    "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
                }),
              ),
              dataSources: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      query_type: Type.Optional(Type.Integer()),
                      dataset: Type.String(),
                      query: Type.String(),
                      aggregate: Type.String(),
                      time_window: Type.Integer(),
                      environment: Type.Union([Type.String({ maxLength: 64 }), Type.Null()]),
                      event_types: Type.Array(Type.String()),
                      group_by: Type.Optional(Type.Array(Type.String({ maxLength: 200 }))),
                      extrapolation_mode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    },
                    {
                      description:
                        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                    },
                  ),
                ),
              ),
              config: Type.Optional(
                Type.Union([
                  Type.Object(
                    {
                      comparisonDelta: Type.Optional(
                        Type.Union([
                          Type.Literal(300),
                          Type.Literal(900),
                          Type.Literal(3600),
                          Type.Literal(86400),
                          Type.Literal(604800),
                          Type.Literal(2592000),
                        ]),
                      ),
                      detectionType: Type.Literal('static'),
                    },
                    {
                      additionalProperties: false,
                      description: 'A representation of a metric detector config dict',
                    },
                  ),
                  Type.Object(
                    {
                      comparisonDelta: Type.Optional(
                        Type.Union([
                          Type.Literal(300),
                          Type.Literal(900),
                          Type.Literal(3600),
                          Type.Literal(86400),
                          Type.Literal(604800),
                          Type.Literal(2592000),
                        ]),
                      ),
                      detectionType: Type.Literal('percent'),
                    },
                    {
                      additionalProperties: false,
                      description: 'A representation of a metric detector config dict',
                    },
                  ),
                  Type.Object(
                    {
                      comparisonDelta: Type.Optional(
                        Type.Union([
                          Type.Literal(300),
                          Type.Literal(900),
                          Type.Literal(3600),
                          Type.Literal(86400),
                          Type.Literal(604800),
                          Type.Literal(2592000),
                        ]),
                      ),
                      detectionType: Type.Literal('dynamic'),
                    },
                    {
                      additionalProperties: false,
                      description: 'A representation of a metric detector config dict',
                    },
                  ),
                ]),
              ),
              conditionGroup: Type.Optional(
                Type.Object(
                  {
                    id: Type.Optional(Type.Integer()),
                    logicType: Type.Union(
                      [
                        Type.Literal('any'),
                        Type.Literal('any-short'),
                        Type.Literal('all'),
                        Type.Literal('none'),
                      ],
                      { description: '* `any`\n* `any-short`\n* `all`\n* `none`' },
                    ),
                    conditions: Type.Array(
                      Type.Union([
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          conditionResult: Type.Union([
                            Type.Literal(0),
                            Type.Literal(50),
                            Type.Literal(75),
                          ]),
                          type: Type.Union([
                            Type.Literal('gt'),
                            Type.Literal('lt'),
                            Type.Literal('gte'),
                            Type.Literal('lte'),
                          ]),
                          comparison: Type.Number(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          conditionResult: Type.Union([
                            Type.Literal(0),
                            Type.Literal(50),
                            Type.Literal(75),
                          ]),
                          type: Type.Literal('anomaly_detection'),
                          comparison: Type.Object(
                            {
                              sensitivity: Type.Union([
                                Type.Literal('low'),
                                Type.Literal('medium'),
                                Type.Literal('high'),
                              ]),
                              seasonality: Type.Union([
                                Type.Literal('auto'),
                                Type.Literal('hourly'),
                                Type.Literal('daily'),
                                Type.Literal('weekly'),
                                Type.Literal('hourly_daily'),
                                Type.Literal('hourly_weekly'),
                                Type.Literal('hourly_daily_weekly'),
                                Type.Literal('daily_weekly'),
                              ]),
                              thresholdType: Type.Union([
                                Type.Literal(0),
                                Type.Literal(1),
                                Type.Literal(2),
                              ]),
                            },
                            { additionalProperties: false },
                          ),
                        }),
                      ]),
                    ),
                  },
                  {
                    description:
                      'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                  },
                ),
              ),
              owner: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
                  }),
                  Type.Null(),
                ]),
              ),
              description: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'A description of the monitor. Will be used in the resulting issue.',
                  }),
                  Type.Null(),
                ]),
              ),
              enabled: Type.Optional(
                Type.Boolean({ description: 'Set to False if you want to disable the monitor.' }),
              ),
            },
            {
              description:
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            },
          ),
          Type.Object(
            {
              name: Type.Optional(
                Type.String({ maxLength: 200, description: 'Name of the monitor.' }),
              ),
              type: Type.Optional(Type.Literal('monitor_check_in_failure')),
              workflowIds: Type.Optional(
                Type.Array(Type.Integer(), {
                  description:
                    "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
                }),
              ),
              dataSources: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      name: Type.Optional(
                        Type.String({
                          maxLength: 128,
                          description: 'Name of the monitor. Used for notifications.',
                        }),
                      ),
                      slug: Type.Optional(
                        Type.String({
                          pattern: '^[-a-zA-Z0-9_]+$',
                          maxLength: 50,
                          description: 'Uniquely identifies your monitor within your organization.',
                        }),
                      ),
                      status: Type.Optional(Type.String()),
                      owner: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      is_muted: Type.Optional(Type.Boolean()),
                      config: Type.Record(Type.String(), Type.Any()),
                    },
                    {
                      description:
                        'Data source validator for cron monitors.\n\nThis handles creating/updating the Monitor when a detector is created/updated.',
                    },
                  ),
                ),
              ),
              config: Type.Optional(Type.Object({})),
              conditionGroup: Type.Optional(
                Type.Object(
                  {
                    id: Type.Optional(Type.Integer()),
                    logicType: Type.Union(
                      [
                        Type.Literal('any'),
                        Type.Literal('any-short'),
                        Type.Literal('all'),
                        Type.Literal('none'),
                      ],
                      { description: '* `any`\n* `any-short`\n* `all`\n* `none`' },
                    ),
                    conditions: Type.Optional(Type.Array(Type.Any())),
                  },
                  {
                    description:
                      'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                  },
                ),
              ),
              owner: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
                  }),
                  Type.Null(),
                ]),
              ),
              description: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'A description of the monitor. Will be used in the resulting issue.',
                  }),
                  Type.Null(),
                ]),
              ),
              enabled: Type.Optional(
                Type.Boolean({ description: 'Set to False if you want to disable the monitor.' }),
              ),
            },
            {
              description:
                'Validator for monitor incident detection configuration.\n\nThis is a lightweight validator that delegates Monitor creation/update to the\ndata_source field (MonitorDataSourceValidator).',
            },
          ),
          Type.Object(
            {
              name: Type.Optional(
                Type.String({ maxLength: 200, description: 'Name of the monitor.' }),
              ),
              type: Type.Optional(Type.Literal('preprod_size_analysis')),
              workflowIds: Type.Optional(
                Type.Array(Type.Integer(), {
                  description:
                    "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
                }),
              ),
              dataSources: Type.Optional(
                Type.Array(
                  Type.Union([
                    Type.Object(
                      {
                        query_type: Type.Optional(Type.Literal(0)),
                        dataset: Type.Literal('events'),
                        query: Type.String({
                          description:
                            'A search query to filter the events, such as `is:unresolved`.',
                        }),
                        aggregate: Type.Union([
                          Type.Literal('count()'),
                          Type.Literal('count_unique(user)'),
                          Type.Literal('count_unique(dist)'),
                          Type.Literal('count_unique(release)'),
                          Type.Literal('count_unique(tags[sentry:user])'),
                          Type.Literal('count_unique(tags[sentry:dist])'),
                          Type.Literal('count_unique(tags[sentry:release])'),
                        ]),
                        time_window: Type.Integer({
                          description: 'The time window to aggregate over, in seconds.',
                        }),
                        environment: Type.Union([Type.String(), Type.Null()]),
                        event_types: Type.Array(
                          Type.Union([Type.Literal('error'), Type.Literal('default')]),
                          { minItems: 1, maxItems: 2 },
                        ),
                        extrapolation_mode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      { description: 'Counts error events or the users they affect.' },
                    ),
                    Type.Object(
                      {
                        query_type: Type.Optional(Type.Literal(1)),
                        dataset: Type.Literal('events_analytics_platform'),
                        query: Type.String({
                          description:
                            'A search query to filter the events, such as `is:unresolved`.',
                        }),
                        aggregate: Type.String({
                          pattern:
                            '^(?:count|count_unique|avg|p50|p75|p90|p95|p99|p100|max|min|sum|epm|failure_count|failure_rate|eps|apdex|user_misery|performance_score|opportunity_score)\\(.*\\)$',
                        }),
                        time_window: Type.Integer({
                          description: 'The time window to aggregate over, in seconds.',
                        }),
                        environment: Type.Union([Type.String(), Type.Null()]),
                        event_types: Type.Array(Type.Literal('trace_item_span'), {
                          minItems: 1,
                          maxItems: 1,
                        }),
                        extrapolation_mode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      {
                        description:
                          'Aggregates span attributes, such as `p95(span.duration)`. To query transaction spans, add `is_transaction:true` to `query`.',
                      },
                    ),
                    Type.Object(
                      {
                        query_type: Type.Optional(Type.Literal(1)),
                        dataset: Type.Literal('events_analytics_platform'),
                        query: Type.String({
                          description:
                            'A search query to filter the events, such as `is:unresolved`.',
                        }),
                        aggregate: Type.String({
                          pattern:
                            '^(?:count|count_unique|avg|p50|p75|p90|p95|p99|max|min|sum)\\(.*\\)$',
                        }),
                        time_window: Type.Integer({
                          description: 'The time window to aggregate over, in seconds.',
                        }),
                        environment: Type.Union([Type.String(), Type.Null()]),
                        event_types: Type.Array(Type.Literal('trace_item_log'), {
                          minItems: 1,
                          maxItems: 1,
                        }),
                        extrapolation_mode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      { description: 'Aggregates log attributes, such as `count(message)`.' },
                    ),
                    Type.Object(
                      {
                        query_type: Type.Optional(Type.Literal(1)),
                        dataset: Type.Literal('events_analytics_platform'),
                        query: Type.String({
                          description:
                            'A search query to filter the events, such as `is:unresolved`.',
                        }),
                        aggregate: Type.String({
                          pattern:
                            '^(?:(?:avg|avg_if|count|count_if|count_unique|count_unique_if|max|max_if|min|min_if|opportunity_score|p50|p50_if|p75|p75_if|p90|p90_if|p95|p95_if|p99|p99_if|per_minute|per_minute_if|per_second|per_second_if|performance_score|sum|sum_if)\\(.*\\)|equation\\|.+)$',
                        }),
                        time_window: Type.Integer({
                          description: 'The time window to aggregate over, in seconds.',
                        }),
                        environment: Type.Union([Type.String(), Type.Null()]),
                        event_types: Type.Array(Type.Literal('trace_item_metric'), {
                          minItems: 1,
                          maxItems: 1,
                        }),
                        extrapolation_mode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      {
                        description:
                          'Aggregates an application metric. The function arguments name the metric, its type, and its unit, such as `per_second(value,metric_name,counter,-)`. An `equation|` prefix combines several aggregates.',
                      },
                    ),
                    Type.Object(
                      {
                        query_type: Type.Optional(Type.Literal(2)),
                        dataset: Type.Literal('metrics'),
                        query: Type.String({
                          description:
                            'A search query to filter the events, such as `is:unresolved`.',
                        }),
                        aggregate: Type.String({
                          pattern:
                            '^percentage\\([ ]*(sessions_crashed|users_crashed)[ ]*,[ ]*(sessions|users)[ ]*\\)',
                        }),
                        time_window: Type.Integer({
                          description: 'The time window to aggregate over, in seconds.',
                        }),
                        environment: Type.Union([Type.String(), Type.Null()]),
                        event_types: Type.Array(Type.String(), {
                          description: 'Ignored for this dataset. Send an empty list.',
                        }),
                        extrapolation_mode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      {
                        description:
                          'Measures the percentage of crashed sessions or users, such as `percentage(sessions_crashed, sessions) AS _crash_rate_alert_aggregate`.',
                      },
                    ),
                  ]),
                  {
                    description:
                      '\n            The data sources for the metric monitor to use based on what you want to measure.\n\n            The schema of each data source lists the `aggregate` values that its `dataset` and\n            `eventTypes` accept.\n\n            `timeWindow` is measured in seconds. Cron Monitors use schedules instead of this field.\n            Legacy metric alert rules expressed this value in minutes, so multiply a legacy value\n            by 60 when migrating it to a monitor. For example, a legacy 5-minute window becomes\n            `"timeWindow": 300`.\n\n            **Number of Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count()",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n            **Users Experiencing Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count_unique(tags[sentry:user])",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n\n            **Throughput Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"count(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Duration Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"p95(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Failure Rate Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"failure_rate()",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Largest Contentful Paint Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are `avg(measurements.lcp)`, `p50(measurements.lcp)`, `p75(measurements.lcp)`, `p95(measurements.lcp)`, `p99(measurements.lcp)`, and `p100(measurements.lcp)`.\n\n            ```json\n                [\n                    {\n                        "aggregate":"p95(measurements.lcp)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"is_transaction:true",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Custom Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are:\n            `avg(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p50(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p75(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p95(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p99(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p100(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `failure_rate()`\n            `apdex(x)`, where `x` is the value of the Apdex score.\n            `count()`\n\n            ```json\n            [\n                {\n                    "aggregate": "p75(measurements.ttfb)",\n                    "dataset": "events_analytics_platform",\n                    "environment": "prod",\n                    "queryType": 1,\n                    "eventTypes": ["trace_item_span"],\n                    "query": "is_transaction:true",\n                    "timeWindow": 3600,\n                    "extrapolationMode": "unknown"\n                }\n            ]\n            ```\n',
                  },
                ),
              ),
              config: Type.Optional(
                Type.Object(
                  {
                    thresholdType: Type.Union(
                      [
                        Type.Literal('absolute_diff'),
                        Type.Literal('absolute'),
                        Type.Literal('relative_diff'),
                      ],
                      { description: 'The type of threshold to apply' },
                    ),
                    measurement: Type.Union(
                      [Type.Literal('install_size'), Type.Literal('download_size')],
                      { description: 'The measurement to track' },
                    ),
                    query: Type.Optional(
                      Type.String({
                        description: 'Search query to filter which artifacts are monitored',
                      }),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description: 'Configuration for preprod static analysis detector',
                  },
                ),
              ),
              conditionGroup: Type.Optional(
                Type.Object(
                  {
                    id: Type.Optional(Type.Integer()),
                    logicType: Type.Union(
                      [
                        Type.Literal('any'),
                        Type.Literal('any-short'),
                        Type.Literal('all'),
                        Type.Literal('none'),
                      ],
                      { description: '* `any`\n* `any-short`\n* `all`\n* `none`' },
                    ),
                    conditions: Type.Optional(Type.Array(Type.Any())),
                  },
                  {
                    description:
                      'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                  },
                ),
              ),
              owner: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
                  }),
                  Type.Null(),
                ]),
              ),
              description: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'A description of the monitor. Will be used in the resulting issue.',
                  }),
                  Type.Null(),
                ]),
              ),
              enabled: Type.Optional(
                Type.Boolean({ description: 'Set to False if you want to disable the monitor.' }),
              ),
            },
            {
              description:
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            },
          ),
          Type.Object(
            {
              name: Type.Optional(
                Type.String({ maxLength: 200, description: 'Name of the monitor.' }),
              ),
              type: Type.Optional(Type.Literal('uptime_domain_failure')),
              workflowIds: Type.Optional(
                Type.Array(Type.Integer(), {
                  description:
                    "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
                }),
              ),
              dataSources: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      url: Type.String({ format: 'uri', maxLength: 255 }),
                      headers: Type.Optional(
                        Type.Record(Type.String(), Type.Any(), {
                          description: 'Additional headers to send with the check request.',
                        }),
                      ),
                      timeout_ms: Type.Integer({
                        minimum: 1000,
                        maximum: 60000,
                        description:
                          'The number of milliseconds the request will wait for a response before timing-out.',
                      }),
                      method: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('GET'),
                            Type.Literal('POST'),
                            Type.Literal('HEAD'),
                            Type.Literal('PUT'),
                            Type.Literal('DELETE'),
                            Type.Literal('PATCH'),
                            Type.Literal('OPTIONS'),
                          ],
                          {
                            description:
                              'The HTTP method used to make the check request.\n\n* `GET`\n* `POST`\n* `HEAD`\n* `PUT`\n* `DELETE`\n* `PATCH`\n* `OPTIONS`',
                          },
                        ),
                      ),
                      trace_sampling: Type.Optional(
                        Type.Boolean({
                          description:
                            'When enabled allows check requets to be considered for dowstream performance tracing.',
                          default: false,
                        }),
                      ),
                      response_capture_enabled: Type.Optional(
                        Type.Boolean({
                          description:
                            'When enabled, response body and headers will be captured on check failures.',
                          default: true,
                        }),
                      ),
                      body: Type.Optional(
                        Type.Union([
                          Type.String({ description: 'The body to send with the check request.' }),
                          Type.Null(),
                        ]),
                      ),
                      interval_seconds: Type.Union(
                        [
                          Type.Literal(60),
                          Type.Literal(300),
                          Type.Literal(600),
                          Type.Literal(1200),
                          Type.Literal(1800),
                          Type.Literal(3600),
                        ],
                        {
                          description:
                            'Time in seconds between uptime checks.\n\n* `60` - 1 minute\n* `300` - 5 minutes\n* `600` - 10 minutes\n* `1200` - 20 minutes\n* `1800` - 30 minutes\n* `3600` - 1 hour',
                        },
                      ),
                      assertion: Type.Optional(
                        Type.Union([
                          Type.Record(Type.String(), Type.Any(), {
                            description: 'The assertion to send with the check request.',
                          }),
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
              config: Type.Optional(
                Type.Object(
                  {
                    mode: Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)]),
                    environment: Type.Union([Type.String(), Type.Null()]),
                    recoveryThreshold: Type.Integer({
                      minimum: 1,
                      description:
                        'Number of consecutive successful checks required to mark monitor as recovered',
                    }),
                    downtimeThreshold: Type.Integer({
                      minimum: 1,
                      description:
                        'Number of consecutive failed checks required to mark monitor as down',
                    }),
                  },
                  {
                    additionalProperties: false,
                    description: 'A representation of an uptime alert',
                  },
                ),
              ),
              conditionGroup: Type.Optional(
                Type.Object(
                  {
                    id: Type.Optional(Type.Integer()),
                    logicType: Type.Union(
                      [
                        Type.Literal('any'),
                        Type.Literal('any-short'),
                        Type.Literal('all'),
                        Type.Literal('none'),
                      ],
                      { description: '* `any`\n* `any-short`\n* `all`\n* `none`' },
                    ),
                    conditions: Type.Optional(Type.Array(Type.Any())),
                  },
                  {
                    description:
                      'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                  },
                ),
              ),
              owner: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
                  }),
                  Type.Null(),
                ]),
              ),
              description: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'A description of the monitor. Will be used in the resulting issue.',
                  }),
                  Type.Null(),
                ]),
              ),
              enabled: Type.Optional(
                Type.Boolean({ description: 'Set to False if you want to disable the monitor.' }),
              ),
            },
            {
              description:
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            },
          ),
        ],
        {
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/detectors/:detector_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        detector_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/discover/saved/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
        query: Type.Optional(Type.String()),
        sortBy: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/discover/saved/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ maxLength: 255, description: 'The user-defined saved query name.' }),
        projects: Type.Optional(
          Type.Array(Type.Integer(), { description: 'The saved projects filter for this query.' }),
        ),
        queryDataset: Type.Optional(
          Type.Union(
            [
              Type.Literal('discover'),
              Type.Literal('error-events'),
              Type.Literal('transaction-like'),
            ],
            {
              description:
                'The dataset you would like to query. Note: `discover` is a **deprecated** value. The allowed values are: `error-events`, `transaction-like`\n\n* `discover`\n* `error-events`\n* `transaction-like`',
              default: 'error-events',
            },
          ),
        ),
        start: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The saved start time for this saved query.',
            }),
            Type.Null(),
          ]),
        ),
        end: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The saved end time for this saved query.',
            }),
            Type.Null(),
          ]),
        ),
        range: Type.Optional(
          Type.Union([
            Type.String({ description: 'The saved time range period for this saved query.' }),
            Type.Null(),
          ]),
        ),
        fields: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                'The fields, functions, or equations that can be requested for the query. At most 20 fields can be selected per request. Each field can be one of the following types:\n- A built-in key field. See possible fields in the [properties table](/product/sentry-basics/search/searchable-properties/#properties-table), under any field that is an event property.\n    - example: `field=transaction`\n- A tag. Tags should use the `tag[]` formatting to avoid ambiguity with any fields\n    - example: `field=tag[isEnterprise]`\n- A function which will be in the format of `function_name(parameters,...)`. See possible functions in the [query builder documentation](/product/discover-queries/query-builder/#stacking-functions).\n    - when a function is included, Discover will group by any tags or fields\n    - example: `field=count_if(transaction.duration,greater,300)`\n- An equation when prefixed with `equation|`. Read more about [equations here](/product/discover-queries/query-builder/query-equations/).\n    - example: `field=equation|count_if(transaction.duration,greater,300) / count() * 100`\n',
            }),
            Type.Null(),
          ]),
        ),
        orderby: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'How to order the query results. Must be something in the `field` list, excluding equations.',
            }),
            Type.Null(),
          ]),
        ),
        rollup: Type.Optional(
          Type.Union([
            Type.Integer({
              description: 'Time-bucket granularity in seconds for the saved query.',
            }),
            Type.Null(),
          ]),
        ),
        aggregations: Type.Optional(
          Type.Union([
            Type.Array(Type.Array(Type.Any()), {
              description:
                'Aggregate functions to apply, each as a `[function, column, alias]` triple.',
            }),
            Type.Null(),
          ]),
        ),
        groupby: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), { description: 'Columns to group results by.' }),
            Type.Null(),
          ]),
        ),
        conditions: Type.Optional(
          Type.Union([
            Type.Array(Type.Array(Type.Any()), {
              description: 'Filter conditions, each as a `[column, operator, value]` triple.',
            }),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 0,
              maximum: 1000,
              description: 'Maximum number of rows to return, from `0` to `1000`.',
            }),
            Type.Null(),
          ]),
        ),
        version: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 1,
              maximum: 2,
              description:
                'Saved query schema version. `1` for the legacy shape, `2` for the current one.',
            }),
            Type.Null(),
          ]),
        ),
        environment: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), { description: 'The name of environments to filter by.' }),
            Type.Null(),
          ]),
        ),
        query: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Filters results by using [query syntax](/product/sentry-basics/search/).',
            }),
            Type.Null(),
          ]),
        ),
        widths: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description: "Rendered column widths, in the same order as the query's fields.",
            }),
            Type.Null(),
          ]),
        ),
        yAxis: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description: 'Aggregate functions to be plotted on the chart.',
            }),
            Type.Null(),
          ]),
        ),
        display: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Visualization type for saved query chart. Allowed values are:\n- default\n- previous\n- top5\n- daily\n- dailytop5\n- bar\n',
            }),
            Type.Null(),
          ]),
        ),
        topEvents: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 1,
              maximum: 10,
              description: "Number of top events' timeseries to be visualized.",
            }),
            Type.Null(),
          ]),
        ),
        interval: Type.Optional(
          Type.Union([Type.String({ description: 'Resolution of the time series.' }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/discover/saved/:query_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        query_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/discover/saved/:query_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        query_id: Codec(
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
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ maxLength: 255, description: 'The user-defined saved query name.' }),
        projects: Type.Optional(
          Type.Array(Type.Integer(), { description: 'The saved projects filter for this query.' }),
        ),
        queryDataset: Type.Optional(
          Type.Union(
            [
              Type.Literal('discover'),
              Type.Literal('error-events'),
              Type.Literal('transaction-like'),
            ],
            {
              description:
                'The dataset you would like to query. Note: `discover` is a **deprecated** value. The allowed values are: `error-events`, `transaction-like`\n\n* `discover`\n* `error-events`\n* `transaction-like`',
              default: 'error-events',
            },
          ),
        ),
        start: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The saved start time for this saved query.',
            }),
            Type.Null(),
          ]),
        ),
        end: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The saved end time for this saved query.',
            }),
            Type.Null(),
          ]),
        ),
        range: Type.Optional(
          Type.Union([
            Type.String({ description: 'The saved time range period for this saved query.' }),
            Type.Null(),
          ]),
        ),
        fields: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                'The fields, functions, or equations that can be requested for the query. At most 20 fields can be selected per request. Each field can be one of the following types:\n- A built-in key field. See possible fields in the [properties table](/product/sentry-basics/search/searchable-properties/#properties-table), under any field that is an event property.\n    - example: `field=transaction`\n- A tag. Tags should use the `tag[]` formatting to avoid ambiguity with any fields\n    - example: `field=tag[isEnterprise]`\n- A function which will be in the format of `function_name(parameters,...)`. See possible functions in the [query builder documentation](/product/discover-queries/query-builder/#stacking-functions).\n    - when a function is included, Discover will group by any tags or fields\n    - example: `field=count_if(transaction.duration,greater,300)`\n- An equation when prefixed with `equation|`. Read more about [equations here](/product/discover-queries/query-builder/query-equations/).\n    - example: `field=equation|count_if(transaction.duration,greater,300) / count() * 100`\n',
            }),
            Type.Null(),
          ]),
        ),
        orderby: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'How to order the query results. Must be something in the `field` list, excluding equations.',
            }),
            Type.Null(),
          ]),
        ),
        rollup: Type.Optional(
          Type.Union([
            Type.Integer({
              description: 'Time-bucket granularity in seconds for the saved query.',
            }),
            Type.Null(),
          ]),
        ),
        aggregations: Type.Optional(
          Type.Union([
            Type.Array(Type.Array(Type.Any()), {
              description:
                'Aggregate functions to apply, each as a `[function, column, alias]` triple.',
            }),
            Type.Null(),
          ]),
        ),
        groupby: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), { description: 'Columns to group results by.' }),
            Type.Null(),
          ]),
        ),
        conditions: Type.Optional(
          Type.Union([
            Type.Array(Type.Array(Type.Any()), {
              description: 'Filter conditions, each as a `[column, operator, value]` triple.',
            }),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 0,
              maximum: 1000,
              description: 'Maximum number of rows to return, from `0` to `1000`.',
            }),
            Type.Null(),
          ]),
        ),
        version: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 1,
              maximum: 2,
              description:
                'Saved query schema version. `1` for the legacy shape, `2` for the current one.',
            }),
            Type.Null(),
          ]),
        ),
        environment: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), { description: 'The name of environments to filter by.' }),
            Type.Null(),
          ]),
        ),
        query: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Filters results by using [query syntax](/product/sentry-basics/search/).',
            }),
            Type.Null(),
          ]),
        ),
        widths: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description: "Rendered column widths, in the same order as the query's fields.",
            }),
            Type.Null(),
          ]),
        ),
        yAxis: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description: 'Aggregate functions to be plotted on the chart.',
            }),
            Type.Null(),
          ]),
        ),
        display: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Visualization type for saved query chart. Allowed values are:\n- default\n- previous\n- top5\n- daily\n- dailytop5\n- bar\n',
            }),
            Type.Null(),
          ]),
        ),
        topEvents: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 1,
              maximum: 10,
              description: "Number of top events' timeseries to be visualized.",
            }),
            Type.Null(),
          ]),
        ),
        interval: Type.Optional(
          Type.Union([Type.String({ description: 'Resolution of the time series.' }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/discover/saved/:query_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        query_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/dsn-lookup/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator('query', Type.Object({ dsn: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/environments/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        visibility: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('hidden'), Type.Literal('visible')], {
            default: 'visible',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/eventids/:event_id/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), event_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/events/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        field: Type.Array(Type.String()),
        dataset: Type.Union([
          Type.Literal('errors'),
          Type.Literal('logs'),
          Type.Literal('profile_functions'),
          Type.Literal('spans'),
          Type.Literal('tracemetrics'),
          Type.Literal('uptime_results'),
        ]),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        environment: Type.Optional(Type.Array(Type.String())),
        referrer: Type.Optional(Type.String()),
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        statsPeriod: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        query: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        allowAggregateConditions: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/events-dropped/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        dataset: Type.Union([
          Type.Literal('errors'),
          Type.Literal('logs'),
          Type.Literal('profile_functions'),
          Type.Literal('spans'),
          Type.Literal('tracemetrics'),
          Type.Literal('uptime_results'),
        ]),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        environment: Type.Optional(Type.Array(Type.String())),
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        statsPeriod: Type.Optional(Type.String()),
        interval: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.String({ pattern: '^\\d+[smhdw]?$' }),
          ]),
        ),
        outcome: Type.Optional(
          Type.Union([
            Type.Literal('filtered'),
            Type.Literal('rate_limited'),
            Type.Literal('invalid'),
            Type.Literal('abuse'),
            Type.Literal('client_discard'),
            Type.Literal('cardinality_limited'),
          ]),
        ),
        reason: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/events-timeseries/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        dataset: Type.Union([
          Type.Literal('errors'),
          Type.Literal('logs'),
          Type.Literal('profile_functions'),
          Type.Literal('spans'),
          Type.Literal('tracemetrics'),
          Type.Literal('uptime_results'),
        ]),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        environment: Type.Optional(Type.Array(Type.String())),
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        statsPeriod: Type.Optional(Type.String()),
        topEvents: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        comparisonDelta: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        interval: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.String({ pattern: '^\\d+[smhdw]?$' }),
          ]),
        ),
        sort: Type.Optional(Type.String()),
        groupBy: Type.Optional(Type.Array(Type.String())),
        yAxis: Type.Optional(Type.Array(Type.String())),
        'transformations[0]': Type.Optional(Type.Array(Type.String())),
        query: Type.Optional(Type.String()),
        disableAggregateExtrapolation: Type.Optional(
          Type.Union([Type.Literal('0'), Type.Literal('1')]),
        ),
        preventMetricAggregates: Type.Optional(Type.Union([Type.Literal('0'), Type.Literal('1')])),
        excludeOther: Type.Optional(Type.Union([Type.Literal('0'), Type.Literal('1')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/external-users/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          user_id: Type.Integer({ description: 'The user ID in Sentry.' }),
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
          id: Type.Integer({ description: 'The external actor ID.', readOnly: true }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/external-users/:external_user_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        external_user_id: Codec(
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
    tbValidator(
      'json',
      Type.Object(
        {
          user_id: Type.Integer({ description: 'The user ID in Sentry.' }),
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
          id: Type.Integer({ description: 'The external actor ID.', readOnly: true }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/external-users/:external_user_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        external_user_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/flags/logs/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        statsPeriod: Type.Optional(Type.String()),
        statsPeriodStart: Type.Optional(Type.String()),
        statsPeriodEnd: Type.Optional(Type.String()),
        flag: Type.Optional(Type.Array(Type.String())),
        provider: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('flagpole'),
              Type.Literal('generic'),
              Type.Literal('launchdarkly'),
              Type.Literal('statsig'),
              Type.Literal('unknown'),
              Type.Literal('unleash'),
            ]),
          ),
        ),
        sort: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/flags/logs/:flag_log_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        flag_log_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/forwarding/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/forwarding/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        organization_id: Type.Integer({
          description: 'The ID of the organization related to the data forwarder.',
        }),
        provider: Type.Union(
          [Type.Literal('segment'), Type.Literal('sqs'), Type.Literal('splunk')],
          {
            description:
              'The provider of the data forwarder. One of "segment", "sqs", or "splunk".\n\n* `segment` - Segment\n* `sqs` - Amazon SQS\n* `splunk` - Splunk',
          },
        ),
        is_enabled: Type.Optional(
          Type.Boolean({ description: 'Whether the data forwarder is enabled.', default: true }),
        ),
        enroll_new_projects: Type.Optional(
          Type.Boolean({
            description: "Whether to enroll new projects automatically, after they're created.",
            default: false,
          }),
        ),
        config: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description:
              "The configuration for the data forwarder, specific to the provider type. \nFor a 'sqs' provider, the required keys are queue_url, region, access_key, secret_key. If using a FIFO queue, you must also provide a message_group_id, though s3_bucket is optional. \nFor a 'segment' provider, the required keys are write_key. \nFor a 'splunk' provider, the required keys are instance_url, index, source, token.",
          }),
        ),
        project_ids: Type.Optional(
          Type.Array(Type.Integer(), {
            description:
              'The IDs of the projects connected to the data forwarder. Missing project IDs will be unenrolled if previously enrolled.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/forwarding/:data_forwarder_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        data_forwarder_id: Codec(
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
    tbValidator(
      'json',
      Type.Object({
        organization_id: Type.Integer({
          description: 'The ID of the organization related to the data forwarder.',
        }),
        provider: Type.Union(
          [Type.Literal('segment'), Type.Literal('sqs'), Type.Literal('splunk')],
          {
            description:
              'The provider of the data forwarder. One of "segment", "sqs", or "splunk".\n\n* `segment` - Segment\n* `sqs` - Amazon SQS\n* `splunk` - Splunk',
          },
        ),
        is_enabled: Type.Optional(
          Type.Boolean({ description: 'Whether the data forwarder is enabled.', default: true }),
        ),
        enroll_new_projects: Type.Optional(
          Type.Boolean({
            description: "Whether to enroll new projects automatically, after they're created.",
            default: false,
          }),
        ),
        config: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description:
              "The configuration for the data forwarder, specific to the provider type. \nFor a 'sqs' provider, the required keys are queue_url, region, access_key, secret_key. If using a FIFO queue, you must also provide a message_group_id, though s3_bucket is optional. \nFor a 'segment' provider, the required keys are write_key. \nFor a 'splunk' provider, the required keys are instance_url, index, source, token.",
          }),
        ),
        project_ids: Type.Optional(
          Type.Array(Type.Integer(), {
            description:
              'The IDs of the projects connected to the data forwarder. Missing project IDs will be unenrolled if previously enrolled.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/forwarding/:data_forwarder_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        data_forwarder_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/group-search-views/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        createdBy: Type.Optional(Type.Union([Type.Literal('me'), Type.Literal('others')])),
        sort: Type.Optional(
          Type.Array(
            Type.Union(
              [
                Type.Literal('popularity'),
                Type.Literal('-popularity'),
                Type.Literal('visited'),
                Type.Literal('-visited'),
                Type.Literal('name'),
                Type.Literal('-name'),
                Type.Literal('created'),
                Type.Literal('-created'),
              ],
              {
                description:
                  '* `popularity`\n* `-popularity`\n* `visited`\n* `-visited`\n* `name`\n* `-name`\n* `created`\n* `-created`',
              },
            ),
            { default: ['-visited'] },
          ),
        ),
        query: Type.Optional(Type.String({ minLength: 1 })),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/group-search-views/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: 'The name of the issue view.' }),
        query: Type.String({
          description:
            'The issue search query. Issue search does not support the `AND`/`OR` boolean operators or parenthesized boolean groups. To match any of several values, use the list form instead: `issue:[PROJ-AB1, PROJ-CD2]`, `issue.priority:[high, medium]`.',
        }),
        projects: Type.Array(Type.Integer(), {
          description: 'The project IDs included in the view. Use `-1` to include all projects.',
        }),
        environments: Type.Array(Type.String(), {
          description:
            'The environment names included in the view. An empty list includes all environments.',
        }),
        timeFilters: Type.Object({
          start: Type.Optional(
            Type.Union([
              Type.String({ description: 'The start of the time range in ISO-8601 format.' }),
              Type.Null(),
            ]),
          ),
          end: Type.Optional(
            Type.Union([
              Type.String({ description: 'The end of the time range in ISO-8601 format.' }),
              Type.Null(),
            ]),
          ),
          period: Type.Optional(
            Type.Union([
              Type.String({ description: 'The relative time period, such as `14d`.' }),
              Type.Null(),
            ]),
          ),
          utc: Type.Optional(
            Type.Union([
              Type.Boolean({ description: 'Whether to interpret the time range as UTC.' }),
              Type.Null(),
            ]),
          ),
        }),
        querySort: Type.Optional(
          Type.Union(
            [
              Type.Literal('date'),
              Type.Literal('new'),
              Type.Literal('trends'),
              Type.Literal('freq'),
              Type.Literal('user'),
              Type.Literal('inbox'),
              Type.Literal('recommended'),
            ],
            {
              description:
                'How to sort issues in the view.\n\n* `date` - Last Seen\n* `new` - First Seen\n* `trends` - Trends\n* `freq` - Events\n* `user` - Users\n* `inbox` - Date Added\n* `recommended` - Recommended',
              default: 'date',
            },
          ),
        ),
        starred: Type.Optional(
          Type.Boolean({ description: 'Whether to star the issue view for the current user.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        providerKey: Type.Optional(Type.String()),
        features: Type.Optional(Type.Array(Type.String())),
        includeConfig: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), integration_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), integration_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/channel-validate/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), integration_id: Type.String() }),
    ),
    tbValidator('query', Type.Object({ channel: Type.String({ minLength: 1 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/channels/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), integration_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/repos/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), integration_id: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        installableOnly: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        accessibleOnly: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.Array(Type.String())),
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        statsPeriod: Type.Optional(Type.String()),
        statsPeriodStart: Type.Optional(Type.String()),
        statsPeriodEnd: Type.Optional(Type.String()),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        groupStatsPeriod: Type.Optional(
          Type.Union([
            Type.Literal(''),
            Type.Literal('14d'),
            Type.Literal('24h'),
            Type.Literal('auto'),
          ]),
        ),
        shortIdLookup: Type.Optional(Type.Union([Type.Literal('0'), Type.Literal('1')])),
        query: Type.Optional(Type.String({ default: 'is:unresolved' })),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('date'),
              Type.Literal('freq'),
              Type.Literal('inbox'),
              Type.Literal('new'),
              Type.Literal('recommended'),
              Type.Literal('trends'),
              Type.Literal('user'),
            ],
            { default: 'date' },
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('inbox'),
              Type.Literal('integrationIssues'),
              Type.Literal('latestEventHasAttachments'),
              Type.Literal('owners'),
              Type.Literal('sentryAppIssues'),
              Type.Literal('sessions'),
            ]),
          ),
        ),
        collapse: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('base'),
              Type.Literal('filtered'),
              Type.Literal('lifetime'),
              Type.Literal('stats'),
              Type.Literal('unhandled'),
            ]),
          ),
        ),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/issues/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.Array(Type.String())),
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        id: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        statsPeriod: Type.Optional(Type.String()),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        query: Type.Optional(Type.String({ default: 'is:unresolved' })),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('date'),
              Type.Literal('freq'),
              Type.Literal('inbox'),
              Type.Literal('new'),
              Type.Literal('recommended'),
              Type.Literal('trends'),
              Type.Literal('user'),
            ],
            { default: 'date' },
          ),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        inbox: Type.Optional(
          Type.Boolean({ description: 'If true, marks the issue as reviewed by the requestor.' }),
        ),
        status: Type.Optional(
          Type.Union(
            [
              Type.Literal('resolved'),
              Type.Literal('unresolved'),
              Type.Literal('ignored'),
              Type.Literal('resolvedInNextRelease'),
              Type.Literal('muted'),
            ],
            {
              description:
                'The new status for the issues.\n\n* `resolved`\n* `unresolved`\n* `ignored`\n* `resolvedInNextRelease`\n* `muted`',
            },
          ),
        ),
        statusDetails: Type.Optional(
          Type.Object({
            inNextRelease: Type.Optional(
              Type.Boolean({
                description: 'If true, marks the issue as resolved in the next release.',
              }),
            ),
            inRelease: Type.Optional(
              Type.String({
                description:
                  'The version of the release that the issue should be resolved in.If set to `latest`, the latest release will be used.',
              }),
            ),
            inCommit: Type.Optional(
              Type.Object({
                commit: Type.String({ description: 'The SHA of the resolving commit.' }),
                repository: Type.String({
                  description: 'The name of the repository (as it appears in Sentry).',
                }),
              }),
            ),
            ignoreDuration: Type.Optional(
              Type.Integer({
                minimum: 0,
                description: 'Ignore the issue until for this many minutes.',
              }),
            ),
            ignoreCount: Type.Optional(
              Type.Integer({
                minimum: 0,
                description:
                  'Ignore the issue until it has occurred this many times in `ignoreWindow` minutes.',
              }),
            ),
            ignoreWindow: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 10080,
                description:
                  'Ignore the issue until it has occurred `ignoreCount` times in this many minutes. (Max: 1 week)',
              }),
            ),
            ignoreUserCount: Type.Optional(
              Type.Integer({
                minimum: 0,
                description:
                  'Ignore the issue until it has affected this many users in `ignoreUserWindow` minutes.',
              }),
            ),
            ignoreUserWindow: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 10080,
                description:
                  'Ignore the issue until it has affected `ignoreUserCount` users in this many minutes. (Max: 1 week)',
              }),
            ),
          }),
        ),
        substatus: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('archived_until_escalating'),
                Type.Literal('archived_until_condition_met'),
                Type.Literal('archived_forever'),
                Type.Literal('escalating'),
                Type.Literal('ongoing'),
                Type.Literal('regressed'),
                Type.Literal('new'),
              ],
              {
                description:
                  'The new substatus of the issue.\n\n* `archived_until_escalating`\n* `archived_until_condition_met`\n* `archived_forever`\n* `escalating`\n* `ongoing`\n* `regressed`\n* `new`',
              },
            ),
            Type.Null(),
          ]),
        ),
        hasSeen: Type.Optional(
          Type.Boolean({ description: 'If true, marks the issue as seen by the requestor.' }),
        ),
        isBookmarked: Type.Optional(
          Type.Boolean({ description: 'If true, bookmarks the issue for the requestor.' }),
        ),
        isPublic: Type.Optional(Type.Boolean({ description: 'If true, publishes the issue.' })),
        isSubscribed: Type.Optional(
          Type.Boolean({ description: 'If true, subscribes the requestor to the issue.' }),
        ),
        merge: Type.Optional(Type.Boolean({ description: 'If true, merges the issues together.' })),
        discard: Type.Optional(
          Type.Boolean({ description: 'If true, discards the issues instead of updating them.' }),
        ),
        assignedTo: Type.Optional(
          Type.String({
            description:
              'The user or team that should be assigned to the issues. Values take the form of `<user_id>`, `user:<user_id>`, `<username>`, `<user_primary_email>`, or `team:<team_id>`.',
          }),
        ),
        priority: Type.Optional(
          Type.Union([Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')], {
            description:
              'The priority that should be set for the issues\n\n* `low`\n* `medium`\n* `high`',
          }),
        ),
        ignoreDuration: Type.Optional(
          Type.Integer({ minimum: 0, description: 'Ignore the issue for this many minutes.' }),
        ),
        ignoreCount: Type.Optional(
          Type.Integer({
            minimum: 0,
            description: 'Ignore the issue until it is seen this many more times.',
          }),
        ),
        ignoreWindow: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 10080,
            description:
              'Window in minutes over which `ignoreCount` is measured. Maximum is 7 days.',
          }),
        ),
        ignoreUserCount: Type.Optional(
          Type.Integer({
            minimum: 0,
            description: 'Ignore the issue until it affects this many more users.',
          }),
        ),
        ignoreUserWindow: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 10080,
            description:
              'Window in minutes over which `ignoreUserCount` is measured. Maximum is 7 days.',
          }),
        ),
        snoozeDuration: Type.Optional(
          Type.Union([
            Type.Integer({ minimum: 0, description: 'Snooze the issue for this many minutes.' }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/issues/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.Array(Type.String())),
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        id: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        statsPeriod: Type.Optional(Type.String()),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        query: Type.Optional(Type.String({ default: 'is:unresolved' })),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('date'),
              Type.Literal('freq'),
              Type.Literal('inbox'),
              Type.Literal('new'),
              Type.Literal('recommended'),
              Type.Literal('trends'),
              Type.Literal('user'),
            ],
            { default: 'date' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/members/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/members/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        email: Type.String({
          format: 'email',
          maxLength: 75,
          description: 'The email address to send the invitation to.',
        }),
        role: Type.Optional(
          Type.Union(
            [
              Type.Literal('member'),
              Type.Literal('admin'),
              Type.Literal('manager'),
              Type.Literal('owner'),
            ],
            {
              description:
                'Deprecated, use `orgRole`. The organization-level role to assign.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
              deprecated: true,
              default: 'member',
            },
          ),
        ),
        orgRole: Type.Optional(
          Type.Union(
            [
              Type.Literal('billing'),
              Type.Literal('member'),
              Type.Literal('manager'),
              Type.Literal('owner'),
              Type.Literal('admin'),
            ],
            {
              description:
                "The organization-level role of the new member. Roles include:\n\n* `billing` - Can manage payment and compliance details.\n* `member` - Can view and act on events, as well as view most other data within the organization.\n* `manager` - Has full management access to all teams and projects. Can also manage\n        the organization's membership.\n* `owner` - Has unrestricted access to the organization, its data, and its\n        settings. Can add, modify, and delete projects and members, as well as\n        make billing and plan changes.\n* `admin` - Can edit global integrations, manage projects, and add/remove teams.\n        They automatically assume the Team Admin role for teams they join.\n        Note: This role can no longer be assigned in Business and Enterprise plans. Use `TeamRoles` instead.\n        ",
              default: 'member',
            },
          ),
        ),
        teams: Type.Optional(
          Type.Array(Type.Any(), {
            description: 'Deprecated, use `teamRoles`. Slugs of teams to add the member to.',
            deprecated: true,
          }),
        ),
        teamRoles: Type.Optional(
          Type.Union([
            Type.Array(Type.Record(Type.String(), Type.Any()), {
              description:
                "The team and team-roles assigned to the member. Team roles can be either:\n        - `contributor` - Can view and act on issues. Depending on organization settings, they can also add team members.\n        - `admin` - Has full management access to their team's membership and projects.",
            }),
            Type.Null(),
          ]),
        ),
        sendInvite: Type.Optional(
          Type.Boolean({
            description:
              'Whether or not to send an invite notification through email. Defaults to True.',
            writeOnly: true,
            default: true,
          }),
        ),
        reinvite: Type.Optional(
          Type.Boolean({
            description:
              'Whether or not to re-invite a user who has already been invited to the organization. Defaults to True.',
          }),
        ),
        regenerate: Type.Optional(
          Type.Boolean({
            description: 'Reissue the invite token, invalidating any previously sent invite link.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/members/:member_id/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), member_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/members/:member_id/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), member_id: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        orgRole: Type.Optional(
          Type.Union(
            [
              Type.Literal('billing'),
              Type.Literal('member'),
              Type.Literal('manager'),
              Type.Literal('owner'),
              Type.Literal('admin'),
            ],
            {
              description:
                "The organization role of the member. The options are:\n\n* `billing` - Can manage payment and compliance details.\n* `member` - Can view and act on events, as well as view most other data within the organization.\n* `manager` - Has full management access to all teams and projects. Can also manage\n        the organization's membership.\n* `owner` - Has unrestricted access to the organization, its data, and its\n        settings. Can add, modify, and delete projects and members, as well as\n        make billing and plan changes.\n* `admin` - Can edit global integrations, manage projects, and add/remove teams.\n        They automatically assume the Team Admin role for teams they join.\n        Note: This role can no longer be assigned in Business and Enterprise plans. Use `TeamRoles` instead.\n        ",
            },
          ),
        ),
        teamRoles: Type.Optional(
          Type.Union([
            Type.Array(Type.Record(Type.String(), Type.Any()), {
              description:
                '\nConfigures the team role of the member. The two roles are:\n- `contributor` - Can view and act on issues. Depending on organization settings, they can also add team members.\n- `admin` - Has full management access to their team\'s membership and projects.\n```json\n{\n    "teamRoles": [\n        {\n            "teamSlug": "ancient-gabelers",\n            "role": "admin"\n        },\n        {\n            "teamSlug": "powerful-abolitionist",\n            "role": "contributor"\n        }\n    ]\n}\n```\n',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/members/:member_id/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), member_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/members/:member_id/teams/:team_id_or_slug/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        member_id: Type.String(),
        team_id_or_slug: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        teamRole: Type.Optional(
          Type.Union([Type.Literal('contributor'), Type.Literal('admin')], {
            description:
              "The team-level role to switch to. Valid roles include:\n\n* `contributor` - Contributors can view and act on events, as well as view most other data within the team's projects.\n* `admin` - Admin privileges on the team. They can create and remove projects, and can manage the team's memberships.",
            default: 'contributor',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/members/:member_id/teams/:team_id_or_slug/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        member_id: Type.String(),
        team_id_or_slug: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/members/:member_id/teams/:team_id_or_slug/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        member_id: Type.String(),
        team_id_or_slug: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/monitors/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        environment: Type.Optional(Type.Array(Type.String())),
        owner: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/monitors/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          project: Type.String({
            description: 'The project ID or slug to associate the monitor to.',
          }),
          name: Type.String({
            maxLength: 128,
            description:
              'Name of the monitor. Used for notifications. If not set the slug will be derived from your monitor name.',
          }),
          config: Type.Object({
            schedule_type: Type.Optional(
              Type.Union([Type.Literal('crontab'), Type.Literal('interval')], {
                description:
                  'Currently supports "crontab" or "interval"\n\n* `crontab`\n* `interval`',
              }),
            ),
            schedule: Type.Any({
              description:
                "Varies depending on the schedule_type. Is either a crontab string, or a 2 element tuple for intervals (e.g. [1, 'day'])",
            }),
            checkin_margin: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  maximum: 40320,
                  description:
                    'How long (in minutes) after the expected checkin time will we wait until we consider the checkin to have been missed.',
                }),
                Type.Null(),
              ]),
            ),
            max_runtime: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  maximum: 10080,
                  description:
                    'How long (in minutes) is the checkin allowed to run for in CheckInStatus.IN_PROGRESS before it is considered failed. Maximum 10080 (7 days).',
                }),
                Type.Null(),
              ]),
            ),
            timezone: Type.Optional(
              Type.Union(
                [
                  Type.Literal('Africa/Abidjan'),
                  Type.Literal('Africa/Accra'),
                  Type.Literal('Africa/Addis_Ababa'),
                  Type.Literal('Africa/Algiers'),
                  Type.Literal('Africa/Asmara'),
                  Type.Literal('Africa/Asmera'),
                  Type.Literal('Africa/Bamako'),
                  Type.Literal('Africa/Bangui'),
                  Type.Literal('Africa/Banjul'),
                  Type.Literal('Africa/Bissau'),
                  Type.Literal('Africa/Blantyre'),
                  Type.Literal('Africa/Brazzaville'),
                  Type.Literal('Africa/Bujumbura'),
                  Type.Literal('Africa/Cairo'),
                  Type.Literal('Africa/Casablanca'),
                  Type.Literal('Africa/Ceuta'),
                  Type.Literal('Africa/Conakry'),
                  Type.Literal('Africa/Dakar'),
                  Type.Literal('Africa/Dar_es_Salaam'),
                  Type.Literal('Africa/Djibouti'),
                  Type.Literal('Africa/Douala'),
                  Type.Literal('Africa/El_Aaiun'),
                  Type.Literal('Africa/Freetown'),
                  Type.Literal('Africa/Gaborone'),
                  Type.Literal('Africa/Harare'),
                  Type.Literal('Africa/Johannesburg'),
                  Type.Literal('Africa/Juba'),
                  Type.Literal('Africa/Kampala'),
                  Type.Literal('Africa/Khartoum'),
                  Type.Literal('Africa/Kigali'),
                  Type.Literal('Africa/Kinshasa'),
                  Type.Literal('Africa/Lagos'),
                  Type.Literal('Africa/Libreville'),
                  Type.Literal('Africa/Lome'),
                  Type.Literal('Africa/Luanda'),
                  Type.Literal('Africa/Lubumbashi'),
                  Type.Literal('Africa/Lusaka'),
                  Type.Literal('Africa/Malabo'),
                  Type.Literal('Africa/Maputo'),
                  Type.Literal('Africa/Maseru'),
                  Type.Literal('Africa/Mbabane'),
                  Type.Literal('Africa/Mogadishu'),
                  Type.Literal('Africa/Monrovia'),
                  Type.Literal('Africa/Nairobi'),
                  Type.Literal('Africa/Ndjamena'),
                  Type.Literal('Africa/Niamey'),
                  Type.Literal('Africa/Nouakchott'),
                  Type.Literal('Africa/Ouagadougou'),
                  Type.Literal('Africa/Porto-Novo'),
                  Type.Literal('Africa/Sao_Tome'),
                  Type.Literal('Africa/Timbuktu'),
                  Type.Literal('Africa/Tripoli'),
                  Type.Literal('Africa/Tunis'),
                  Type.Literal('Africa/Windhoek'),
                  Type.Literal('America/Adak'),
                  Type.Literal('America/Anchorage'),
                  Type.Literal('America/Anguilla'),
                  Type.Literal('America/Antigua'),
                  Type.Literal('America/Araguaina'),
                  Type.Literal('America/Argentina/Buenos_Aires'),
                  Type.Literal('America/Argentina/Catamarca'),
                  Type.Literal('America/Argentina/ComodRivadavia'),
                  Type.Literal('America/Argentina/Cordoba'),
                  Type.Literal('America/Argentina/Jujuy'),
                  Type.Literal('America/Argentina/La_Rioja'),
                  Type.Literal('America/Argentina/Mendoza'),
                  Type.Literal('America/Argentina/Rio_Gallegos'),
                  Type.Literal('America/Argentina/Salta'),
                  Type.Literal('America/Argentina/San_Juan'),
                  Type.Literal('America/Argentina/San_Luis'),
                  Type.Literal('America/Argentina/Tucuman'),
                  Type.Literal('America/Argentina/Ushuaia'),
                  Type.Literal('America/Aruba'),
                  Type.Literal('America/Asuncion'),
                  Type.Literal('America/Atikokan'),
                  Type.Literal('America/Atka'),
                  Type.Literal('America/Bahia'),
                  Type.Literal('America/Bahia_Banderas'),
                  Type.Literal('America/Barbados'),
                  Type.Literal('America/Belem'),
                  Type.Literal('America/Belize'),
                  Type.Literal('America/Blanc-Sablon'),
                  Type.Literal('America/Boa_Vista'),
                  Type.Literal('America/Bogota'),
                  Type.Literal('America/Boise'),
                  Type.Literal('America/Buenos_Aires'),
                  Type.Literal('America/Cambridge_Bay'),
                  Type.Literal('America/Campo_Grande'),
                  Type.Literal('America/Cancun'),
                  Type.Literal('America/Caracas'),
                  Type.Literal('America/Catamarca'),
                  Type.Literal('America/Cayenne'),
                  Type.Literal('America/Cayman'),
                  Type.Literal('America/Chicago'),
                  Type.Literal('America/Chihuahua'),
                  Type.Literal('America/Ciudad_Juarez'),
                  Type.Literal('America/Coral_Harbour'),
                  Type.Literal('America/Cordoba'),
                  Type.Literal('America/Costa_Rica'),
                  Type.Literal('America/Coyhaique'),
                  Type.Literal('America/Creston'),
                  Type.Literal('America/Cuiaba'),
                  Type.Literal('America/Curacao'),
                  Type.Literal('America/Danmarkshavn'),
                  Type.Literal('America/Dawson'),
                  Type.Literal('America/Dawson_Creek'),
                  Type.Literal('America/Denver'),
                  Type.Literal('America/Detroit'),
                  Type.Literal('America/Dominica'),
                  Type.Literal('America/Edmonton'),
                  Type.Literal('America/Eirunepe'),
                  Type.Literal('America/El_Salvador'),
                  Type.Literal('America/Ensenada'),
                  Type.Literal('America/Fort_Nelson'),
                  Type.Literal('America/Fort_Wayne'),
                  Type.Literal('America/Fortaleza'),
                  Type.Literal('America/Glace_Bay'),
                  Type.Literal('America/Godthab'),
                  Type.Literal('America/Goose_Bay'),
                  Type.Literal('America/Grand_Turk'),
                  Type.Literal('America/Grenada'),
                  Type.Literal('America/Guadeloupe'),
                  Type.Literal('America/Guatemala'),
                  Type.Literal('America/Guayaquil'),
                  Type.Literal('America/Guyana'),
                  Type.Literal('America/Halifax'),
                  Type.Literal('America/Havana'),
                  Type.Literal('America/Hermosillo'),
                  Type.Literal('America/Indiana/Indianapolis'),
                  Type.Literal('America/Indiana/Knox'),
                  Type.Literal('America/Indiana/Marengo'),
                  Type.Literal('America/Indiana/Petersburg'),
                  Type.Literal('America/Indiana/Tell_City'),
                  Type.Literal('America/Indiana/Vevay'),
                  Type.Literal('America/Indiana/Vincennes'),
                  Type.Literal('America/Indiana/Winamac'),
                  Type.Literal('America/Indianapolis'),
                  Type.Literal('America/Inuvik'),
                  Type.Literal('America/Iqaluit'),
                  Type.Literal('America/Jamaica'),
                  Type.Literal('America/Jujuy'),
                  Type.Literal('America/Juneau'),
                  Type.Literal('America/Kentucky/Louisville'),
                  Type.Literal('America/Kentucky/Monticello'),
                  Type.Literal('America/Knox_IN'),
                  Type.Literal('America/Kralendijk'),
                  Type.Literal('America/La_Paz'),
                  Type.Literal('America/Lima'),
                  Type.Literal('America/Los_Angeles'),
                  Type.Literal('America/Louisville'),
                  Type.Literal('America/Lower_Princes'),
                  Type.Literal('America/Maceio'),
                  Type.Literal('America/Managua'),
                  Type.Literal('America/Manaus'),
                  Type.Literal('America/Marigot'),
                  Type.Literal('America/Martinique'),
                  Type.Literal('America/Matamoros'),
                  Type.Literal('America/Mazatlan'),
                  Type.Literal('America/Mendoza'),
                  Type.Literal('America/Menominee'),
                  Type.Literal('America/Merida'),
                  Type.Literal('America/Metlakatla'),
                  Type.Literal('America/Mexico_City'),
                  Type.Literal('America/Miquelon'),
                  Type.Literal('America/Moncton'),
                  Type.Literal('America/Monterrey'),
                  Type.Literal('America/Montevideo'),
                  Type.Literal('America/Montreal'),
                  Type.Literal('America/Montserrat'),
                  Type.Literal('America/Nassau'),
                  Type.Literal('America/New_York'),
                  Type.Literal('America/Nipigon'),
                  Type.Literal('America/Nome'),
                  Type.Literal('America/Noronha'),
                  Type.Literal('America/North_Dakota/Beulah'),
                  Type.Literal('America/North_Dakota/Center'),
                  Type.Literal('America/North_Dakota/New_Salem'),
                  Type.Literal('America/Nuuk'),
                  Type.Literal('America/Ojinaga'),
                  Type.Literal('America/Panama'),
                  Type.Literal('America/Pangnirtung'),
                  Type.Literal('America/Paramaribo'),
                  Type.Literal('America/Phoenix'),
                  Type.Literal('America/Port-au-Prince'),
                  Type.Literal('America/Port_of_Spain'),
                  Type.Literal('America/Porto_Acre'),
                  Type.Literal('America/Porto_Velho'),
                  Type.Literal('America/Puerto_Rico'),
                  Type.Literal('America/Punta_Arenas'),
                  Type.Literal('America/Rainy_River'),
                  Type.Literal('America/Rankin_Inlet'),
                  Type.Literal('America/Recife'),
                  Type.Literal('America/Regina'),
                  Type.Literal('America/Resolute'),
                  Type.Literal('America/Rio_Branco'),
                  Type.Literal('America/Rosario'),
                  Type.Literal('America/Santa_Isabel'),
                  Type.Literal('America/Santarem'),
                  Type.Literal('America/Santiago'),
                  Type.Literal('America/Santo_Domingo'),
                  Type.Literal('America/Sao_Paulo'),
                  Type.Literal('America/Scoresbysund'),
                  Type.Literal('America/Shiprock'),
                  Type.Literal('America/Sitka'),
                  Type.Literal('America/St_Barthelemy'),
                  Type.Literal('America/St_Johns'),
                  Type.Literal('America/St_Kitts'),
                  Type.Literal('America/St_Lucia'),
                  Type.Literal('America/St_Thomas'),
                  Type.Literal('America/St_Vincent'),
                  Type.Literal('America/Swift_Current'),
                  Type.Literal('America/Tegucigalpa'),
                  Type.Literal('America/Thule'),
                  Type.Literal('America/Thunder_Bay'),
                  Type.Literal('America/Tijuana'),
                  Type.Literal('America/Toronto'),
                  Type.Literal('America/Tortola'),
                  Type.Literal('America/Vancouver'),
                  Type.Literal('America/Virgin'),
                  Type.Literal('America/Whitehorse'),
                  Type.Literal('America/Winnipeg'),
                  Type.Literal('America/Yakutat'),
                  Type.Literal('America/Yellowknife'),
                  Type.Literal('Antarctica/Casey'),
                  Type.Literal('Antarctica/Davis'),
                  Type.Literal('Antarctica/DumontDUrville'),
                  Type.Literal('Antarctica/Macquarie'),
                  Type.Literal('Antarctica/Mawson'),
                  Type.Literal('Antarctica/McMurdo'),
                  Type.Literal('Antarctica/Palmer'),
                  Type.Literal('Antarctica/Rothera'),
                  Type.Literal('Antarctica/South_Pole'),
                  Type.Literal('Antarctica/Syowa'),
                  Type.Literal('Antarctica/Troll'),
                  Type.Literal('Antarctica/Vostok'),
                  Type.Literal('Arctic/Longyearbyen'),
                  Type.Literal('Asia/Aden'),
                  Type.Literal('Asia/Almaty'),
                  Type.Literal('Asia/Amman'),
                  Type.Literal('Asia/Anadyr'),
                  Type.Literal('Asia/Aqtau'),
                  Type.Literal('Asia/Aqtobe'),
                  Type.Literal('Asia/Ashgabat'),
                  Type.Literal('Asia/Ashkhabad'),
                  Type.Literal('Asia/Atyrau'),
                  Type.Literal('Asia/Baghdad'),
                  Type.Literal('Asia/Bahrain'),
                  Type.Literal('Asia/Baku'),
                  Type.Literal('Asia/Bangkok'),
                  Type.Literal('Asia/Barnaul'),
                  Type.Literal('Asia/Beirut'),
                  Type.Literal('Asia/Bishkek'),
                  Type.Literal('Asia/Brunei'),
                  Type.Literal('Asia/Calcutta'),
                  Type.Literal('Asia/Chita'),
                  Type.Literal('Asia/Choibalsan'),
                  Type.Literal('Asia/Chongqing'),
                  Type.Literal('Asia/Chungking'),
                  Type.Literal('Asia/Colombo'),
                  Type.Literal('Asia/Dacca'),
                  Type.Literal('Asia/Damascus'),
                  Type.Literal('Asia/Dhaka'),
                  Type.Literal('Asia/Dili'),
                  Type.Literal('Asia/Dubai'),
                  Type.Literal('Asia/Dushanbe'),
                  Type.Literal('Asia/Famagusta'),
                  Type.Literal('Asia/Gaza'),
                  Type.Literal('Asia/Harbin'),
                  Type.Literal('Asia/Hebron'),
                  Type.Literal('Asia/Ho_Chi_Minh'),
                  Type.Literal('Asia/Hong_Kong'),
                  Type.Literal('Asia/Hovd'),
                  Type.Literal('Asia/Irkutsk'),
                  Type.Literal('Asia/Istanbul'),
                  Type.Literal('Asia/Jakarta'),
                  Type.Literal('Asia/Jayapura'),
                  Type.Literal('Asia/Jerusalem'),
                  Type.Literal('Asia/Kabul'),
                  Type.Literal('Asia/Kamchatka'),
                  Type.Literal('Asia/Karachi'),
                  Type.Literal('Asia/Kashgar'),
                  Type.Literal('Asia/Kathmandu'),
                  Type.Literal('Asia/Katmandu'),
                  Type.Literal('Asia/Khandyga'),
                  Type.Literal('Asia/Kolkata'),
                  Type.Literal('Asia/Krasnoyarsk'),
                  Type.Literal('Asia/Kuala_Lumpur'),
                  Type.Literal('Asia/Kuching'),
                  Type.Literal('Asia/Kuwait'),
                  Type.Literal('Asia/Macao'),
                  Type.Literal('Asia/Macau'),
                  Type.Literal('Asia/Magadan'),
                  Type.Literal('Asia/Makassar'),
                  Type.Literal('Asia/Manila'),
                  Type.Literal('Asia/Muscat'),
                  Type.Literal('Asia/Nicosia'),
                  Type.Literal('Asia/Novokuznetsk'),
                  Type.Literal('Asia/Novosibirsk'),
                  Type.Literal('Asia/Omsk'),
                  Type.Literal('Asia/Oral'),
                  Type.Literal('Asia/Phnom_Penh'),
                  Type.Literal('Asia/Pontianak'),
                  Type.Literal('Asia/Pyongyang'),
                  Type.Literal('Asia/Qatar'),
                  Type.Literal('Asia/Qostanay'),
                  Type.Literal('Asia/Qyzylorda'),
                  Type.Literal('Asia/Rangoon'),
                  Type.Literal('Asia/Riyadh'),
                  Type.Literal('Asia/Saigon'),
                  Type.Literal('Asia/Sakhalin'),
                  Type.Literal('Asia/Samarkand'),
                  Type.Literal('Asia/Seoul'),
                  Type.Literal('Asia/Shanghai'),
                  Type.Literal('Asia/Singapore'),
                  Type.Literal('Asia/Srednekolymsk'),
                  Type.Literal('Asia/Taipei'),
                  Type.Literal('Asia/Tashkent'),
                  Type.Literal('Asia/Tbilisi'),
                  Type.Literal('Asia/Tehran'),
                  Type.Literal('Asia/Tel_Aviv'),
                  Type.Literal('Asia/Thimbu'),
                  Type.Literal('Asia/Thimphu'),
                  Type.Literal('Asia/Tokyo'),
                  Type.Literal('Asia/Tomsk'),
                  Type.Literal('Asia/Ujung_Pandang'),
                  Type.Literal('Asia/Ulaanbaatar'),
                  Type.Literal('Asia/Ulan_Bator'),
                  Type.Literal('Asia/Urumqi'),
                  Type.Literal('Asia/Ust-Nera'),
                  Type.Literal('Asia/Vientiane'),
                  Type.Literal('Asia/Vladivostok'),
                  Type.Literal('Asia/Yakutsk'),
                  Type.Literal('Asia/Yangon'),
                  Type.Literal('Asia/Yekaterinburg'),
                  Type.Literal('Asia/Yerevan'),
                  Type.Literal('Atlantic/Azores'),
                  Type.Literal('Atlantic/Bermuda'),
                  Type.Literal('Atlantic/Canary'),
                  Type.Literal('Atlantic/Cape_Verde'),
                  Type.Literal('Atlantic/Faeroe'),
                  Type.Literal('Atlantic/Faroe'),
                  Type.Literal('Atlantic/Jan_Mayen'),
                  Type.Literal('Atlantic/Madeira'),
                  Type.Literal('Atlantic/Reykjavik'),
                  Type.Literal('Atlantic/South_Georgia'),
                  Type.Literal('Atlantic/St_Helena'),
                  Type.Literal('Atlantic/Stanley'),
                  Type.Literal('Australia/ACT'),
                  Type.Literal('Australia/Adelaide'),
                  Type.Literal('Australia/Brisbane'),
                  Type.Literal('Australia/Broken_Hill'),
                  Type.Literal('Australia/Canberra'),
                  Type.Literal('Australia/Currie'),
                  Type.Literal('Australia/Darwin'),
                  Type.Literal('Australia/Eucla'),
                  Type.Literal('Australia/Hobart'),
                  Type.Literal('Australia/LHI'),
                  Type.Literal('Australia/Lindeman'),
                  Type.Literal('Australia/Lord_Howe'),
                  Type.Literal('Australia/Melbourne'),
                  Type.Literal('Australia/NSW'),
                  Type.Literal('Australia/North'),
                  Type.Literal('Australia/Perth'),
                  Type.Literal('Australia/Queensland'),
                  Type.Literal('Australia/South'),
                  Type.Literal('Australia/Sydney'),
                  Type.Literal('Australia/Tasmania'),
                  Type.Literal('Australia/Victoria'),
                  Type.Literal('Australia/West'),
                  Type.Literal('Australia/Yancowinna'),
                  Type.Literal('Brazil/Acre'),
                  Type.Literal('Brazil/DeNoronha'),
                  Type.Literal('Brazil/East'),
                  Type.Literal('Brazil/West'),
                  Type.Literal('CET'),
                  Type.Literal('CST6CDT'),
                  Type.Literal('Canada/Atlantic'),
                  Type.Literal('Canada/Central'),
                  Type.Literal('Canada/Eastern'),
                  Type.Literal('Canada/Mountain'),
                  Type.Literal('Canada/Newfoundland'),
                  Type.Literal('Canada/Pacific'),
                  Type.Literal('Canada/Saskatchewan'),
                  Type.Literal('Canada/Yukon'),
                  Type.Literal('Chile/Continental'),
                  Type.Literal('Chile/EasterIsland'),
                  Type.Literal('Cuba'),
                  Type.Literal('EET'),
                  Type.Literal('EST'),
                  Type.Literal('EST5EDT'),
                  Type.Literal('Egypt'),
                  Type.Literal('Eire'),
                  Type.Literal('Etc/GMT'),
                  Type.Literal('Etc/GMT+0'),
                  Type.Literal('Etc/GMT+1'),
                  Type.Literal('Etc/GMT+10'),
                  Type.Literal('Etc/GMT+11'),
                  Type.Literal('Etc/GMT+12'),
                  Type.Literal('Etc/GMT+2'),
                  Type.Literal('Etc/GMT+3'),
                  Type.Literal('Etc/GMT+4'),
                  Type.Literal('Etc/GMT+5'),
                  Type.Literal('Etc/GMT+6'),
                  Type.Literal('Etc/GMT+7'),
                  Type.Literal('Etc/GMT+8'),
                  Type.Literal('Etc/GMT+9'),
                  Type.Literal('Etc/GMT-0'),
                  Type.Literal('Etc/GMT-1'),
                  Type.Literal('Etc/GMT-10'),
                  Type.Literal('Etc/GMT-11'),
                  Type.Literal('Etc/GMT-12'),
                  Type.Literal('Etc/GMT-13'),
                  Type.Literal('Etc/GMT-14'),
                  Type.Literal('Etc/GMT-2'),
                  Type.Literal('Etc/GMT-3'),
                  Type.Literal('Etc/GMT-4'),
                  Type.Literal('Etc/GMT-5'),
                  Type.Literal('Etc/GMT-6'),
                  Type.Literal('Etc/GMT-7'),
                  Type.Literal('Etc/GMT-8'),
                  Type.Literal('Etc/GMT-9'),
                  Type.Literal('Etc/GMT0'),
                  Type.Literal('Etc/Greenwich'),
                  Type.Literal('Etc/UCT'),
                  Type.Literal('Etc/UTC'),
                  Type.Literal('Etc/Universal'),
                  Type.Literal('Etc/Zulu'),
                  Type.Literal('Europe/Amsterdam'),
                  Type.Literal('Europe/Andorra'),
                  Type.Literal('Europe/Astrakhan'),
                  Type.Literal('Europe/Athens'),
                  Type.Literal('Europe/Belfast'),
                  Type.Literal('Europe/Belgrade'),
                  Type.Literal('Europe/Berlin'),
                  Type.Literal('Europe/Bratislava'),
                  Type.Literal('Europe/Brussels'),
                  Type.Literal('Europe/Bucharest'),
                  Type.Literal('Europe/Budapest'),
                  Type.Literal('Europe/Busingen'),
                  Type.Literal('Europe/Chisinau'),
                  Type.Literal('Europe/Copenhagen'),
                  Type.Literal('Europe/Dublin'),
                  Type.Literal('Europe/Gibraltar'),
                  Type.Literal('Europe/Guernsey'),
                  Type.Literal('Europe/Helsinki'),
                  Type.Literal('Europe/Isle_of_Man'),
                  Type.Literal('Europe/Istanbul'),
                  Type.Literal('Europe/Jersey'),
                  Type.Literal('Europe/Kaliningrad'),
                  Type.Literal('Europe/Kiev'),
                  Type.Literal('Europe/Kirov'),
                  Type.Literal('Europe/Kyiv'),
                  Type.Literal('Europe/Lisbon'),
                  Type.Literal('Europe/Ljubljana'),
                  Type.Literal('Europe/London'),
                  Type.Literal('Europe/Luxembourg'),
                  Type.Literal('Europe/Madrid'),
                  Type.Literal('Europe/Malta'),
                  Type.Literal('Europe/Mariehamn'),
                  Type.Literal('Europe/Minsk'),
                  Type.Literal('Europe/Monaco'),
                  Type.Literal('Europe/Moscow'),
                  Type.Literal('Europe/Nicosia'),
                  Type.Literal('Europe/Oslo'),
                  Type.Literal('Europe/Paris'),
                  Type.Literal('Europe/Podgorica'),
                  Type.Literal('Europe/Prague'),
                  Type.Literal('Europe/Riga'),
                  Type.Literal('Europe/Rome'),
                  Type.Literal('Europe/Samara'),
                  Type.Literal('Europe/San_Marino'),
                  Type.Literal('Europe/Sarajevo'),
                  Type.Literal('Europe/Saratov'),
                  Type.Literal('Europe/Simferopol'),
                  Type.Literal('Europe/Skopje'),
                  Type.Literal('Europe/Sofia'),
                  Type.Literal('Europe/Stockholm'),
                  Type.Literal('Europe/Tallinn'),
                  Type.Literal('Europe/Tirane'),
                  Type.Literal('Europe/Tiraspol'),
                  Type.Literal('Europe/Ulyanovsk'),
                  Type.Literal('Europe/Uzhgorod'),
                  Type.Literal('Europe/Vaduz'),
                  Type.Literal('Europe/Vatican'),
                  Type.Literal('Europe/Vienna'),
                  Type.Literal('Europe/Vilnius'),
                  Type.Literal('Europe/Volgograd'),
                  Type.Literal('Europe/Warsaw'),
                  Type.Literal('Europe/Zagreb'),
                  Type.Literal('Europe/Zaporozhye'),
                  Type.Literal('Europe/Zurich'),
                  Type.Literal('GB'),
                  Type.Literal('GB-Eire'),
                  Type.Literal('GMT'),
                  Type.Literal('GMT+0'),
                  Type.Literal('GMT-0'),
                  Type.Literal('GMT0'),
                  Type.Literal('Greenwich'),
                  Type.Literal('HST'),
                  Type.Literal('Hongkong'),
                  Type.Literal('Iceland'),
                  Type.Literal('Indian/Antananarivo'),
                  Type.Literal('Indian/Chagos'),
                  Type.Literal('Indian/Christmas'),
                  Type.Literal('Indian/Cocos'),
                  Type.Literal('Indian/Comoro'),
                  Type.Literal('Indian/Kerguelen'),
                  Type.Literal('Indian/Mahe'),
                  Type.Literal('Indian/Maldives'),
                  Type.Literal('Indian/Mauritius'),
                  Type.Literal('Indian/Mayotte'),
                  Type.Literal('Indian/Reunion'),
                  Type.Literal('Iran'),
                  Type.Literal('Israel'),
                  Type.Literal('Jamaica'),
                  Type.Literal('Japan'),
                  Type.Literal('Kwajalein'),
                  Type.Literal('Libya'),
                  Type.Literal('MET'),
                  Type.Literal('MST'),
                  Type.Literal('MST7MDT'),
                  Type.Literal('Mexico/BajaNorte'),
                  Type.Literal('Mexico/BajaSur'),
                  Type.Literal('Mexico/General'),
                  Type.Literal('NZ'),
                  Type.Literal('NZ-CHAT'),
                  Type.Literal('Navajo'),
                  Type.Literal('PRC'),
                  Type.Literal('PST8PDT'),
                  Type.Literal('Pacific/Apia'),
                  Type.Literal('Pacific/Auckland'),
                  Type.Literal('Pacific/Bougainville'),
                  Type.Literal('Pacific/Chatham'),
                  Type.Literal('Pacific/Chuuk'),
                  Type.Literal('Pacific/Easter'),
                  Type.Literal('Pacific/Efate'),
                  Type.Literal('Pacific/Enderbury'),
                  Type.Literal('Pacific/Fakaofo'),
                  Type.Literal('Pacific/Fiji'),
                  Type.Literal('Pacific/Funafuti'),
                  Type.Literal('Pacific/Galapagos'),
                  Type.Literal('Pacific/Gambier'),
                  Type.Literal('Pacific/Guadalcanal'),
                  Type.Literal('Pacific/Guam'),
                  Type.Literal('Pacific/Honolulu'),
                  Type.Literal('Pacific/Johnston'),
                  Type.Literal('Pacific/Kanton'),
                  Type.Literal('Pacific/Kiritimati'),
                  Type.Literal('Pacific/Kosrae'),
                  Type.Literal('Pacific/Kwajalein'),
                  Type.Literal('Pacific/Majuro'),
                  Type.Literal('Pacific/Marquesas'),
                  Type.Literal('Pacific/Midway'),
                  Type.Literal('Pacific/Nauru'),
                  Type.Literal('Pacific/Niue'),
                  Type.Literal('Pacific/Norfolk'),
                  Type.Literal('Pacific/Noumea'),
                  Type.Literal('Pacific/Pago_Pago'),
                  Type.Literal('Pacific/Palau'),
                  Type.Literal('Pacific/Pitcairn'),
                  Type.Literal('Pacific/Pohnpei'),
                  Type.Literal('Pacific/Ponape'),
                  Type.Literal('Pacific/Port_Moresby'),
                  Type.Literal('Pacific/Rarotonga'),
                  Type.Literal('Pacific/Saipan'),
                  Type.Literal('Pacific/Samoa'),
                  Type.Literal('Pacific/Tahiti'),
                  Type.Literal('Pacific/Tarawa'),
                  Type.Literal('Pacific/Tongatapu'),
                  Type.Literal('Pacific/Truk'),
                  Type.Literal('Pacific/Wake'),
                  Type.Literal('Pacific/Wallis'),
                  Type.Literal('Pacific/Yap'),
                  Type.Literal('Poland'),
                  Type.Literal('Portugal'),
                  Type.Literal('ROC'),
                  Type.Literal('ROK'),
                  Type.Literal('Singapore'),
                  Type.Literal('Turkey'),
                  Type.Literal('UCT'),
                  Type.Literal('US/Alaska'),
                  Type.Literal('US/Aleutian'),
                  Type.Literal('US/Arizona'),
                  Type.Literal('US/Central'),
                  Type.Literal('US/East-Indiana'),
                  Type.Literal('US/Eastern'),
                  Type.Literal('US/Hawaii'),
                  Type.Literal('US/Indiana-Starke'),
                  Type.Literal('US/Michigan'),
                  Type.Literal('US/Mountain'),
                  Type.Literal('US/Pacific'),
                  Type.Literal('US/Samoa'),
                  Type.Literal('UTC'),
                  Type.Literal('Universal'),
                  Type.Literal('W-SU'),
                  Type.Literal('WET'),
                  Type.Literal('Zulu'),
                  Type.Literal('localtime'),
                  Type.Literal(''),
                ],
                {
                  description:
                    'tz database style timezone string\n\n* `Africa/Abidjan`\n* `Africa/Accra`\n* `Africa/Addis_Ababa`\n* `Africa/Algiers`\n* `Africa/Asmara`\n* `Africa/Asmera`\n* `Africa/Bamako`\n* `Africa/Bangui`\n* `Africa/Banjul`\n* `Africa/Bissau`\n* `Africa/Blantyre`\n* `Africa/Brazzaville`\n* `Africa/Bujumbura`\n* `Africa/Cairo`\n* `Africa/Casablanca`\n* `Africa/Ceuta`\n* `Africa/Conakry`\n* `Africa/Dakar`\n* `Africa/Dar_es_Salaam`\n* `Africa/Djibouti`\n* `Africa/Douala`\n* `Africa/El_Aaiun`\n* `Africa/Freetown`\n* `Africa/Gaborone`\n* `Africa/Harare`\n* `Africa/Johannesburg`\n* `Africa/Juba`\n* `Africa/Kampala`\n* `Africa/Khartoum`\n* `Africa/Kigali`\n* `Africa/Kinshasa`\n* `Africa/Lagos`\n* `Africa/Libreville`\n* `Africa/Lome`\n* `Africa/Luanda`\n* `Africa/Lubumbashi`\n* `Africa/Lusaka`\n* `Africa/Malabo`\n* `Africa/Maputo`\n* `Africa/Maseru`\n* `Africa/Mbabane`\n* `Africa/Mogadishu`\n* `Africa/Monrovia`\n* `Africa/Nairobi`\n* `Africa/Ndjamena`\n* `Africa/Niamey`\n* `Africa/Nouakchott`\n* `Africa/Ouagadougou`\n* `Africa/Porto-Novo`\n* `Africa/Sao_Tome`\n* `Africa/Timbuktu`\n* `Africa/Tripoli`\n* `Africa/Tunis`\n* `Africa/Windhoek`\n* `America/Adak`\n* `America/Anchorage`\n* `America/Anguilla`\n* `America/Antigua`\n* `America/Araguaina`\n* `America/Argentina/Buenos_Aires`\n* `America/Argentina/Catamarca`\n* `America/Argentina/ComodRivadavia`\n* `America/Argentina/Cordoba`\n* `America/Argentina/Jujuy`\n* `America/Argentina/La_Rioja`\n* `America/Argentina/Mendoza`\n* `America/Argentina/Rio_Gallegos`\n* `America/Argentina/Salta`\n* `America/Argentina/San_Juan`\n* `America/Argentina/San_Luis`\n* `America/Argentina/Tucuman`\n* `America/Argentina/Ushuaia`\n* `America/Aruba`\n* `America/Asuncion`\n* `America/Atikokan`\n* `America/Atka`\n* `America/Bahia`\n* `America/Bahia_Banderas`\n* `America/Barbados`\n* `America/Belem`\n* `America/Belize`\n* `America/Blanc-Sablon`\n* `America/Boa_Vista`\n* `America/Bogota`\n* `America/Boise`\n* `America/Buenos_Aires`\n* `America/Cambridge_Bay`\n* `America/Campo_Grande`\n* `America/Cancun`\n* `America/Caracas`\n* `America/Catamarca`\n* `America/Cayenne`\n* `America/Cayman`\n* `America/Chicago`\n* `America/Chihuahua`\n* `America/Ciudad_Juarez`\n* `America/Coral_Harbour`\n* `America/Cordoba`\n* `America/Costa_Rica`\n* `America/Coyhaique`\n* `America/Creston`\n* `America/Cuiaba`\n* `America/Curacao`\n* `America/Danmarkshavn`\n* `America/Dawson`\n* `America/Dawson_Creek`\n* `America/Denver`\n* `America/Detroit`\n* `America/Dominica`\n* `America/Edmonton`\n* `America/Eirunepe`\n* `America/El_Salvador`\n* `America/Ensenada`\n* `America/Fort_Nelson`\n* `America/Fort_Wayne`\n* `America/Fortaleza`\n* `America/Glace_Bay`\n* `America/Godthab`\n* `America/Goose_Bay`\n* `America/Grand_Turk`\n* `America/Grenada`\n* `America/Guadeloupe`\n* `America/Guatemala`\n* `America/Guayaquil`\n* `America/Guyana`\n* `America/Halifax`\n* `America/Havana`\n* `America/Hermosillo`\n* `America/Indiana/Indianapolis`\n* `America/Indiana/Knox`\n* `America/Indiana/Marengo`\n* `America/Indiana/Petersburg`\n* `America/Indiana/Tell_City`\n* `America/Indiana/Vevay`\n* `America/Indiana/Vincennes`\n* `America/Indiana/Winamac`\n* `America/Indianapolis`\n* `America/Inuvik`\n* `America/Iqaluit`\n* `America/Jamaica`\n* `America/Jujuy`\n* `America/Juneau`\n* `America/Kentucky/Louisville`\n* `America/Kentucky/Monticello`\n* `America/Knox_IN`\n* `America/Kralendijk`\n* `America/La_Paz`\n* `America/Lima`\n* `America/Los_Angeles`\n* `America/Louisville`\n* `America/Lower_Princes`\n* `America/Maceio`\n* `America/Managua`\n* `America/Manaus`\n* `America/Marigot`\n* `America/Martinique`\n* `America/Matamoros`\n* `America/Mazatlan`\n* `America/Mendoza`\n* `America/Menominee`\n* `America/Merida`\n* `America/Metlakatla`\n* `America/Mexico_City`\n* `America/Miquelon`\n* `America/Moncton`\n* `America/Monterrey`\n* `America/Montevideo`\n* `America/Montreal`\n* `America/Montserrat`\n* `America/Nassau`\n* `America/New_York`\n* `America/Nipigon`\n* `America/Nome`\n* `America/Noronha`\n* `America/North_Dakota/Beulah`\n* `America/North_Dakota/Center`\n* `America/North_Dakota/New_Salem`\n* `America/Nuuk`\n* `America/Ojinaga`\n* `America/Panama`\n* `America/Pangnirtung`\n* `America/Paramaribo`\n* `America/Phoenix`\n* `America/Port-au-Prince`\n* `America/Port_of_Spain`\n* `America/Porto_Acre`\n* `America/Porto_Velho`\n* `America/Puerto_Rico`\n* `America/Punta_Arenas`\n* `America/Rainy_River`\n* `America/Rankin_Inlet`\n* `America/Recife`\n* `America/Regina`\n* `America/Resolute`\n* `America/Rio_Branco`\n* `America/Rosario`\n* `America/Santa_Isabel`\n* `America/Santarem`\n* `America/Santiago`\n* `America/Santo_Domingo`\n* `America/Sao_Paulo`\n* `America/Scoresbysund`\n* `America/Shiprock`\n* `America/Sitka`\n* `America/St_Barthelemy`\n* `America/St_Johns`\n* `America/St_Kitts`\n* `America/St_Lucia`\n* `America/St_Thomas`\n* `America/St_Vincent`\n* `America/Swift_Current`\n* `America/Tegucigalpa`\n* `America/Thule`\n* `America/Thunder_Bay`\n* `America/Tijuana`\n* `America/Toronto`\n* `America/Tortola`\n* `America/Vancouver`\n* `America/Virgin`\n* `America/Whitehorse`\n* `America/Winnipeg`\n* `America/Yakutat`\n* `America/Yellowknife`\n* `Antarctica/Casey`\n* `Antarctica/Davis`\n* `Antarctica/DumontDUrville`\n* `Antarctica/Macquarie`\n* `Antarctica/Mawson`\n* `Antarctica/McMurdo`\n* `Antarctica/Palmer`\n* `Antarctica/Rothera`\n* `Antarctica/South_Pole`\n* `Antarctica/Syowa`\n* `Antarctica/Troll`\n* `Antarctica/Vostok`\n* `Arctic/Longyearbyen`\n* `Asia/Aden`\n* `Asia/Almaty`\n* `Asia/Amman`\n* `Asia/Anadyr`\n* `Asia/Aqtau`\n* `Asia/Aqtobe`\n* `Asia/Ashgabat`\n* `Asia/Ashkhabad`\n* `Asia/Atyrau`\n* `Asia/Baghdad`\n* `Asia/Bahrain`\n* `Asia/Baku`\n* `Asia/Bangkok`\n* `Asia/Barnaul`\n* `Asia/Beirut`\n* `Asia/Bishkek`\n* `Asia/Brunei`\n* `Asia/Calcutta`\n* `Asia/Chita`\n* `Asia/Choibalsan`\n* `Asia/Chongqing`\n* `Asia/Chungking`\n* `Asia/Colombo`\n* `Asia/Dacca`\n* `Asia/Damascus`\n* `Asia/Dhaka`\n* `Asia/Dili`\n* `Asia/Dubai`\n* `Asia/Dushanbe`\n* `Asia/Famagusta`\n* `Asia/Gaza`\n* `Asia/Harbin`\n* `Asia/Hebron`\n* `Asia/Ho_Chi_Minh`\n* `Asia/Hong_Kong`\n* `Asia/Hovd`\n* `Asia/Irkutsk`\n* `Asia/Istanbul`\n* `Asia/Jakarta`\n* `Asia/Jayapura`\n* `Asia/Jerusalem`\n* `Asia/Kabul`\n* `Asia/Kamchatka`\n* `Asia/Karachi`\n* `Asia/Kashgar`\n* `Asia/Kathmandu`\n* `Asia/Katmandu`\n* `Asia/Khandyga`\n* `Asia/Kolkata`\n* `Asia/Krasnoyarsk`\n* `Asia/Kuala_Lumpur`\n* `Asia/Kuching`\n* `Asia/Kuwait`\n* `Asia/Macao`\n* `Asia/Macau`\n* `Asia/Magadan`\n* `Asia/Makassar`\n* `Asia/Manila`\n* `Asia/Muscat`\n* `Asia/Nicosia`\n* `Asia/Novokuznetsk`\n* `Asia/Novosibirsk`\n* `Asia/Omsk`\n* `Asia/Oral`\n* `Asia/Phnom_Penh`\n* `Asia/Pontianak`\n* `Asia/Pyongyang`\n* `Asia/Qatar`\n* `Asia/Qostanay`\n* `Asia/Qyzylorda`\n* `Asia/Rangoon`\n* `Asia/Riyadh`\n* `Asia/Saigon`\n* `Asia/Sakhalin`\n* `Asia/Samarkand`\n* `Asia/Seoul`\n* `Asia/Shanghai`\n* `Asia/Singapore`\n* `Asia/Srednekolymsk`\n* `Asia/Taipei`\n* `Asia/Tashkent`\n* `Asia/Tbilisi`\n* `Asia/Tehran`\n* `Asia/Tel_Aviv`\n* `Asia/Thimbu`\n* `Asia/Thimphu`\n* `Asia/Tokyo`\n* `Asia/Tomsk`\n* `Asia/Ujung_Pandang`\n* `Asia/Ulaanbaatar`\n* `Asia/Ulan_Bator`\n* `Asia/Urumqi`\n* `Asia/Ust-Nera`\n* `Asia/Vientiane`\n* `Asia/Vladivostok`\n* `Asia/Yakutsk`\n* `Asia/Yangon`\n* `Asia/Yekaterinburg`\n* `Asia/Yerevan`\n* `Atlantic/Azores`\n* `Atlantic/Bermuda`\n* `Atlantic/Canary`\n* `Atlantic/Cape_Verde`\n* `Atlantic/Faeroe`\n* `Atlantic/Faroe`\n* `Atlantic/Jan_Mayen`\n* `Atlantic/Madeira`\n* `Atlantic/Reykjavik`\n* `Atlantic/South_Georgia`\n* `Atlantic/St_Helena`\n* `Atlantic/Stanley`\n* `Australia/ACT`\n* `Australia/Adelaide`\n* `Australia/Brisbane`\n* `Australia/Broken_Hill`\n* `Australia/Canberra`\n* `Australia/Currie`\n* `Australia/Darwin`\n* `Australia/Eucla`\n* `Australia/Hobart`\n* `Australia/LHI`\n* `Australia/Lindeman`\n* `Australia/Lord_Howe`\n* `Australia/Melbourne`\n* `Australia/NSW`\n* `Australia/North`\n* `Australia/Perth`\n* `Australia/Queensland`\n* `Australia/South`\n* `Australia/Sydney`\n* `Australia/Tasmania`\n* `Australia/Victoria`\n* `Australia/West`\n* `Australia/Yancowinna`\n* `Brazil/Acre`\n* `Brazil/DeNoronha`\n* `Brazil/East`\n* `Brazil/West`\n* `CET`\n* `CST6CDT`\n* `Canada/Atlantic`\n* `Canada/Central`\n* `Canada/Eastern`\n* `Canada/Mountain`\n* `Canada/Newfoundland`\n* `Canada/Pacific`\n* `Canada/Saskatchewan`\n* `Canada/Yukon`\n* `Chile/Continental`\n* `Chile/EasterIsland`\n* `Cuba`\n* `EET`\n* `EST`\n* `EST5EDT`\n* `Egypt`\n* `Eire`\n* `Etc/GMT`\n* `Etc/GMT+0`\n* `Etc/GMT+1`\n* `Etc/GMT+10`\n* `Etc/GMT+11`\n* `Etc/GMT+12`\n* `Etc/GMT+2`\n* `Etc/GMT+3`\n* `Etc/GMT+4`\n* `Etc/GMT+5`\n* `Etc/GMT+6`\n* `Etc/GMT+7`\n* `Etc/GMT+8`\n* `Etc/GMT+9`\n* `Etc/GMT-0`\n* `Etc/GMT-1`\n* `Etc/GMT-10`\n* `Etc/GMT-11`\n* `Etc/GMT-12`\n* `Etc/GMT-13`\n* `Etc/GMT-14`\n* `Etc/GMT-2`\n* `Etc/GMT-3`\n* `Etc/GMT-4`\n* `Etc/GMT-5`\n* `Etc/GMT-6`\n* `Etc/GMT-7`\n* `Etc/GMT-8`\n* `Etc/GMT-9`\n* `Etc/GMT0`\n* `Etc/Greenwich`\n* `Etc/UCT`\n* `Etc/UTC`\n* `Etc/Universal`\n* `Etc/Zulu`\n* `Europe/Amsterdam`\n* `Europe/Andorra`\n* `Europe/Astrakhan`\n* `Europe/Athens`\n* `Europe/Belfast`\n* `Europe/Belgrade`\n* `Europe/Berlin`\n* `Europe/Bratislava`\n* `Europe/Brussels`\n* `Europe/Bucharest`\n* `Europe/Budapest`\n* `Europe/Busingen`\n* `Europe/Chisinau`\n* `Europe/Copenhagen`\n* `Europe/Dublin`\n* `Europe/Gibraltar`\n* `Europe/Guernsey`\n* `Europe/Helsinki`\n* `Europe/Isle_of_Man`\n* `Europe/Istanbul`\n* `Europe/Jersey`\n* `Europe/Kaliningrad`\n* `Europe/Kiev`\n* `Europe/Kirov`\n* `Europe/Kyiv`\n* `Europe/Lisbon`\n* `Europe/Ljubljana`\n* `Europe/London`\n* `Europe/Luxembourg`\n* `Europe/Madrid`\n* `Europe/Malta`\n* `Europe/Mariehamn`\n* `Europe/Minsk`\n* `Europe/Monaco`\n* `Europe/Moscow`\n* `Europe/Nicosia`\n* `Europe/Oslo`\n* `Europe/Paris`\n* `Europe/Podgorica`\n* `Europe/Prague`\n* `Europe/Riga`\n* `Europe/Rome`\n* `Europe/Samara`\n* `Europe/San_Marino`\n* `Europe/Sarajevo`\n* `Europe/Saratov`\n* `Europe/Simferopol`\n* `Europe/Skopje`\n* `Europe/Sofia`\n* `Europe/Stockholm`\n* `Europe/Tallinn`\n* `Europe/Tirane`\n* `Europe/Tiraspol`\n* `Europe/Ulyanovsk`\n* `Europe/Uzhgorod`\n* `Europe/Vaduz`\n* `Europe/Vatican`\n* `Europe/Vienna`\n* `Europe/Vilnius`\n* `Europe/Volgograd`\n* `Europe/Warsaw`\n* `Europe/Zagreb`\n* `Europe/Zaporozhye`\n* `Europe/Zurich`\n* `GB`\n* `GB-Eire`\n* `GMT`\n* `GMT+0`\n* `GMT-0`\n* `GMT0`\n* `Greenwich`\n* `HST`\n* `Hongkong`\n* `Iceland`\n* `Indian/Antananarivo`\n* `Indian/Chagos`\n* `Indian/Christmas`\n* `Indian/Cocos`\n* `Indian/Comoro`\n* `Indian/Kerguelen`\n* `Indian/Mahe`\n* `Indian/Maldives`\n* `Indian/Mauritius`\n* `Indian/Mayotte`\n* `Indian/Reunion`\n* `Iran`\n* `Israel`\n* `Jamaica`\n* `Japan`\n* `Kwajalein`\n* `Libya`\n* `MET`\n* `MST`\n* `MST7MDT`\n* `Mexico/BajaNorte`\n* `Mexico/BajaSur`\n* `Mexico/General`\n* `NZ`\n* `NZ-CHAT`\n* `Navajo`\n* `PRC`\n* `PST8PDT`\n* `Pacific/Apia`\n* `Pacific/Auckland`\n* `Pacific/Bougainville`\n* `Pacific/Chatham`\n* `Pacific/Chuuk`\n* `Pacific/Easter`\n* `Pacific/Efate`\n* `Pacific/Enderbury`\n* `Pacific/Fakaofo`\n* `Pacific/Fiji`\n* `Pacific/Funafuti`\n* `Pacific/Galapagos`\n* `Pacific/Gambier`\n* `Pacific/Guadalcanal`\n* `Pacific/Guam`\n* `Pacific/Honolulu`\n* `Pacific/Johnston`\n* `Pacific/Kanton`\n* `Pacific/Kiritimati`\n* `Pacific/Kosrae`\n* `Pacific/Kwajalein`\n* `Pacific/Majuro`\n* `Pacific/Marquesas`\n* `Pacific/Midway`\n* `Pacific/Nauru`\n* `Pacific/Niue`\n* `Pacific/Norfolk`\n* `Pacific/Noumea`\n* `Pacific/Pago_Pago`\n* `Pacific/Palau`\n* `Pacific/Pitcairn`\n* `Pacific/Pohnpei`\n* `Pacific/Ponape`\n* `Pacific/Port_Moresby`\n* `Pacific/Rarotonga`\n* `Pacific/Saipan`\n* `Pacific/Samoa`\n* `Pacific/Tahiti`\n* `Pacific/Tarawa`\n* `Pacific/Tongatapu`\n* `Pacific/Truk`\n* `Pacific/Wake`\n* `Pacific/Wallis`\n* `Pacific/Yap`\n* `Poland`\n* `Portugal`\n* `ROC`\n* `ROK`\n* `Singapore`\n* `Turkey`\n* `UCT`\n* `US/Alaska`\n* `US/Aleutian`\n* `US/Arizona`\n* `US/Central`\n* `US/East-Indiana`\n* `US/Eastern`\n* `US/Hawaii`\n* `US/Indiana-Starke`\n* `US/Michigan`\n* `US/Mountain`\n* `US/Pacific`\n* `US/Samoa`\n* `UTC`\n* `Universal`\n* `W-SU`\n* `WET`\n* `Zulu`\n* `localtime`',
                },
              ),
            ),
            failure_issue_threshold: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  maximum: 720,
                  description:
                    'How many consecutive missed or failed check-ins in a row before creating a new issue.',
                }),
                Type.Null(),
              ]),
            ),
            recovery_threshold: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  maximum: 720,
                  description: 'How many successful check-ins in a row before resolving an issue.',
                }),
                Type.Null(),
              ]),
            ),
          }),
          slug: Type.Optional(
            Type.String({
              pattern: '^(?![0-9]+$)[a-z0-9_\\-]+$',
              maxLength: 50,
              description:
                'Uniquely identifies your monitor within your organization. Changing this slug will require updates to any instrumented check-in calls.',
            }),
          ),
          status: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('disabled')], {
              description:
                'Status of the monitor. Disabled monitors will not accept events and will not count towards the monitor quota.\n\n* `active`\n* `disabled`',
              default: 'active',
            }),
          ),
          owner: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The ID of the team or user that owns the monitor. (eg. user:51 or team:6)',
              }),
              Type.Null(),
            ]),
          ),
          is_muted: Type.Optional(
            Type.Boolean({ description: 'Disable creation of monitor incidents' }),
          ),
        },
        {
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), monitor_id_or_slug: Type.String() }),
    ),
    tbValidator('query', Type.Object({ environment: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), monitor_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          project: Type.String({
            description: 'The project ID or slug to associate the monitor to.',
          }),
          name: Type.String({
            maxLength: 128,
            description:
              'Name of the monitor. Used for notifications. If not set the slug will be derived from your monitor name.',
          }),
          config: Type.Object({
            schedule_type: Type.Optional(
              Type.Union([Type.Literal('crontab'), Type.Literal('interval')], {
                description:
                  'Currently supports "crontab" or "interval"\n\n* `crontab`\n* `interval`',
              }),
            ),
            schedule: Type.Any({
              description:
                "Varies depending on the schedule_type. Is either a crontab string, or a 2 element tuple for intervals (e.g. [1, 'day'])",
            }),
            checkin_margin: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  maximum: 40320,
                  description:
                    'How long (in minutes) after the expected checkin time will we wait until we consider the checkin to have been missed.',
                }),
                Type.Null(),
              ]),
            ),
            max_runtime: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  maximum: 10080,
                  description:
                    'How long (in minutes) is the checkin allowed to run for in CheckInStatus.IN_PROGRESS before it is considered failed. Maximum 10080 (7 days).',
                }),
                Type.Null(),
              ]),
            ),
            timezone: Type.Optional(
              Type.Union(
                [
                  Type.Literal('Africa/Abidjan'),
                  Type.Literal('Africa/Accra'),
                  Type.Literal('Africa/Addis_Ababa'),
                  Type.Literal('Africa/Algiers'),
                  Type.Literal('Africa/Asmara'),
                  Type.Literal('Africa/Asmera'),
                  Type.Literal('Africa/Bamako'),
                  Type.Literal('Africa/Bangui'),
                  Type.Literal('Africa/Banjul'),
                  Type.Literal('Africa/Bissau'),
                  Type.Literal('Africa/Blantyre'),
                  Type.Literal('Africa/Brazzaville'),
                  Type.Literal('Africa/Bujumbura'),
                  Type.Literal('Africa/Cairo'),
                  Type.Literal('Africa/Casablanca'),
                  Type.Literal('Africa/Ceuta'),
                  Type.Literal('Africa/Conakry'),
                  Type.Literal('Africa/Dakar'),
                  Type.Literal('Africa/Dar_es_Salaam'),
                  Type.Literal('Africa/Djibouti'),
                  Type.Literal('Africa/Douala'),
                  Type.Literal('Africa/El_Aaiun'),
                  Type.Literal('Africa/Freetown'),
                  Type.Literal('Africa/Gaborone'),
                  Type.Literal('Africa/Harare'),
                  Type.Literal('Africa/Johannesburg'),
                  Type.Literal('Africa/Juba'),
                  Type.Literal('Africa/Kampala'),
                  Type.Literal('Africa/Khartoum'),
                  Type.Literal('Africa/Kigali'),
                  Type.Literal('Africa/Kinshasa'),
                  Type.Literal('Africa/Lagos'),
                  Type.Literal('Africa/Libreville'),
                  Type.Literal('Africa/Lome'),
                  Type.Literal('Africa/Luanda'),
                  Type.Literal('Africa/Lubumbashi'),
                  Type.Literal('Africa/Lusaka'),
                  Type.Literal('Africa/Malabo'),
                  Type.Literal('Africa/Maputo'),
                  Type.Literal('Africa/Maseru'),
                  Type.Literal('Africa/Mbabane'),
                  Type.Literal('Africa/Mogadishu'),
                  Type.Literal('Africa/Monrovia'),
                  Type.Literal('Africa/Nairobi'),
                  Type.Literal('Africa/Ndjamena'),
                  Type.Literal('Africa/Niamey'),
                  Type.Literal('Africa/Nouakchott'),
                  Type.Literal('Africa/Ouagadougou'),
                  Type.Literal('Africa/Porto-Novo'),
                  Type.Literal('Africa/Sao_Tome'),
                  Type.Literal('Africa/Timbuktu'),
                  Type.Literal('Africa/Tripoli'),
                  Type.Literal('Africa/Tunis'),
                  Type.Literal('Africa/Windhoek'),
                  Type.Literal('America/Adak'),
                  Type.Literal('America/Anchorage'),
                  Type.Literal('America/Anguilla'),
                  Type.Literal('America/Antigua'),
                  Type.Literal('America/Araguaina'),
                  Type.Literal('America/Argentina/Buenos_Aires'),
                  Type.Literal('America/Argentina/Catamarca'),
                  Type.Literal('America/Argentina/ComodRivadavia'),
                  Type.Literal('America/Argentina/Cordoba'),
                  Type.Literal('America/Argentina/Jujuy'),
                  Type.Literal('America/Argentina/La_Rioja'),
                  Type.Literal('America/Argentina/Mendoza'),
                  Type.Literal('America/Argentina/Rio_Gallegos'),
                  Type.Literal('America/Argentina/Salta'),
                  Type.Literal('America/Argentina/San_Juan'),
                  Type.Literal('America/Argentina/San_Luis'),
                  Type.Literal('America/Argentina/Tucuman'),
                  Type.Literal('America/Argentina/Ushuaia'),
                  Type.Literal('America/Aruba'),
                  Type.Literal('America/Asuncion'),
                  Type.Literal('America/Atikokan'),
                  Type.Literal('America/Atka'),
                  Type.Literal('America/Bahia'),
                  Type.Literal('America/Bahia_Banderas'),
                  Type.Literal('America/Barbados'),
                  Type.Literal('America/Belem'),
                  Type.Literal('America/Belize'),
                  Type.Literal('America/Blanc-Sablon'),
                  Type.Literal('America/Boa_Vista'),
                  Type.Literal('America/Bogota'),
                  Type.Literal('America/Boise'),
                  Type.Literal('America/Buenos_Aires'),
                  Type.Literal('America/Cambridge_Bay'),
                  Type.Literal('America/Campo_Grande'),
                  Type.Literal('America/Cancun'),
                  Type.Literal('America/Caracas'),
                  Type.Literal('America/Catamarca'),
                  Type.Literal('America/Cayenne'),
                  Type.Literal('America/Cayman'),
                  Type.Literal('America/Chicago'),
                  Type.Literal('America/Chihuahua'),
                  Type.Literal('America/Ciudad_Juarez'),
                  Type.Literal('America/Coral_Harbour'),
                  Type.Literal('America/Cordoba'),
                  Type.Literal('America/Costa_Rica'),
                  Type.Literal('America/Coyhaique'),
                  Type.Literal('America/Creston'),
                  Type.Literal('America/Cuiaba'),
                  Type.Literal('America/Curacao'),
                  Type.Literal('America/Danmarkshavn'),
                  Type.Literal('America/Dawson'),
                  Type.Literal('America/Dawson_Creek'),
                  Type.Literal('America/Denver'),
                  Type.Literal('America/Detroit'),
                  Type.Literal('America/Dominica'),
                  Type.Literal('America/Edmonton'),
                  Type.Literal('America/Eirunepe'),
                  Type.Literal('America/El_Salvador'),
                  Type.Literal('America/Ensenada'),
                  Type.Literal('America/Fort_Nelson'),
                  Type.Literal('America/Fort_Wayne'),
                  Type.Literal('America/Fortaleza'),
                  Type.Literal('America/Glace_Bay'),
                  Type.Literal('America/Godthab'),
                  Type.Literal('America/Goose_Bay'),
                  Type.Literal('America/Grand_Turk'),
                  Type.Literal('America/Grenada'),
                  Type.Literal('America/Guadeloupe'),
                  Type.Literal('America/Guatemala'),
                  Type.Literal('America/Guayaquil'),
                  Type.Literal('America/Guyana'),
                  Type.Literal('America/Halifax'),
                  Type.Literal('America/Havana'),
                  Type.Literal('America/Hermosillo'),
                  Type.Literal('America/Indiana/Indianapolis'),
                  Type.Literal('America/Indiana/Knox'),
                  Type.Literal('America/Indiana/Marengo'),
                  Type.Literal('America/Indiana/Petersburg'),
                  Type.Literal('America/Indiana/Tell_City'),
                  Type.Literal('America/Indiana/Vevay'),
                  Type.Literal('America/Indiana/Vincennes'),
                  Type.Literal('America/Indiana/Winamac'),
                  Type.Literal('America/Indianapolis'),
                  Type.Literal('America/Inuvik'),
                  Type.Literal('America/Iqaluit'),
                  Type.Literal('America/Jamaica'),
                  Type.Literal('America/Jujuy'),
                  Type.Literal('America/Juneau'),
                  Type.Literal('America/Kentucky/Louisville'),
                  Type.Literal('America/Kentucky/Monticello'),
                  Type.Literal('America/Knox_IN'),
                  Type.Literal('America/Kralendijk'),
                  Type.Literal('America/La_Paz'),
                  Type.Literal('America/Lima'),
                  Type.Literal('America/Los_Angeles'),
                  Type.Literal('America/Louisville'),
                  Type.Literal('America/Lower_Princes'),
                  Type.Literal('America/Maceio'),
                  Type.Literal('America/Managua'),
                  Type.Literal('America/Manaus'),
                  Type.Literal('America/Marigot'),
                  Type.Literal('America/Martinique'),
                  Type.Literal('America/Matamoros'),
                  Type.Literal('America/Mazatlan'),
                  Type.Literal('America/Mendoza'),
                  Type.Literal('America/Menominee'),
                  Type.Literal('America/Merida'),
                  Type.Literal('America/Metlakatla'),
                  Type.Literal('America/Mexico_City'),
                  Type.Literal('America/Miquelon'),
                  Type.Literal('America/Moncton'),
                  Type.Literal('America/Monterrey'),
                  Type.Literal('America/Montevideo'),
                  Type.Literal('America/Montreal'),
                  Type.Literal('America/Montserrat'),
                  Type.Literal('America/Nassau'),
                  Type.Literal('America/New_York'),
                  Type.Literal('America/Nipigon'),
                  Type.Literal('America/Nome'),
                  Type.Literal('America/Noronha'),
                  Type.Literal('America/North_Dakota/Beulah'),
                  Type.Literal('America/North_Dakota/Center'),
                  Type.Literal('America/North_Dakota/New_Salem'),
                  Type.Literal('America/Nuuk'),
                  Type.Literal('America/Ojinaga'),
                  Type.Literal('America/Panama'),
                  Type.Literal('America/Pangnirtung'),
                  Type.Literal('America/Paramaribo'),
                  Type.Literal('America/Phoenix'),
                  Type.Literal('America/Port-au-Prince'),
                  Type.Literal('America/Port_of_Spain'),
                  Type.Literal('America/Porto_Acre'),
                  Type.Literal('America/Porto_Velho'),
                  Type.Literal('America/Puerto_Rico'),
                  Type.Literal('America/Punta_Arenas'),
                  Type.Literal('America/Rainy_River'),
                  Type.Literal('America/Rankin_Inlet'),
                  Type.Literal('America/Recife'),
                  Type.Literal('America/Regina'),
                  Type.Literal('America/Resolute'),
                  Type.Literal('America/Rio_Branco'),
                  Type.Literal('America/Rosario'),
                  Type.Literal('America/Santa_Isabel'),
                  Type.Literal('America/Santarem'),
                  Type.Literal('America/Santiago'),
                  Type.Literal('America/Santo_Domingo'),
                  Type.Literal('America/Sao_Paulo'),
                  Type.Literal('America/Scoresbysund'),
                  Type.Literal('America/Shiprock'),
                  Type.Literal('America/Sitka'),
                  Type.Literal('America/St_Barthelemy'),
                  Type.Literal('America/St_Johns'),
                  Type.Literal('America/St_Kitts'),
                  Type.Literal('America/St_Lucia'),
                  Type.Literal('America/St_Thomas'),
                  Type.Literal('America/St_Vincent'),
                  Type.Literal('America/Swift_Current'),
                  Type.Literal('America/Tegucigalpa'),
                  Type.Literal('America/Thule'),
                  Type.Literal('America/Thunder_Bay'),
                  Type.Literal('America/Tijuana'),
                  Type.Literal('America/Toronto'),
                  Type.Literal('America/Tortola'),
                  Type.Literal('America/Vancouver'),
                  Type.Literal('America/Virgin'),
                  Type.Literal('America/Whitehorse'),
                  Type.Literal('America/Winnipeg'),
                  Type.Literal('America/Yakutat'),
                  Type.Literal('America/Yellowknife'),
                  Type.Literal('Antarctica/Casey'),
                  Type.Literal('Antarctica/Davis'),
                  Type.Literal('Antarctica/DumontDUrville'),
                  Type.Literal('Antarctica/Macquarie'),
                  Type.Literal('Antarctica/Mawson'),
                  Type.Literal('Antarctica/McMurdo'),
                  Type.Literal('Antarctica/Palmer'),
                  Type.Literal('Antarctica/Rothera'),
                  Type.Literal('Antarctica/South_Pole'),
                  Type.Literal('Antarctica/Syowa'),
                  Type.Literal('Antarctica/Troll'),
                  Type.Literal('Antarctica/Vostok'),
                  Type.Literal('Arctic/Longyearbyen'),
                  Type.Literal('Asia/Aden'),
                  Type.Literal('Asia/Almaty'),
                  Type.Literal('Asia/Amman'),
                  Type.Literal('Asia/Anadyr'),
                  Type.Literal('Asia/Aqtau'),
                  Type.Literal('Asia/Aqtobe'),
                  Type.Literal('Asia/Ashgabat'),
                  Type.Literal('Asia/Ashkhabad'),
                  Type.Literal('Asia/Atyrau'),
                  Type.Literal('Asia/Baghdad'),
                  Type.Literal('Asia/Bahrain'),
                  Type.Literal('Asia/Baku'),
                  Type.Literal('Asia/Bangkok'),
                  Type.Literal('Asia/Barnaul'),
                  Type.Literal('Asia/Beirut'),
                  Type.Literal('Asia/Bishkek'),
                  Type.Literal('Asia/Brunei'),
                  Type.Literal('Asia/Calcutta'),
                  Type.Literal('Asia/Chita'),
                  Type.Literal('Asia/Choibalsan'),
                  Type.Literal('Asia/Chongqing'),
                  Type.Literal('Asia/Chungking'),
                  Type.Literal('Asia/Colombo'),
                  Type.Literal('Asia/Dacca'),
                  Type.Literal('Asia/Damascus'),
                  Type.Literal('Asia/Dhaka'),
                  Type.Literal('Asia/Dili'),
                  Type.Literal('Asia/Dubai'),
                  Type.Literal('Asia/Dushanbe'),
                  Type.Literal('Asia/Famagusta'),
                  Type.Literal('Asia/Gaza'),
                  Type.Literal('Asia/Harbin'),
                  Type.Literal('Asia/Hebron'),
                  Type.Literal('Asia/Ho_Chi_Minh'),
                  Type.Literal('Asia/Hong_Kong'),
                  Type.Literal('Asia/Hovd'),
                  Type.Literal('Asia/Irkutsk'),
                  Type.Literal('Asia/Istanbul'),
                  Type.Literal('Asia/Jakarta'),
                  Type.Literal('Asia/Jayapura'),
                  Type.Literal('Asia/Jerusalem'),
                  Type.Literal('Asia/Kabul'),
                  Type.Literal('Asia/Kamchatka'),
                  Type.Literal('Asia/Karachi'),
                  Type.Literal('Asia/Kashgar'),
                  Type.Literal('Asia/Kathmandu'),
                  Type.Literal('Asia/Katmandu'),
                  Type.Literal('Asia/Khandyga'),
                  Type.Literal('Asia/Kolkata'),
                  Type.Literal('Asia/Krasnoyarsk'),
                  Type.Literal('Asia/Kuala_Lumpur'),
                  Type.Literal('Asia/Kuching'),
                  Type.Literal('Asia/Kuwait'),
                  Type.Literal('Asia/Macao'),
                  Type.Literal('Asia/Macau'),
                  Type.Literal('Asia/Magadan'),
                  Type.Literal('Asia/Makassar'),
                  Type.Literal('Asia/Manila'),
                  Type.Literal('Asia/Muscat'),
                  Type.Literal('Asia/Nicosia'),
                  Type.Literal('Asia/Novokuznetsk'),
                  Type.Literal('Asia/Novosibirsk'),
                  Type.Literal('Asia/Omsk'),
                  Type.Literal('Asia/Oral'),
                  Type.Literal('Asia/Phnom_Penh'),
                  Type.Literal('Asia/Pontianak'),
                  Type.Literal('Asia/Pyongyang'),
                  Type.Literal('Asia/Qatar'),
                  Type.Literal('Asia/Qostanay'),
                  Type.Literal('Asia/Qyzylorda'),
                  Type.Literal('Asia/Rangoon'),
                  Type.Literal('Asia/Riyadh'),
                  Type.Literal('Asia/Saigon'),
                  Type.Literal('Asia/Sakhalin'),
                  Type.Literal('Asia/Samarkand'),
                  Type.Literal('Asia/Seoul'),
                  Type.Literal('Asia/Shanghai'),
                  Type.Literal('Asia/Singapore'),
                  Type.Literal('Asia/Srednekolymsk'),
                  Type.Literal('Asia/Taipei'),
                  Type.Literal('Asia/Tashkent'),
                  Type.Literal('Asia/Tbilisi'),
                  Type.Literal('Asia/Tehran'),
                  Type.Literal('Asia/Tel_Aviv'),
                  Type.Literal('Asia/Thimbu'),
                  Type.Literal('Asia/Thimphu'),
                  Type.Literal('Asia/Tokyo'),
                  Type.Literal('Asia/Tomsk'),
                  Type.Literal('Asia/Ujung_Pandang'),
                  Type.Literal('Asia/Ulaanbaatar'),
                  Type.Literal('Asia/Ulan_Bator'),
                  Type.Literal('Asia/Urumqi'),
                  Type.Literal('Asia/Ust-Nera'),
                  Type.Literal('Asia/Vientiane'),
                  Type.Literal('Asia/Vladivostok'),
                  Type.Literal('Asia/Yakutsk'),
                  Type.Literal('Asia/Yangon'),
                  Type.Literal('Asia/Yekaterinburg'),
                  Type.Literal('Asia/Yerevan'),
                  Type.Literal('Atlantic/Azores'),
                  Type.Literal('Atlantic/Bermuda'),
                  Type.Literal('Atlantic/Canary'),
                  Type.Literal('Atlantic/Cape_Verde'),
                  Type.Literal('Atlantic/Faeroe'),
                  Type.Literal('Atlantic/Faroe'),
                  Type.Literal('Atlantic/Jan_Mayen'),
                  Type.Literal('Atlantic/Madeira'),
                  Type.Literal('Atlantic/Reykjavik'),
                  Type.Literal('Atlantic/South_Georgia'),
                  Type.Literal('Atlantic/St_Helena'),
                  Type.Literal('Atlantic/Stanley'),
                  Type.Literal('Australia/ACT'),
                  Type.Literal('Australia/Adelaide'),
                  Type.Literal('Australia/Brisbane'),
                  Type.Literal('Australia/Broken_Hill'),
                  Type.Literal('Australia/Canberra'),
                  Type.Literal('Australia/Currie'),
                  Type.Literal('Australia/Darwin'),
                  Type.Literal('Australia/Eucla'),
                  Type.Literal('Australia/Hobart'),
                  Type.Literal('Australia/LHI'),
                  Type.Literal('Australia/Lindeman'),
                  Type.Literal('Australia/Lord_Howe'),
                  Type.Literal('Australia/Melbourne'),
                  Type.Literal('Australia/NSW'),
                  Type.Literal('Australia/North'),
                  Type.Literal('Australia/Perth'),
                  Type.Literal('Australia/Queensland'),
                  Type.Literal('Australia/South'),
                  Type.Literal('Australia/Sydney'),
                  Type.Literal('Australia/Tasmania'),
                  Type.Literal('Australia/Victoria'),
                  Type.Literal('Australia/West'),
                  Type.Literal('Australia/Yancowinna'),
                  Type.Literal('Brazil/Acre'),
                  Type.Literal('Brazil/DeNoronha'),
                  Type.Literal('Brazil/East'),
                  Type.Literal('Brazil/West'),
                  Type.Literal('CET'),
                  Type.Literal('CST6CDT'),
                  Type.Literal('Canada/Atlantic'),
                  Type.Literal('Canada/Central'),
                  Type.Literal('Canada/Eastern'),
                  Type.Literal('Canada/Mountain'),
                  Type.Literal('Canada/Newfoundland'),
                  Type.Literal('Canada/Pacific'),
                  Type.Literal('Canada/Saskatchewan'),
                  Type.Literal('Canada/Yukon'),
                  Type.Literal('Chile/Continental'),
                  Type.Literal('Chile/EasterIsland'),
                  Type.Literal('Cuba'),
                  Type.Literal('EET'),
                  Type.Literal('EST'),
                  Type.Literal('EST5EDT'),
                  Type.Literal('Egypt'),
                  Type.Literal('Eire'),
                  Type.Literal('Etc/GMT'),
                  Type.Literal('Etc/GMT+0'),
                  Type.Literal('Etc/GMT+1'),
                  Type.Literal('Etc/GMT+10'),
                  Type.Literal('Etc/GMT+11'),
                  Type.Literal('Etc/GMT+12'),
                  Type.Literal('Etc/GMT+2'),
                  Type.Literal('Etc/GMT+3'),
                  Type.Literal('Etc/GMT+4'),
                  Type.Literal('Etc/GMT+5'),
                  Type.Literal('Etc/GMT+6'),
                  Type.Literal('Etc/GMT+7'),
                  Type.Literal('Etc/GMT+8'),
                  Type.Literal('Etc/GMT+9'),
                  Type.Literal('Etc/GMT-0'),
                  Type.Literal('Etc/GMT-1'),
                  Type.Literal('Etc/GMT-10'),
                  Type.Literal('Etc/GMT-11'),
                  Type.Literal('Etc/GMT-12'),
                  Type.Literal('Etc/GMT-13'),
                  Type.Literal('Etc/GMT-14'),
                  Type.Literal('Etc/GMT-2'),
                  Type.Literal('Etc/GMT-3'),
                  Type.Literal('Etc/GMT-4'),
                  Type.Literal('Etc/GMT-5'),
                  Type.Literal('Etc/GMT-6'),
                  Type.Literal('Etc/GMT-7'),
                  Type.Literal('Etc/GMT-8'),
                  Type.Literal('Etc/GMT-9'),
                  Type.Literal('Etc/GMT0'),
                  Type.Literal('Etc/Greenwich'),
                  Type.Literal('Etc/UCT'),
                  Type.Literal('Etc/UTC'),
                  Type.Literal('Etc/Universal'),
                  Type.Literal('Etc/Zulu'),
                  Type.Literal('Europe/Amsterdam'),
                  Type.Literal('Europe/Andorra'),
                  Type.Literal('Europe/Astrakhan'),
                  Type.Literal('Europe/Athens'),
                  Type.Literal('Europe/Belfast'),
                  Type.Literal('Europe/Belgrade'),
                  Type.Literal('Europe/Berlin'),
                  Type.Literal('Europe/Bratislava'),
                  Type.Literal('Europe/Brussels'),
                  Type.Literal('Europe/Bucharest'),
                  Type.Literal('Europe/Budapest'),
                  Type.Literal('Europe/Busingen'),
                  Type.Literal('Europe/Chisinau'),
                  Type.Literal('Europe/Copenhagen'),
                  Type.Literal('Europe/Dublin'),
                  Type.Literal('Europe/Gibraltar'),
                  Type.Literal('Europe/Guernsey'),
                  Type.Literal('Europe/Helsinki'),
                  Type.Literal('Europe/Isle_of_Man'),
                  Type.Literal('Europe/Istanbul'),
                  Type.Literal('Europe/Jersey'),
                  Type.Literal('Europe/Kaliningrad'),
                  Type.Literal('Europe/Kiev'),
                  Type.Literal('Europe/Kirov'),
                  Type.Literal('Europe/Kyiv'),
                  Type.Literal('Europe/Lisbon'),
                  Type.Literal('Europe/Ljubljana'),
                  Type.Literal('Europe/London'),
                  Type.Literal('Europe/Luxembourg'),
                  Type.Literal('Europe/Madrid'),
                  Type.Literal('Europe/Malta'),
                  Type.Literal('Europe/Mariehamn'),
                  Type.Literal('Europe/Minsk'),
                  Type.Literal('Europe/Monaco'),
                  Type.Literal('Europe/Moscow'),
                  Type.Literal('Europe/Nicosia'),
                  Type.Literal('Europe/Oslo'),
                  Type.Literal('Europe/Paris'),
                  Type.Literal('Europe/Podgorica'),
                  Type.Literal('Europe/Prague'),
                  Type.Literal('Europe/Riga'),
                  Type.Literal('Europe/Rome'),
                  Type.Literal('Europe/Samara'),
                  Type.Literal('Europe/San_Marino'),
                  Type.Literal('Europe/Sarajevo'),
                  Type.Literal('Europe/Saratov'),
                  Type.Literal('Europe/Simferopol'),
                  Type.Literal('Europe/Skopje'),
                  Type.Literal('Europe/Sofia'),
                  Type.Literal('Europe/Stockholm'),
                  Type.Literal('Europe/Tallinn'),
                  Type.Literal('Europe/Tirane'),
                  Type.Literal('Europe/Tiraspol'),
                  Type.Literal('Europe/Ulyanovsk'),
                  Type.Literal('Europe/Uzhgorod'),
                  Type.Literal('Europe/Vaduz'),
                  Type.Literal('Europe/Vatican'),
                  Type.Literal('Europe/Vienna'),
                  Type.Literal('Europe/Vilnius'),
                  Type.Literal('Europe/Volgograd'),
                  Type.Literal('Europe/Warsaw'),
                  Type.Literal('Europe/Zagreb'),
                  Type.Literal('Europe/Zaporozhye'),
                  Type.Literal('Europe/Zurich'),
                  Type.Literal('GB'),
                  Type.Literal('GB-Eire'),
                  Type.Literal('GMT'),
                  Type.Literal('GMT+0'),
                  Type.Literal('GMT-0'),
                  Type.Literal('GMT0'),
                  Type.Literal('Greenwich'),
                  Type.Literal('HST'),
                  Type.Literal('Hongkong'),
                  Type.Literal('Iceland'),
                  Type.Literal('Indian/Antananarivo'),
                  Type.Literal('Indian/Chagos'),
                  Type.Literal('Indian/Christmas'),
                  Type.Literal('Indian/Cocos'),
                  Type.Literal('Indian/Comoro'),
                  Type.Literal('Indian/Kerguelen'),
                  Type.Literal('Indian/Mahe'),
                  Type.Literal('Indian/Maldives'),
                  Type.Literal('Indian/Mauritius'),
                  Type.Literal('Indian/Mayotte'),
                  Type.Literal('Indian/Reunion'),
                  Type.Literal('Iran'),
                  Type.Literal('Israel'),
                  Type.Literal('Jamaica'),
                  Type.Literal('Japan'),
                  Type.Literal('Kwajalein'),
                  Type.Literal('Libya'),
                  Type.Literal('MET'),
                  Type.Literal('MST'),
                  Type.Literal('MST7MDT'),
                  Type.Literal('Mexico/BajaNorte'),
                  Type.Literal('Mexico/BajaSur'),
                  Type.Literal('Mexico/General'),
                  Type.Literal('NZ'),
                  Type.Literal('NZ-CHAT'),
                  Type.Literal('Navajo'),
                  Type.Literal('PRC'),
                  Type.Literal('PST8PDT'),
                  Type.Literal('Pacific/Apia'),
                  Type.Literal('Pacific/Auckland'),
                  Type.Literal('Pacific/Bougainville'),
                  Type.Literal('Pacific/Chatham'),
                  Type.Literal('Pacific/Chuuk'),
                  Type.Literal('Pacific/Easter'),
                  Type.Literal('Pacific/Efate'),
                  Type.Literal('Pacific/Enderbury'),
                  Type.Literal('Pacific/Fakaofo'),
                  Type.Literal('Pacific/Fiji'),
                  Type.Literal('Pacific/Funafuti'),
                  Type.Literal('Pacific/Galapagos'),
                  Type.Literal('Pacific/Gambier'),
                  Type.Literal('Pacific/Guadalcanal'),
                  Type.Literal('Pacific/Guam'),
                  Type.Literal('Pacific/Honolulu'),
                  Type.Literal('Pacific/Johnston'),
                  Type.Literal('Pacific/Kanton'),
                  Type.Literal('Pacific/Kiritimati'),
                  Type.Literal('Pacific/Kosrae'),
                  Type.Literal('Pacific/Kwajalein'),
                  Type.Literal('Pacific/Majuro'),
                  Type.Literal('Pacific/Marquesas'),
                  Type.Literal('Pacific/Midway'),
                  Type.Literal('Pacific/Nauru'),
                  Type.Literal('Pacific/Niue'),
                  Type.Literal('Pacific/Norfolk'),
                  Type.Literal('Pacific/Noumea'),
                  Type.Literal('Pacific/Pago_Pago'),
                  Type.Literal('Pacific/Palau'),
                  Type.Literal('Pacific/Pitcairn'),
                  Type.Literal('Pacific/Pohnpei'),
                  Type.Literal('Pacific/Ponape'),
                  Type.Literal('Pacific/Port_Moresby'),
                  Type.Literal('Pacific/Rarotonga'),
                  Type.Literal('Pacific/Saipan'),
                  Type.Literal('Pacific/Samoa'),
                  Type.Literal('Pacific/Tahiti'),
                  Type.Literal('Pacific/Tarawa'),
                  Type.Literal('Pacific/Tongatapu'),
                  Type.Literal('Pacific/Truk'),
                  Type.Literal('Pacific/Wake'),
                  Type.Literal('Pacific/Wallis'),
                  Type.Literal('Pacific/Yap'),
                  Type.Literal('Poland'),
                  Type.Literal('Portugal'),
                  Type.Literal('ROC'),
                  Type.Literal('ROK'),
                  Type.Literal('Singapore'),
                  Type.Literal('Turkey'),
                  Type.Literal('UCT'),
                  Type.Literal('US/Alaska'),
                  Type.Literal('US/Aleutian'),
                  Type.Literal('US/Arizona'),
                  Type.Literal('US/Central'),
                  Type.Literal('US/East-Indiana'),
                  Type.Literal('US/Eastern'),
                  Type.Literal('US/Hawaii'),
                  Type.Literal('US/Indiana-Starke'),
                  Type.Literal('US/Michigan'),
                  Type.Literal('US/Mountain'),
                  Type.Literal('US/Pacific'),
                  Type.Literal('US/Samoa'),
                  Type.Literal('UTC'),
                  Type.Literal('Universal'),
                  Type.Literal('W-SU'),
                  Type.Literal('WET'),
                  Type.Literal('Zulu'),
                  Type.Literal('localtime'),
                  Type.Literal(''),
                ],
                {
                  description:
                    'tz database style timezone string\n\n* `Africa/Abidjan`\n* `Africa/Accra`\n* `Africa/Addis_Ababa`\n* `Africa/Algiers`\n* `Africa/Asmara`\n* `Africa/Asmera`\n* `Africa/Bamako`\n* `Africa/Bangui`\n* `Africa/Banjul`\n* `Africa/Bissau`\n* `Africa/Blantyre`\n* `Africa/Brazzaville`\n* `Africa/Bujumbura`\n* `Africa/Cairo`\n* `Africa/Casablanca`\n* `Africa/Ceuta`\n* `Africa/Conakry`\n* `Africa/Dakar`\n* `Africa/Dar_es_Salaam`\n* `Africa/Djibouti`\n* `Africa/Douala`\n* `Africa/El_Aaiun`\n* `Africa/Freetown`\n* `Africa/Gaborone`\n* `Africa/Harare`\n* `Africa/Johannesburg`\n* `Africa/Juba`\n* `Africa/Kampala`\n* `Africa/Khartoum`\n* `Africa/Kigali`\n* `Africa/Kinshasa`\n* `Africa/Lagos`\n* `Africa/Libreville`\n* `Africa/Lome`\n* `Africa/Luanda`\n* `Africa/Lubumbashi`\n* `Africa/Lusaka`\n* `Africa/Malabo`\n* `Africa/Maputo`\n* `Africa/Maseru`\n* `Africa/Mbabane`\n* `Africa/Mogadishu`\n* `Africa/Monrovia`\n* `Africa/Nairobi`\n* `Africa/Ndjamena`\n* `Africa/Niamey`\n* `Africa/Nouakchott`\n* `Africa/Ouagadougou`\n* `Africa/Porto-Novo`\n* `Africa/Sao_Tome`\n* `Africa/Timbuktu`\n* `Africa/Tripoli`\n* `Africa/Tunis`\n* `Africa/Windhoek`\n* `America/Adak`\n* `America/Anchorage`\n* `America/Anguilla`\n* `America/Antigua`\n* `America/Araguaina`\n* `America/Argentina/Buenos_Aires`\n* `America/Argentina/Catamarca`\n* `America/Argentina/ComodRivadavia`\n* `America/Argentina/Cordoba`\n* `America/Argentina/Jujuy`\n* `America/Argentina/La_Rioja`\n* `America/Argentina/Mendoza`\n* `America/Argentina/Rio_Gallegos`\n* `America/Argentina/Salta`\n* `America/Argentina/San_Juan`\n* `America/Argentina/San_Luis`\n* `America/Argentina/Tucuman`\n* `America/Argentina/Ushuaia`\n* `America/Aruba`\n* `America/Asuncion`\n* `America/Atikokan`\n* `America/Atka`\n* `America/Bahia`\n* `America/Bahia_Banderas`\n* `America/Barbados`\n* `America/Belem`\n* `America/Belize`\n* `America/Blanc-Sablon`\n* `America/Boa_Vista`\n* `America/Bogota`\n* `America/Boise`\n* `America/Buenos_Aires`\n* `America/Cambridge_Bay`\n* `America/Campo_Grande`\n* `America/Cancun`\n* `America/Caracas`\n* `America/Catamarca`\n* `America/Cayenne`\n* `America/Cayman`\n* `America/Chicago`\n* `America/Chihuahua`\n* `America/Ciudad_Juarez`\n* `America/Coral_Harbour`\n* `America/Cordoba`\n* `America/Costa_Rica`\n* `America/Coyhaique`\n* `America/Creston`\n* `America/Cuiaba`\n* `America/Curacao`\n* `America/Danmarkshavn`\n* `America/Dawson`\n* `America/Dawson_Creek`\n* `America/Denver`\n* `America/Detroit`\n* `America/Dominica`\n* `America/Edmonton`\n* `America/Eirunepe`\n* `America/El_Salvador`\n* `America/Ensenada`\n* `America/Fort_Nelson`\n* `America/Fort_Wayne`\n* `America/Fortaleza`\n* `America/Glace_Bay`\n* `America/Godthab`\n* `America/Goose_Bay`\n* `America/Grand_Turk`\n* `America/Grenada`\n* `America/Guadeloupe`\n* `America/Guatemala`\n* `America/Guayaquil`\n* `America/Guyana`\n* `America/Halifax`\n* `America/Havana`\n* `America/Hermosillo`\n* `America/Indiana/Indianapolis`\n* `America/Indiana/Knox`\n* `America/Indiana/Marengo`\n* `America/Indiana/Petersburg`\n* `America/Indiana/Tell_City`\n* `America/Indiana/Vevay`\n* `America/Indiana/Vincennes`\n* `America/Indiana/Winamac`\n* `America/Indianapolis`\n* `America/Inuvik`\n* `America/Iqaluit`\n* `America/Jamaica`\n* `America/Jujuy`\n* `America/Juneau`\n* `America/Kentucky/Louisville`\n* `America/Kentucky/Monticello`\n* `America/Knox_IN`\n* `America/Kralendijk`\n* `America/La_Paz`\n* `America/Lima`\n* `America/Los_Angeles`\n* `America/Louisville`\n* `America/Lower_Princes`\n* `America/Maceio`\n* `America/Managua`\n* `America/Manaus`\n* `America/Marigot`\n* `America/Martinique`\n* `America/Matamoros`\n* `America/Mazatlan`\n* `America/Mendoza`\n* `America/Menominee`\n* `America/Merida`\n* `America/Metlakatla`\n* `America/Mexico_City`\n* `America/Miquelon`\n* `America/Moncton`\n* `America/Monterrey`\n* `America/Montevideo`\n* `America/Montreal`\n* `America/Montserrat`\n* `America/Nassau`\n* `America/New_York`\n* `America/Nipigon`\n* `America/Nome`\n* `America/Noronha`\n* `America/North_Dakota/Beulah`\n* `America/North_Dakota/Center`\n* `America/North_Dakota/New_Salem`\n* `America/Nuuk`\n* `America/Ojinaga`\n* `America/Panama`\n* `America/Pangnirtung`\n* `America/Paramaribo`\n* `America/Phoenix`\n* `America/Port-au-Prince`\n* `America/Port_of_Spain`\n* `America/Porto_Acre`\n* `America/Porto_Velho`\n* `America/Puerto_Rico`\n* `America/Punta_Arenas`\n* `America/Rainy_River`\n* `America/Rankin_Inlet`\n* `America/Recife`\n* `America/Regina`\n* `America/Resolute`\n* `America/Rio_Branco`\n* `America/Rosario`\n* `America/Santa_Isabel`\n* `America/Santarem`\n* `America/Santiago`\n* `America/Santo_Domingo`\n* `America/Sao_Paulo`\n* `America/Scoresbysund`\n* `America/Shiprock`\n* `America/Sitka`\n* `America/St_Barthelemy`\n* `America/St_Johns`\n* `America/St_Kitts`\n* `America/St_Lucia`\n* `America/St_Thomas`\n* `America/St_Vincent`\n* `America/Swift_Current`\n* `America/Tegucigalpa`\n* `America/Thule`\n* `America/Thunder_Bay`\n* `America/Tijuana`\n* `America/Toronto`\n* `America/Tortola`\n* `America/Vancouver`\n* `America/Virgin`\n* `America/Whitehorse`\n* `America/Winnipeg`\n* `America/Yakutat`\n* `America/Yellowknife`\n* `Antarctica/Casey`\n* `Antarctica/Davis`\n* `Antarctica/DumontDUrville`\n* `Antarctica/Macquarie`\n* `Antarctica/Mawson`\n* `Antarctica/McMurdo`\n* `Antarctica/Palmer`\n* `Antarctica/Rothera`\n* `Antarctica/South_Pole`\n* `Antarctica/Syowa`\n* `Antarctica/Troll`\n* `Antarctica/Vostok`\n* `Arctic/Longyearbyen`\n* `Asia/Aden`\n* `Asia/Almaty`\n* `Asia/Amman`\n* `Asia/Anadyr`\n* `Asia/Aqtau`\n* `Asia/Aqtobe`\n* `Asia/Ashgabat`\n* `Asia/Ashkhabad`\n* `Asia/Atyrau`\n* `Asia/Baghdad`\n* `Asia/Bahrain`\n* `Asia/Baku`\n* `Asia/Bangkok`\n* `Asia/Barnaul`\n* `Asia/Beirut`\n* `Asia/Bishkek`\n* `Asia/Brunei`\n* `Asia/Calcutta`\n* `Asia/Chita`\n* `Asia/Choibalsan`\n* `Asia/Chongqing`\n* `Asia/Chungking`\n* `Asia/Colombo`\n* `Asia/Dacca`\n* `Asia/Damascus`\n* `Asia/Dhaka`\n* `Asia/Dili`\n* `Asia/Dubai`\n* `Asia/Dushanbe`\n* `Asia/Famagusta`\n* `Asia/Gaza`\n* `Asia/Harbin`\n* `Asia/Hebron`\n* `Asia/Ho_Chi_Minh`\n* `Asia/Hong_Kong`\n* `Asia/Hovd`\n* `Asia/Irkutsk`\n* `Asia/Istanbul`\n* `Asia/Jakarta`\n* `Asia/Jayapura`\n* `Asia/Jerusalem`\n* `Asia/Kabul`\n* `Asia/Kamchatka`\n* `Asia/Karachi`\n* `Asia/Kashgar`\n* `Asia/Kathmandu`\n* `Asia/Katmandu`\n* `Asia/Khandyga`\n* `Asia/Kolkata`\n* `Asia/Krasnoyarsk`\n* `Asia/Kuala_Lumpur`\n* `Asia/Kuching`\n* `Asia/Kuwait`\n* `Asia/Macao`\n* `Asia/Macau`\n* `Asia/Magadan`\n* `Asia/Makassar`\n* `Asia/Manila`\n* `Asia/Muscat`\n* `Asia/Nicosia`\n* `Asia/Novokuznetsk`\n* `Asia/Novosibirsk`\n* `Asia/Omsk`\n* `Asia/Oral`\n* `Asia/Phnom_Penh`\n* `Asia/Pontianak`\n* `Asia/Pyongyang`\n* `Asia/Qatar`\n* `Asia/Qostanay`\n* `Asia/Qyzylorda`\n* `Asia/Rangoon`\n* `Asia/Riyadh`\n* `Asia/Saigon`\n* `Asia/Sakhalin`\n* `Asia/Samarkand`\n* `Asia/Seoul`\n* `Asia/Shanghai`\n* `Asia/Singapore`\n* `Asia/Srednekolymsk`\n* `Asia/Taipei`\n* `Asia/Tashkent`\n* `Asia/Tbilisi`\n* `Asia/Tehran`\n* `Asia/Tel_Aviv`\n* `Asia/Thimbu`\n* `Asia/Thimphu`\n* `Asia/Tokyo`\n* `Asia/Tomsk`\n* `Asia/Ujung_Pandang`\n* `Asia/Ulaanbaatar`\n* `Asia/Ulan_Bator`\n* `Asia/Urumqi`\n* `Asia/Ust-Nera`\n* `Asia/Vientiane`\n* `Asia/Vladivostok`\n* `Asia/Yakutsk`\n* `Asia/Yangon`\n* `Asia/Yekaterinburg`\n* `Asia/Yerevan`\n* `Atlantic/Azores`\n* `Atlantic/Bermuda`\n* `Atlantic/Canary`\n* `Atlantic/Cape_Verde`\n* `Atlantic/Faeroe`\n* `Atlantic/Faroe`\n* `Atlantic/Jan_Mayen`\n* `Atlantic/Madeira`\n* `Atlantic/Reykjavik`\n* `Atlantic/South_Georgia`\n* `Atlantic/St_Helena`\n* `Atlantic/Stanley`\n* `Australia/ACT`\n* `Australia/Adelaide`\n* `Australia/Brisbane`\n* `Australia/Broken_Hill`\n* `Australia/Canberra`\n* `Australia/Currie`\n* `Australia/Darwin`\n* `Australia/Eucla`\n* `Australia/Hobart`\n* `Australia/LHI`\n* `Australia/Lindeman`\n* `Australia/Lord_Howe`\n* `Australia/Melbourne`\n* `Australia/NSW`\n* `Australia/North`\n* `Australia/Perth`\n* `Australia/Queensland`\n* `Australia/South`\n* `Australia/Sydney`\n* `Australia/Tasmania`\n* `Australia/Victoria`\n* `Australia/West`\n* `Australia/Yancowinna`\n* `Brazil/Acre`\n* `Brazil/DeNoronha`\n* `Brazil/East`\n* `Brazil/West`\n* `CET`\n* `CST6CDT`\n* `Canada/Atlantic`\n* `Canada/Central`\n* `Canada/Eastern`\n* `Canada/Mountain`\n* `Canada/Newfoundland`\n* `Canada/Pacific`\n* `Canada/Saskatchewan`\n* `Canada/Yukon`\n* `Chile/Continental`\n* `Chile/EasterIsland`\n* `Cuba`\n* `EET`\n* `EST`\n* `EST5EDT`\n* `Egypt`\n* `Eire`\n* `Etc/GMT`\n* `Etc/GMT+0`\n* `Etc/GMT+1`\n* `Etc/GMT+10`\n* `Etc/GMT+11`\n* `Etc/GMT+12`\n* `Etc/GMT+2`\n* `Etc/GMT+3`\n* `Etc/GMT+4`\n* `Etc/GMT+5`\n* `Etc/GMT+6`\n* `Etc/GMT+7`\n* `Etc/GMT+8`\n* `Etc/GMT+9`\n* `Etc/GMT-0`\n* `Etc/GMT-1`\n* `Etc/GMT-10`\n* `Etc/GMT-11`\n* `Etc/GMT-12`\n* `Etc/GMT-13`\n* `Etc/GMT-14`\n* `Etc/GMT-2`\n* `Etc/GMT-3`\n* `Etc/GMT-4`\n* `Etc/GMT-5`\n* `Etc/GMT-6`\n* `Etc/GMT-7`\n* `Etc/GMT-8`\n* `Etc/GMT-9`\n* `Etc/GMT0`\n* `Etc/Greenwich`\n* `Etc/UCT`\n* `Etc/UTC`\n* `Etc/Universal`\n* `Etc/Zulu`\n* `Europe/Amsterdam`\n* `Europe/Andorra`\n* `Europe/Astrakhan`\n* `Europe/Athens`\n* `Europe/Belfast`\n* `Europe/Belgrade`\n* `Europe/Berlin`\n* `Europe/Bratislava`\n* `Europe/Brussels`\n* `Europe/Bucharest`\n* `Europe/Budapest`\n* `Europe/Busingen`\n* `Europe/Chisinau`\n* `Europe/Copenhagen`\n* `Europe/Dublin`\n* `Europe/Gibraltar`\n* `Europe/Guernsey`\n* `Europe/Helsinki`\n* `Europe/Isle_of_Man`\n* `Europe/Istanbul`\n* `Europe/Jersey`\n* `Europe/Kaliningrad`\n* `Europe/Kiev`\n* `Europe/Kirov`\n* `Europe/Kyiv`\n* `Europe/Lisbon`\n* `Europe/Ljubljana`\n* `Europe/London`\n* `Europe/Luxembourg`\n* `Europe/Madrid`\n* `Europe/Malta`\n* `Europe/Mariehamn`\n* `Europe/Minsk`\n* `Europe/Monaco`\n* `Europe/Moscow`\n* `Europe/Nicosia`\n* `Europe/Oslo`\n* `Europe/Paris`\n* `Europe/Podgorica`\n* `Europe/Prague`\n* `Europe/Riga`\n* `Europe/Rome`\n* `Europe/Samara`\n* `Europe/San_Marino`\n* `Europe/Sarajevo`\n* `Europe/Saratov`\n* `Europe/Simferopol`\n* `Europe/Skopje`\n* `Europe/Sofia`\n* `Europe/Stockholm`\n* `Europe/Tallinn`\n* `Europe/Tirane`\n* `Europe/Tiraspol`\n* `Europe/Ulyanovsk`\n* `Europe/Uzhgorod`\n* `Europe/Vaduz`\n* `Europe/Vatican`\n* `Europe/Vienna`\n* `Europe/Vilnius`\n* `Europe/Volgograd`\n* `Europe/Warsaw`\n* `Europe/Zagreb`\n* `Europe/Zaporozhye`\n* `Europe/Zurich`\n* `GB`\n* `GB-Eire`\n* `GMT`\n* `GMT+0`\n* `GMT-0`\n* `GMT0`\n* `Greenwich`\n* `HST`\n* `Hongkong`\n* `Iceland`\n* `Indian/Antananarivo`\n* `Indian/Chagos`\n* `Indian/Christmas`\n* `Indian/Cocos`\n* `Indian/Comoro`\n* `Indian/Kerguelen`\n* `Indian/Mahe`\n* `Indian/Maldives`\n* `Indian/Mauritius`\n* `Indian/Mayotte`\n* `Indian/Reunion`\n* `Iran`\n* `Israel`\n* `Jamaica`\n* `Japan`\n* `Kwajalein`\n* `Libya`\n* `MET`\n* `MST`\n* `MST7MDT`\n* `Mexico/BajaNorte`\n* `Mexico/BajaSur`\n* `Mexico/General`\n* `NZ`\n* `NZ-CHAT`\n* `Navajo`\n* `PRC`\n* `PST8PDT`\n* `Pacific/Apia`\n* `Pacific/Auckland`\n* `Pacific/Bougainville`\n* `Pacific/Chatham`\n* `Pacific/Chuuk`\n* `Pacific/Easter`\n* `Pacific/Efate`\n* `Pacific/Enderbury`\n* `Pacific/Fakaofo`\n* `Pacific/Fiji`\n* `Pacific/Funafuti`\n* `Pacific/Galapagos`\n* `Pacific/Gambier`\n* `Pacific/Guadalcanal`\n* `Pacific/Guam`\n* `Pacific/Honolulu`\n* `Pacific/Johnston`\n* `Pacific/Kanton`\n* `Pacific/Kiritimati`\n* `Pacific/Kosrae`\n* `Pacific/Kwajalein`\n* `Pacific/Majuro`\n* `Pacific/Marquesas`\n* `Pacific/Midway`\n* `Pacific/Nauru`\n* `Pacific/Niue`\n* `Pacific/Norfolk`\n* `Pacific/Noumea`\n* `Pacific/Pago_Pago`\n* `Pacific/Palau`\n* `Pacific/Pitcairn`\n* `Pacific/Pohnpei`\n* `Pacific/Ponape`\n* `Pacific/Port_Moresby`\n* `Pacific/Rarotonga`\n* `Pacific/Saipan`\n* `Pacific/Samoa`\n* `Pacific/Tahiti`\n* `Pacific/Tarawa`\n* `Pacific/Tongatapu`\n* `Pacific/Truk`\n* `Pacific/Wake`\n* `Pacific/Wallis`\n* `Pacific/Yap`\n* `Poland`\n* `Portugal`\n* `ROC`\n* `ROK`\n* `Singapore`\n* `Turkey`\n* `UCT`\n* `US/Alaska`\n* `US/Aleutian`\n* `US/Arizona`\n* `US/Central`\n* `US/East-Indiana`\n* `US/Eastern`\n* `US/Hawaii`\n* `US/Indiana-Starke`\n* `US/Michigan`\n* `US/Mountain`\n* `US/Pacific`\n* `US/Samoa`\n* `UTC`\n* `Universal`\n* `W-SU`\n* `WET`\n* `Zulu`\n* `localtime`',
                },
              ),
            ),
            failure_issue_threshold: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  maximum: 720,
                  description:
                    'How many consecutive missed or failed check-ins in a row before creating a new issue.',
                }),
                Type.Null(),
              ]),
            ),
            recovery_threshold: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  maximum: 720,
                  description: 'How many successful check-ins in a row before resolving an issue.',
                }),
                Type.Null(),
              ]),
            ),
          }),
          slug: Type.Optional(
            Type.String({
              pattern: '^(?![0-9]+$)[a-z0-9_\\-]+$',
              maxLength: 50,
              description:
                'Uniquely identifies your monitor within your organization. Changing this slug will require updates to any instrumented check-in calls.',
            }),
          ),
          status: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('disabled')], {
              description:
                'Status of the monitor. Disabled monitors will not accept events and will not count towards the monitor quota.\n\n* `active`\n* `disabled`',
              default: 'active',
            }),
          ),
          owner: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The ID of the team or user that owns the monitor. (eg. user:51 or team:6)',
              }),
              Type.Null(),
            ]),
          ),
          is_muted: Type.Optional(
            Type.Boolean({ description: 'Disable creation of monitor incidents' }),
          ),
        },
        {
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), monitor_id_or_slug: Type.String() }),
    ),
    tbValidator('query', Type.Object({ environment: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug/checkins/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), monitor_id_or_slug: Type.String() }),
    ),
    tbValidator('query', Type.Object({ cursor: Type.Optional(Type.String({ minLength: 1 })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/notebooks/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          title: Type.String({ maxLength: 255, description: 'Investigation title.' }),
          projectIds: Type.Optional(
            Type.Array(Type.Integer({ minimum: 1 }), {
              description:
                'Unique IDs of accessible projects to include. Defaults to an empty list.',
            }),
          ),
          filters: Type.Optional(
            Type.Record(Type.String(), Type.Any(), {
              description: 'Investigation filter object, stored with its original keys.',
            }),
          ),
          source: Type.Optional(
            Type.Object(
              { type: Type.String() },
              {
                description:
                  'What a producer writes this notebook about. type names a registered producer source type, and the other fields depend on it. Projects come from the source, so omit projectIds. An active notebook for the same source is returned instead of a new one.',
              },
            ),
          ),
        },
        {
          additionalProperties: false,
          description:
            "Create a blank notebook, or find or create a producer's notebook for its source.\n\nNeeds organization and creator in its context.",
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), notebook_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), notebook_id: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          kind: Type.Union([Type.Literal('text'), Type.Literal('query')], {
            description:
              "Block kind: text for Markdown or query for an agent-generated data query. A producer's block must be text.\n\n* `text` - Text\n* `query` - Query",
          }),
          notebookVersion: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                'Current notebook version from the latest detail response. Stale versions return 409. Send this, or key and revision.',
            }),
          ),
          key: Type.Optional(
            Type.String({
              maxLength: 128,
              description:
                "The producer's stable key for the block. Writing the same key again updates the block, even if a user edited or deleted it. Send with revision instead of notebookVersion. Only service accounts and Seer agents can send it.",
            }),
          ),
          revision: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 2147483647,
              description:
                "The producer's revision for the block. A block with a newer revision returns 409, and a write can raise it by at most 100.",
            }),
          ),
          position: Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 2147483647,
              description:
                "Index among the notebook's blocks where a producer's block goes. Later blocks shift down, and a larger index puts it last. A new block goes last when omitted, and an existing block stays put.",
            }),
          ),
          title: Type.Optional(
            Type.String({ maxLength: 255, description: 'Block title. May be empty.' }),
          ),
          content: Type.Optional(
            Type.String({
              description: "Markdown content. May be empty, except in a producer's block.",
            }),
          ),
          generationPrompt: Type.Optional(
            Type.String({
              description: 'Instructions used when executing the block. May be empty.',
            }),
          ),
          config: Type.Optional(
            Type.Record(Type.String(), Type.Any(), {
              description: 'Block configuration object. Nested keys are preserved.',
            }),
          ),
          display: Type.Optional(
            Type.Record(Type.String(), Type.Any(), {
              description:
                'Display settings. Text uses type markdown; query uses table, line, bar, or area. Versioned settings use version 1. Charts require xAxis and non-empty yAxes. Defaults to Markdown for text and table for query.',
            }),
          ),
        },
        {
          additionalProperties: false,
          description:
            "Append a user's block, or write a producer's block by key and revision.\n\nNeeds notebook, user_id and producer_writer in its context.",
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks/:block_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        notebook_id: Type.String(),
        block_id: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          notebookVersion: Type.Integer({
            minimum: 1,
            description:
              'Current notebook version from the latest detail response. Stale versions return 409.',
          }),
          version: Type.Integer({
            minimum: 1,
            description:
              'Current block version from the latest block response. Stale versions return 409.',
          }),
          title: Type.Optional(
            Type.String({ maxLength: 255, description: 'Block title. May be empty.' }),
          ),
          content: Type.Optional(
            Type.String({ description: 'User-authored content. May be empty.' }),
          ),
          generationPrompt: Type.Optional(
            Type.String({
              description: 'Instructions used when executing the block. May be empty.',
            }),
          ),
          config: Type.Optional(
            Type.Record(Type.String(), Type.Any(), {
              description: 'Block configuration object. Nested keys are preserved.',
            }),
          ),
          display: Type.Optional(
            Type.Record(Type.String(), Type.Any(), {
              description:
                'Display settings. Text uses type markdown; query uses table, line, bar, or area. Versioned settings use version 1. Charts require xAxis and non-empty yAxes. Defaults to Markdown for text and table for query.',
            }),
          ),
        },
        {
          additionalProperties: false,
          description:
            "Camel-case API fields while preserving keys inside JSON objects.\n\nUnknown fields are rejected rather than silently dropped, so a typo'd field\nname fails loudly instead of being ignored.",
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks/:block_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        notebook_id: Type.String(),
        block_id: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          notebookVersion: Type.Integer({
            minimum: 1,
            description:
              'Current notebook version from the latest detail response. Stale versions return 409.',
          }),
          version: Type.Integer({
            minimum: 1,
            description:
              'Current block version from the latest block response. Stale versions return 409.',
          }),
        },
        {
          additionalProperties: false,
          description:
            "Camel-case API fields while preserving keys inside JSON objects.\n\nUnknown fields are rejected rather than silently dropped, so a typo'd field\nname fails loudly instead of being ignored.",
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks/order/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), notebook_id: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          notebookVersion: Type.Integer({
            minimum: 1,
            description:
              'Current notebook version from the latest detail response. Stale versions return 409.',
          }),
          blockIds: Type.Array(Type.Integer({ minimum: 1 }), {
            description: 'Every active block ID exactly once, in the desired order.',
          }),
        },
        {
          additionalProperties: false,
          description:
            "Camel-case API fields while preserving keys inside JSON objects.\n\nUnknown fields are rejected rather than silently dropped, so a typo'd field\nname fails loudly instead of being ignored.",
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/notifications/actions/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        project_id_or_slug: Type.Optional(Type.Array(Type.String())),
        triggerType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/notifications/actions/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          trigger_type: Type.String({
            description:
              'Type of the trigger that causes the notification. The only supported trigger right now is: `spike-protection`.',
          }),
          service_type: Type.String({
            description:
              'Service that is used for sending the notification.\n- `email`\n- `slack`\n- `sentry_notification`\n- `pagerduty`\n- `opsgenie`\n',
          }),
          integration_id: Type.Optional(
            Type.Integer({
              description:
                'ID of the integration used as the notification service. See\n[List Integrations](https://docs.sentry.io/api/integrations/list-an-organizations-available-integrations/)\nto retrieve a full list of integrations.\n\nRequired if **service_type** is `slack`, `pagerduty` or `opsgenie`.\n',
            }),
          ),
          target_identifier: Type.Optional(
            Type.String({
              description:
                'ID of the notification target, like a Slack channel ID.\n\nRequired if **service_type** is `slack` or `opsgenie`.\n',
            }),
          ),
          target_display: Type.Optional(
            Type.String({
              description:
                'Name of the notification target, like a Slack channel name.\n\nRequired if **service_type** is `slack` or `opsgenie`.\n',
            }),
          ),
          projects: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'List of project IDs or slugs that the Notification Action is created for.',
            }),
          ),
          sentry_app_id: Type.Optional(
            Type.Integer({
              description:
                'ID of the custom integration to notify, when the target is a Sentry app.',
            }),
          ),
          target_type: Type.Optional(
            Type.String({
              description: 'How the notification target is addressed.',
              default: 'specific',
            }),
          ),
        },
        {
          description:
            'Django Rest Framework serializer for incoming NotificationAction API payloads',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/notifications/actions/:action_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        action_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/notifications/actions/:action_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        action_id: Codec(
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
    tbValidator(
      'json',
      Type.Object(
        {
          trigger_type: Type.String({
            description:
              'Type of the trigger that causes the notification. The only supported trigger right now is: `spike-protection`.',
          }),
          service_type: Type.String({
            description:
              'Service that is used for sending the notification.\n- `email`\n- `slack`\n- `sentry_notification`\n- `pagerduty`\n- `opsgenie`\n',
          }),
          integration_id: Type.Optional(
            Type.Integer({
              description:
                'ID of the integration used as the notification service. See\n[List Integrations](https://docs.sentry.io/api/integrations/list-an-organizations-available-integrations/)\nto retrieve a full list of integrations.\n\nRequired if **service_type** is `slack`, `pagerduty` or `opsgenie`.\n',
            }),
          ),
          target_identifier: Type.Optional(
            Type.String({
              description:
                'ID of the notification target, like a Slack channel ID.\n\nRequired if **service_type** is `slack` or `opsgenie`.\n',
            }),
          ),
          target_display: Type.Optional(
            Type.String({
              description:
                'Name of the notification target, like a Slack channel name.\n\nRequired if **service_type** is `slack` or `opsgenie`.\n',
            }),
          ),
          projects: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'List of project IDs or slugs that the Notification Action is created for.',
            }),
          ),
          sentry_app_id: Type.Optional(
            Type.Integer({
              description:
                'ID of the custom integration to notify, when the target is a Sentry app.',
            }),
          ),
          target_type: Type.Optional(
            Type.String({
              description: 'How the notification target is addressed.',
              default: 'specific',
            }),
          ),
        },
        {
          description:
            'Django Rest Framework serializer for incoming NotificationAction API payloads',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/notifications/actions/:action_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        action_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/org-auth-tokens/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/org-auth-tokens/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "Required. A name for the token, up to 255 characters, to tell it apart from the organization's other tokens.",
            }),
            Type.Null(),
          ]),
        ),
        scopes: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Scopes to grant the token. Org auth tokens can only be granted `org:ci`, which is also the default: `["org:ci"]`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/org-auth-tokens/:token_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        token_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/:artifact_id/install-details/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), artifact_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/:artifact_id/size-analysis/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), artifact_id: Type.String() }),
    ),
    tbValidator('query', Type.Object({ baseArtifactId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), snapshot_id: Type.String() }),
    ),
    tbValidator('query', Type.Object({ compact_metadata: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), snapshot_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/archive/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), snapshot_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/archive/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), snapshot_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/images/:image_identifier/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        snapshot_id: Type.String(),
        image_identifier: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/latest-base/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        app_id: Type.String(),
        branch: Type.Optional(Type.String()),
        project: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.String(),
          ]),
        ),
        compact_metadata: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/profiling/chunks/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        project: Type.String(),
        profiler_id: Type.String({ format: 'uuid' }),
        statsPeriod: Type.Optional(Type.String()),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/profiling/flamegraph/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        environment: Type.Optional(Type.Array(Type.String())),
        statsPeriod: Type.Optional(Type.String()),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        fingerprint: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 4294967295,
              () => 'must be <= 4294967295',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSource: Type.Optional(
          Type.Union([
            Type.Literal('transactions'),
            Type.Literal('profiles'),
            Type.Literal('functions'),
            Type.Literal('spans'),
          ]),
        ),
        query: Type.Optional(Type.String({ minLength: 1 })),
        expand: Type.Optional(Type.Array(Type.Literal('metrics', { description: '* `metrics`' }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/project-keys/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ minLength: 1 })),
        team: Type.Optional(Type.String({ minLength: 1 })),
        status: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('inactive')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/projects/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ minLength: 1 })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        query: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/projects/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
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
          Type.Union([Type.String({ description: 'The platform for the project.' }), Type.Null()]),
        ),
        default_rules: Type.Optional(
          Type.Boolean({
            description:
              '\nDefaults to true where the behavior is to alert the user on every new\nissue. Setting this to false will turn this off and the user must create\ntheir own alerts to be notified of new issues.\n        ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/projects/:project_id_or_slug/detectors/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Union(
        [
          Type.Object(
            {
              name: Type.String({ maxLength: 200, description: 'Name of the monitor.' }),
              type: Type.Literal('metric_issue'),
              workflowIds: Type.Optional(
                Type.Array(Type.Integer(), {
                  description:
                    "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
                }),
              ),
              dataSources: Type.Array(
                Type.Object(
                  {
                    query_type: Type.Optional(Type.Integer()),
                    dataset: Type.String(),
                    query: Type.String(),
                    aggregate: Type.String(),
                    time_window: Type.Integer(),
                    environment: Type.Union([Type.String({ maxLength: 64 }), Type.Null()]),
                    event_types: Type.Array(Type.String()),
                    group_by: Type.Optional(Type.Array(Type.String({ maxLength: 200 }))),
                    extrapolation_mode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  },
                  {
                    description:
                      'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                  },
                ),
              ),
              config: Type.Optional(
                Type.Union([
                  Type.Object(
                    {
                      comparisonDelta: Type.Optional(
                        Type.Union([
                          Type.Literal(300),
                          Type.Literal(900),
                          Type.Literal(3600),
                          Type.Literal(86400),
                          Type.Literal(604800),
                          Type.Literal(2592000),
                        ]),
                      ),
                      detectionType: Type.Literal('static'),
                    },
                    {
                      additionalProperties: false,
                      description: 'A representation of a metric detector config dict',
                    },
                  ),
                  Type.Object(
                    {
                      comparisonDelta: Type.Optional(
                        Type.Union([
                          Type.Literal(300),
                          Type.Literal(900),
                          Type.Literal(3600),
                          Type.Literal(86400),
                          Type.Literal(604800),
                          Type.Literal(2592000),
                        ]),
                      ),
                      detectionType: Type.Literal('percent'),
                    },
                    {
                      additionalProperties: false,
                      description: 'A representation of a metric detector config dict',
                    },
                  ),
                  Type.Object(
                    {
                      comparisonDelta: Type.Optional(
                        Type.Union([
                          Type.Literal(300),
                          Type.Literal(900),
                          Type.Literal(3600),
                          Type.Literal(86400),
                          Type.Literal(604800),
                          Type.Literal(2592000),
                        ]),
                      ),
                      detectionType: Type.Literal('dynamic'),
                    },
                    {
                      additionalProperties: false,
                      description: 'A representation of a metric detector config dict',
                    },
                  ),
                ]),
              ),
              conditionGroup: Type.Object(
                {
                  id: Type.Optional(Type.Integer()),
                  logicType: Type.Union(
                    [
                      Type.Literal('any'),
                      Type.Literal('any-short'),
                      Type.Literal('all'),
                      Type.Literal('none'),
                    ],
                    { description: '* `any`\n* `any-short`\n* `all`\n* `none`' },
                  ),
                  conditions: Type.Array(
                    Type.Union([
                      Type.Object({
                        id: Type.Optional(Type.Integer()),
                        conditionResult: Type.Union([
                          Type.Literal(0),
                          Type.Literal(50),
                          Type.Literal(75),
                        ]),
                        type: Type.Union([
                          Type.Literal('gt'),
                          Type.Literal('lt'),
                          Type.Literal('gte'),
                          Type.Literal('lte'),
                        ]),
                        comparison: Type.Number(),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.Integer()),
                        conditionResult: Type.Union([
                          Type.Literal(0),
                          Type.Literal(50),
                          Type.Literal(75),
                        ]),
                        type: Type.Literal('anomaly_detection'),
                        comparison: Type.Object(
                          {
                            sensitivity: Type.Union([
                              Type.Literal('low'),
                              Type.Literal('medium'),
                              Type.Literal('high'),
                            ]),
                            seasonality: Type.Union([
                              Type.Literal('auto'),
                              Type.Literal('hourly'),
                              Type.Literal('daily'),
                              Type.Literal('weekly'),
                              Type.Literal('hourly_daily'),
                              Type.Literal('hourly_weekly'),
                              Type.Literal('hourly_daily_weekly'),
                              Type.Literal('daily_weekly'),
                            ]),
                            thresholdType: Type.Union([
                              Type.Literal(0),
                              Type.Literal(1),
                              Type.Literal(2),
                            ]),
                          },
                          { additionalProperties: false },
                        ),
                      }),
                    ]),
                  ),
                },
                {
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                },
              ),
              owner: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
                  }),
                  Type.Null(),
                ]),
              ),
              description: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'A description of the monitor. Will be used in the resulting issue.',
                  }),
                  Type.Null(),
                ]),
              ),
              enabled: Type.Optional(
                Type.Boolean({ description: 'Set to False if you want to disable the monitor.' }),
              ),
            },
            {
              description:
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            },
          ),
          Type.Object(
            {
              name: Type.String({ maxLength: 200, description: 'Name of the monitor.' }),
              type: Type.Literal('monitor_check_in_failure'),
              workflowIds: Type.Optional(
                Type.Array(Type.Integer(), {
                  description:
                    "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
                }),
              ),
              dataSources: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      name: Type.Optional(
                        Type.String({
                          maxLength: 128,
                          description: 'Name of the monitor. Used for notifications.',
                        }),
                      ),
                      slug: Type.Optional(
                        Type.String({
                          pattern: '^[-a-zA-Z0-9_]+$',
                          maxLength: 50,
                          description: 'Uniquely identifies your monitor within your organization.',
                        }),
                      ),
                      status: Type.Optional(Type.String()),
                      owner: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      is_muted: Type.Optional(Type.Boolean()),
                      config: Type.Record(Type.String(), Type.Any()),
                    },
                    {
                      description:
                        'Data source validator for cron monitors.\n\nThis handles creating/updating the Monitor when a detector is created/updated.',
                    },
                  ),
                ),
              ),
              config: Type.Optional(Type.Object({})),
              conditionGroup: Type.Optional(
                Type.Object(
                  {
                    id: Type.Optional(Type.Integer()),
                    logicType: Type.Union(
                      [
                        Type.Literal('any'),
                        Type.Literal('any-short'),
                        Type.Literal('all'),
                        Type.Literal('none'),
                      ],
                      { description: '* `any`\n* `any-short`\n* `all`\n* `none`' },
                    ),
                    conditions: Type.Optional(Type.Array(Type.Any())),
                  },
                  {
                    description:
                      'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                  },
                ),
              ),
              owner: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
                  }),
                  Type.Null(),
                ]),
              ),
              description: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'A description of the monitor. Will be used in the resulting issue.',
                  }),
                  Type.Null(),
                ]),
              ),
              enabled: Type.Optional(
                Type.Boolean({ description: 'Set to False if you want to disable the monitor.' }),
              ),
            },
            {
              description:
                'Validator for monitor incident detection configuration.\n\nThis is a lightweight validator that delegates Monitor creation/update to the\ndata_source field (MonitorDataSourceValidator).',
            },
          ),
          Type.Object(
            {
              name: Type.String({ maxLength: 200, description: 'Name of the monitor.' }),
              type: Type.Literal('preprod_size_analysis'),
              workflowIds: Type.Optional(
                Type.Array(Type.Integer(), {
                  description:
                    "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
                }),
              ),
              dataSources: Type.Optional(
                Type.Array(
                  Type.Union([
                    Type.Object(
                      {
                        query_type: Type.Optional(Type.Literal(0)),
                        dataset: Type.Literal('events'),
                        query: Type.String({
                          description:
                            'A search query to filter the events, such as `is:unresolved`.',
                        }),
                        aggregate: Type.Union([
                          Type.Literal('count()'),
                          Type.Literal('count_unique(user)'),
                          Type.Literal('count_unique(dist)'),
                          Type.Literal('count_unique(release)'),
                          Type.Literal('count_unique(tags[sentry:user])'),
                          Type.Literal('count_unique(tags[sentry:dist])'),
                          Type.Literal('count_unique(tags[sentry:release])'),
                        ]),
                        time_window: Type.Integer({
                          description: 'The time window to aggregate over, in seconds.',
                        }),
                        environment: Type.Union([Type.String(), Type.Null()]),
                        event_types: Type.Array(
                          Type.Union([Type.Literal('error'), Type.Literal('default')]),
                          { minItems: 1, maxItems: 2 },
                        ),
                        extrapolation_mode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      { description: 'Counts error events or the users they affect.' },
                    ),
                    Type.Object(
                      {
                        query_type: Type.Optional(Type.Literal(1)),
                        dataset: Type.Literal('events_analytics_platform'),
                        query: Type.String({
                          description:
                            'A search query to filter the events, such as `is:unresolved`.',
                        }),
                        aggregate: Type.String({
                          pattern:
                            '^(?:count|count_unique|avg|p50|p75|p90|p95|p99|p100|max|min|sum|epm|failure_count|failure_rate|eps|apdex|user_misery|performance_score|opportunity_score)\\(.*\\)$',
                        }),
                        time_window: Type.Integer({
                          description: 'The time window to aggregate over, in seconds.',
                        }),
                        environment: Type.Union([Type.String(), Type.Null()]),
                        event_types: Type.Array(Type.Literal('trace_item_span'), {
                          minItems: 1,
                          maxItems: 1,
                        }),
                        extrapolation_mode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      {
                        description:
                          'Aggregates span attributes, such as `p95(span.duration)`. To query transaction spans, add `is_transaction:true` to `query`.',
                      },
                    ),
                    Type.Object(
                      {
                        query_type: Type.Optional(Type.Literal(1)),
                        dataset: Type.Literal('events_analytics_platform'),
                        query: Type.String({
                          description:
                            'A search query to filter the events, such as `is:unresolved`.',
                        }),
                        aggregate: Type.String({
                          pattern:
                            '^(?:count|count_unique|avg|p50|p75|p90|p95|p99|max|min|sum)\\(.*\\)$',
                        }),
                        time_window: Type.Integer({
                          description: 'The time window to aggregate over, in seconds.',
                        }),
                        environment: Type.Union([Type.String(), Type.Null()]),
                        event_types: Type.Array(Type.Literal('trace_item_log'), {
                          minItems: 1,
                          maxItems: 1,
                        }),
                        extrapolation_mode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      { description: 'Aggregates log attributes, such as `count(message)`.' },
                    ),
                    Type.Object(
                      {
                        query_type: Type.Optional(Type.Literal(1)),
                        dataset: Type.Literal('events_analytics_platform'),
                        query: Type.String({
                          description:
                            'A search query to filter the events, such as `is:unresolved`.',
                        }),
                        aggregate: Type.String({
                          pattern:
                            '^(?:(?:avg|avg_if|count|count_if|count_unique|count_unique_if|max|max_if|min|min_if|opportunity_score|p50|p50_if|p75|p75_if|p90|p90_if|p95|p95_if|p99|p99_if|per_minute|per_minute_if|per_second|per_second_if|performance_score|sum|sum_if)\\(.*\\)|equation\\|.+)$',
                        }),
                        time_window: Type.Integer({
                          description: 'The time window to aggregate over, in seconds.',
                        }),
                        environment: Type.Union([Type.String(), Type.Null()]),
                        event_types: Type.Array(Type.Literal('trace_item_metric'), {
                          minItems: 1,
                          maxItems: 1,
                        }),
                        extrapolation_mode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      {
                        description:
                          'Aggregates an application metric. The function arguments name the metric, its type, and its unit, such as `per_second(value,metric_name,counter,-)`. An `equation|` prefix combines several aggregates.',
                      },
                    ),
                    Type.Object(
                      {
                        query_type: Type.Optional(Type.Literal(2)),
                        dataset: Type.Literal('metrics'),
                        query: Type.String({
                          description:
                            'A search query to filter the events, such as `is:unresolved`.',
                        }),
                        aggregate: Type.String({
                          pattern:
                            '^percentage\\([ ]*(sessions_crashed|users_crashed)[ ]*,[ ]*(sessions|users)[ ]*\\)',
                        }),
                        time_window: Type.Integer({
                          description: 'The time window to aggregate over, in seconds.',
                        }),
                        environment: Type.Union([Type.String(), Type.Null()]),
                        event_types: Type.Array(Type.String(), {
                          description: 'Ignored for this dataset. Send an empty list.',
                        }),
                        extrapolation_mode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      {
                        description:
                          'Measures the percentage of crashed sessions or users, such as `percentage(sessions_crashed, sessions) AS _crash_rate_alert_aggregate`.',
                      },
                    ),
                  ]),
                  {
                    description:
                      '\n            The data sources for the metric monitor to use based on what you want to measure.\n\n            The schema of each data source lists the `aggregate` values that its `dataset` and\n            `eventTypes` accept.\n\n            `timeWindow` is measured in seconds. Cron Monitors use schedules instead of this field.\n            Legacy metric alert rules expressed this value in minutes, so multiply a legacy value\n            by 60 when migrating it to a monitor. For example, a legacy 5-minute window becomes\n            `"timeWindow": 300`.\n\n            **Number of Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count()",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n            **Users Experiencing Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count_unique(tags[sentry:user])",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n\n            **Throughput Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"count(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Duration Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"p95(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Failure Rate Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"failure_rate()",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Largest Contentful Paint Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are `avg(measurements.lcp)`, `p50(measurements.lcp)`, `p75(measurements.lcp)`, `p95(measurements.lcp)`, `p99(measurements.lcp)`, and `p100(measurements.lcp)`.\n\n            ```json\n                [\n                    {\n                        "aggregate":"p95(measurements.lcp)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"is_transaction:true",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Custom Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are:\n            `avg(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p50(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p75(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p95(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p99(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p100(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `failure_rate()`\n            `apdex(x)`, where `x` is the value of the Apdex score.\n            `count()`\n\n            ```json\n            [\n                {\n                    "aggregate": "p75(measurements.ttfb)",\n                    "dataset": "events_analytics_platform",\n                    "environment": "prod",\n                    "queryType": 1,\n                    "eventTypes": ["trace_item_span"],\n                    "query": "is_transaction:true",\n                    "timeWindow": 3600,\n                    "extrapolationMode": "unknown"\n                }\n            ]\n            ```\n',
                  },
                ),
              ),
              config: Type.Optional(
                Type.Object(
                  {
                    thresholdType: Type.Union(
                      [
                        Type.Literal('absolute_diff'),
                        Type.Literal('absolute'),
                        Type.Literal('relative_diff'),
                      ],
                      { description: 'The type of threshold to apply' },
                    ),
                    measurement: Type.Union(
                      [Type.Literal('install_size'), Type.Literal('download_size')],
                      { description: 'The measurement to track' },
                    ),
                    query: Type.Optional(
                      Type.String({
                        description: 'Search query to filter which artifacts are monitored',
                      }),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description: 'Configuration for preprod static analysis detector',
                  },
                ),
              ),
              conditionGroup: Type.Optional(
                Type.Object(
                  {
                    id: Type.Optional(Type.Integer()),
                    logicType: Type.Union(
                      [
                        Type.Literal('any'),
                        Type.Literal('any-short'),
                        Type.Literal('all'),
                        Type.Literal('none'),
                      ],
                      { description: '* `any`\n* `any-short`\n* `all`\n* `none`' },
                    ),
                    conditions: Type.Optional(Type.Array(Type.Any())),
                  },
                  {
                    description:
                      'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                  },
                ),
              ),
              owner: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
                  }),
                  Type.Null(),
                ]),
              ),
              description: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'A description of the monitor. Will be used in the resulting issue.',
                  }),
                  Type.Null(),
                ]),
              ),
              enabled: Type.Optional(
                Type.Boolean({ description: 'Set to False if you want to disable the monitor.' }),
              ),
            },
            {
              description:
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            },
          ),
          Type.Object(
            {
              name: Type.String({ maxLength: 200, description: 'Name of the monitor.' }),
              type: Type.Literal('uptime_domain_failure'),
              workflowIds: Type.Optional(
                Type.Array(Type.Integer(), {
                  description:
                    "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
                }),
              ),
              dataSources: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      url: Type.String({ format: 'uri', maxLength: 255 }),
                      headers: Type.Optional(
                        Type.Record(Type.String(), Type.Any(), {
                          description: 'Additional headers to send with the check request.',
                        }),
                      ),
                      timeout_ms: Type.Integer({
                        minimum: 1000,
                        maximum: 60000,
                        description:
                          'The number of milliseconds the request will wait for a response before timing-out.',
                      }),
                      method: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('GET'),
                            Type.Literal('POST'),
                            Type.Literal('HEAD'),
                            Type.Literal('PUT'),
                            Type.Literal('DELETE'),
                            Type.Literal('PATCH'),
                            Type.Literal('OPTIONS'),
                          ],
                          {
                            description:
                              'The HTTP method used to make the check request.\n\n* `GET`\n* `POST`\n* `HEAD`\n* `PUT`\n* `DELETE`\n* `PATCH`\n* `OPTIONS`',
                          },
                        ),
                      ),
                      trace_sampling: Type.Optional(
                        Type.Boolean({
                          description:
                            'When enabled allows check requets to be considered for dowstream performance tracing.',
                          default: false,
                        }),
                      ),
                      response_capture_enabled: Type.Optional(
                        Type.Boolean({
                          description:
                            'When enabled, response body and headers will be captured on check failures.',
                          default: true,
                        }),
                      ),
                      body: Type.Optional(
                        Type.Union([
                          Type.String({ description: 'The body to send with the check request.' }),
                          Type.Null(),
                        ]),
                      ),
                      interval_seconds: Type.Union(
                        [
                          Type.Literal(60),
                          Type.Literal(300),
                          Type.Literal(600),
                          Type.Literal(1200),
                          Type.Literal(1800),
                          Type.Literal(3600),
                        ],
                        {
                          description:
                            'Time in seconds between uptime checks.\n\n* `60` - 1 minute\n* `300` - 5 minutes\n* `600` - 10 minutes\n* `1200` - 20 minutes\n* `1800` - 30 minutes\n* `3600` - 1 hour',
                        },
                      ),
                      assertion: Type.Optional(
                        Type.Union([
                          Type.Record(Type.String(), Type.Any(), {
                            description: 'The assertion to send with the check request.',
                          }),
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
              config: Type.Optional(
                Type.Object(
                  {
                    mode: Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)]),
                    environment: Type.Union([Type.String(), Type.Null()]),
                    recoveryThreshold: Type.Integer({
                      minimum: 1,
                      description:
                        'Number of consecutive successful checks required to mark monitor as recovered',
                    }),
                    downtimeThreshold: Type.Integer({
                      minimum: 1,
                      description:
                        'Number of consecutive failed checks required to mark monitor as down',
                    }),
                  },
                  {
                    additionalProperties: false,
                    description: 'A representation of an uptime alert',
                  },
                ),
              ),
              conditionGroup: Type.Optional(
                Type.Object(
                  {
                    id: Type.Optional(Type.Integer()),
                    logicType: Type.Union(
                      [
                        Type.Literal('any'),
                        Type.Literal('any-short'),
                        Type.Literal('all'),
                        Type.Literal('none'),
                      ],
                      { description: '* `any`\n* `any-short`\n* `all`\n* `none`' },
                    ),
                    conditions: Type.Optional(Type.Array(Type.Any())),
                  },
                  {
                    description:
                      'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                  },
                ),
              ),
              owner: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
                  }),
                  Type.Null(),
                ]),
              ),
              description: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'A description of the monitor. Will be used in the resulting issue.',
                  }),
                  Type.Null(),
                ]),
              ),
              enabled: Type.Optional(
                Type.Boolean({ description: 'Set to False if you want to disable the monitor.' }),
              ),
            },
            {
              description:
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            },
          ),
        ],
        {
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/relay_usage/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/release-threshold-statuses/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start: Type.String({ format: 'date-time' }),
        end: Type.String({ format: 'date-time' }),
        environment: Type.Optional(Type.Array(Type.String())),
        projectSlug: Type.Optional(Type.Array(Type.String())),
        release: Type.Optional(Type.Array(Type.String())),
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        environment: Type.Optional(Type.Array(Type.String())),
        query: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/releases/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        version: Type.String({
          maxLength: 200,
          description:
            'A version identifier for this release. Can be a version number, a commit hash, and so on.',
        }),
        projects: Type.Array(Type.String(), {
          description: 'A list of project slugs that are involved in this release.',
        }),
        ref: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 200,
              description:
                'An optional commit reference. This is useful if a tagged version has been provided.',
            }),
            Type.Null(),
          ]),
        ),
        url: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uri',
              description:
                'A URL that points to the release. For instance, this can be the path to an online interface to the source code, such as a GitHub URL.',
            }),
            Type.Null(),
          ]),
        ),
        dateReleased: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'An optional date that indicates when the release went live.  If not provided the current time is used.',
            }),
            Type.Null(),
          ]),
        ),
        commits: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.String({ maxLength: 64 }),
              repository: Type.Optional(Type.Union([Type.String({ maxLength: 64 }), Type.Null()])),
              message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              author_name: Type.Optional(
                Type.Union([Type.String({ maxLength: 128 }), Type.Null()]),
              ),
              author_email: Type.Optional(
                Type.Union([Type.String({ maxLength: 200 }), Type.Null()]),
              ),
              timestamp: Type.Optional(
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
              ),
              patch_set: Type.Optional(
                Type.Union([
                  Type.Array(
                    Type.Object({
                      path: Type.String({ maxLength: 510 }),
                      type: Type.String({ maxLength: 1 }),
                    }),
                  ),
                  Type.Null(),
                ]),
              ),
            }),
            {
              description:
                'An optional list of commit data to be associated. Very long lists are truncated to the most recent commits.',
            },
          ),
        ),
        status: Type.Optional(
          Type.String({ description: 'The status of the release. Can be `open` or `archived`.' }),
        ),
        owner: Type.Optional(
          Type.String({ description: 'The username of the user to set as the release owner.' }),
        ),
        headCommits: Type.Optional(
          Type.Array(
            Type.Object({
              currentId: Type.String({ maxLength: 64 }),
              repository: Type.String({ maxLength: 64 }),
              previousId: Type.Optional(Type.Union([Type.String({ maxLength: 64 }), Type.Null()])),
            }),
            {
              description:
                '(Deprecated) Use `refs` instead. An optional list of head commits to associate with the release, one per repository.',
            },
          ),
        ),
        refs: Type.Optional(
          Type.Array(
            Type.Object({
              commit: Type.String(),
              repository: Type.String({ maxLength: 200 }),
              previousCommit: Type.Optional(
                Type.Union([Type.String({ maxLength: 64 }), Type.Null()]),
              ),
            }),
            {
              description:
                'An optional list of commit references, one per repository, used to associate commits with the release.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), version: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        project_id: Type.Optional(Type.String()),
        project: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.String(),
          ]),
        ),
        health: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        adoptionStages: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        summaryStatsPeriod: Type.Optional(
          Type.Union([
            Type.Literal('14d'),
            Type.Literal('1d'),
            Type.Literal('1h'),
            Type.Literal('24h'),
            Type.Literal('2d'),
            Type.Literal('30d'),
            Type.Literal('48h'),
            Type.Literal('7d'),
            Type.Literal('90d'),
          ]),
        ),
        healthStatsPeriod: Type.Optional(
          Type.Union([
            Type.Literal('14d'),
            Type.Literal('1d'),
            Type.Literal('1h'),
            Type.Literal('24h'),
            Type.Literal('2d'),
            Type.Literal('30d'),
            Type.Literal('48h'),
            Type.Literal('7d'),
            Type.Literal('90d'),
          ]),
        ),
        sort: Type.Optional(Type.Literal('date')),
        status: Type.Optional(Type.Union([Type.Literal('archived'), Type.Literal('open')])),
        query: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/releases/:version/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), version: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ref: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 200,
              description:
                'An optional commit reference. This is useful if a tagged version has been provided.',
            }),
            Type.Null(),
          ]),
        ),
        url: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uri',
              description:
                'A URL that points to the release. For instance, this can be the path to an online interface to the source code, such as a GitHub URL.',
            }),
            Type.Null(),
          ]),
        ),
        dateReleased: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'An optional date that indicates when the release went live.  If not provided the current time is used.',
            }),
            Type.Null(),
          ]),
        ),
        commits: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.String({ maxLength: 64 }),
              repository: Type.Optional(Type.Union([Type.String({ maxLength: 64 }), Type.Null()])),
              message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              author_name: Type.Optional(
                Type.Union([Type.String({ maxLength: 128 }), Type.Null()]),
              ),
              author_email: Type.Optional(
                Type.Union([Type.String({ maxLength: 200 }), Type.Null()]),
              ),
              timestamp: Type.Optional(
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
              ),
              patch_set: Type.Optional(
                Type.Union([
                  Type.Array(
                    Type.Object({
                      path: Type.String({ maxLength: 510 }),
                      type: Type.String({ maxLength: 1 }),
                    }),
                  ),
                  Type.Null(),
                ]),
              ),
            }),
            {
              description:
                'An optional list of commit data to be associated. Very long lists are truncated to the most recent commits.',
            },
          ),
        ),
        status: Type.Optional(
          Type.String({ description: 'The status of the release. Can be `open` or `archived`.' }),
        ),
        headCommits: Type.Optional(
          Type.Array(
            Type.Object({
              currentId: Type.String({ maxLength: 64 }),
              repository: Type.String({ maxLength: 64 }),
              previousId: Type.Optional(Type.Union([Type.String({ maxLength: 64 }), Type.Null()])),
            }),
            {
              description: 'Deprecated, use `commits`. Head commits to associate with the release.',
            },
          ),
        ),
        refs: Type.Optional(
          Type.Array(
            Type.Object({
              commit: Type.String(),
              repository: Type.String({ maxLength: 200 }),
              previousCommit: Type.Optional(
                Type.Union([Type.String({ maxLength: 64 }), Type.Null()]),
              ),
            }),
            {
              description:
                "An optional way to indicate the start and end commits for each repository included in a release. Head commits must include parameters ``repository`` and ``commit`` (the HEAD SHA). For GitLab repositories, please use the Group name instead of the slug. They can optionally include ``previousCommit`` (the SHA of the HEAD of the previous release), which should be specified if this is the first time you've sent commit data.",
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/releases/:version/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), version: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/commits/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), version: Type.String() }),
    ),
    tbValidator('query', Type.Object({ cursor: Type.Optional(Type.String({ minLength: 1 })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/deploys/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), version: Type.String() }),
    ),
    tbValidator('query', Type.Object({ cursor: Type.Optional(Type.String({ minLength: 1 })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/releases/:version/deploys/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), version: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        environment: Type.String({
          maxLength: 64,
          description: "The environment you're deploying to",
        }),
        name: Type.Optional(
          Type.Union([
            Type.String({ maxLength: 64, description: 'The optional name of the deploy' }),
            Type.Null(),
          ]),
        ),
        url: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uri',
              description: 'The optional URL that points to the deploy',
            }),
            Type.Null(),
          ]),
        ),
        dateStarted: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'An optional date that indicates when the deploy started',
            }),
            Type.Null(),
          ]),
        ),
        dateFinished: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'An optional date that indicates when the deploy ended. If not provided, the current time is used.',
            }),
            Type.Null(),
          ]),
        ),
        projects: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "The optional list of project slugs to create a deploy within. If not provided, deploys are created for all of the release's projects.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/files/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), version: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.Array(Type.String())),
        checksum: Type.Optional(Type.Array(Type.String())),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/releases/:version/files/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), version: Type.String() }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          file: Type.String({
            format: 'uri',
            description: 'The multipart-encoded file contents to upload.',
          }),
          name: Type.Optional(
            Type.String({
              description:
                "The name (full path) the file will be referenced as, e.g. the full web URI of a JavaScript file. Defaults to the uploaded file's name.",
            }),
          ),
          dist: Type.Optional(
            Type.String({
              description: 'The name of the distribution to associate the file with.',
            }),
          ),
          header: Type.Optional(
            Type.Array(Type.String(), {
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/files/:file_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        version: Type.String(),
        file_id: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ download: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/releases/:version/files/:file_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        version: Type.String(),
        file_id: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ maxLength: 200, description: 'The new name (full path) of the file.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/releases/:version/files/:file_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        version: Type.String(),
        file_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/previous-with-commits/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), version: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/replay-count/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        query: Type.String({ minLength: 1 }),
        data_source: Type.Union([
          Type.Literal('errors'),
          Type.Literal('search_issues'),
          Type.Literal('spans'),
        ]),
        environment: Type.Optional(Type.Array(Type.String())),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        statsPeriod: Type.Optional(Type.String()),
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        project_id_or_slug: Type.Optional(Type.Array(Type.String())),
        returnIds: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/replay-selectors/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.Array(Type.String())),
        statsPeriod: Type.Optional(Type.String({ minLength: 1 })),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        projectSlug: Type.Optional(Type.Array(Type.String())),
        sort: Type.Optional(Type.String({ minLength: 1 })),
        sortBy: Type.Optional(Type.String({ minLength: 1 })),
        orderBy: Type.Optional(Type.String({ minLength: 1 })),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        query: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/replays/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        statsPeriod: Type.Optional(Type.String({ minLength: 1 })),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        field: Type.Optional(
          Type.Array(
            Type.Union(
              [
                Type.Literal('activity'),
                Type.Literal('browser'),
                Type.Literal('clicks'),
                Type.Literal('count_dead_clicks'),
                Type.Literal('count_errors'),
                Type.Literal('count_infos'),
                Type.Literal('count_rage_clicks'),
                Type.Literal('count_segments'),
                Type.Literal('count_urls'),
                Type.Literal('count_warnings'),
                Type.Literal('device'),
                Type.Literal('dist'),
                Type.Literal('duration'),
                Type.Literal('environment'),
                Type.Literal('error_ids'),
                Type.Literal('finished_at'),
                Type.Literal('has_viewed'),
                Type.Literal('id'),
                Type.Literal('is_archived'),
                Type.Literal('os'),
                Type.Literal('ota_updates'),
                Type.Literal('platform'),
                Type.Literal('project_id'),
                Type.Literal('releases'),
                Type.Literal('replay_type'),
                Type.Literal('sdk'),
                Type.Literal('segment_names'),
                Type.Literal('started_at'),
                Type.Literal('tags'),
                Type.Literal('trace_ids'),
                Type.Literal('urls'),
                Type.Literal('user'),
              ],
              {
                description:
                  '* `activity`\n* `browser`\n* `clicks`\n* `count_dead_clicks`\n* `count_errors`\n* `count_infos`\n* `count_rage_clicks`\n* `count_segments`\n* `count_urls`\n* `count_warnings`\n* `device`\n* `dist`\n* `duration`\n* `environment`\n* `error_ids`\n* `finished_at`\n* `has_viewed`\n* `id`\n* `is_archived`\n* `os`\n* `ota_updates`\n* `platform`\n* `project_id`\n* `releases`\n* `replay_type`\n* `sdk`\n* `segment_names`\n* `started_at`\n* `tags`\n* `trace_ids`\n* `urls`\n* `user`',
              },
            ),
          ),
        ),
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        projectSlug: Type.Optional(Type.Array(Type.String())),
        environment: Type.Optional(Type.Array(Type.String())),
        sort: Type.Optional(Type.String({ minLength: 1 })),
        sortBy: Type.Optional(Type.String({ minLength: 1 })),
        orderBy: Type.Optional(Type.String({ minLength: 1 })),
        query: Type.Optional(Type.String({ minLength: 1 })),
        queryReferrer: Type.Optional(Type.String({ minLength: 1 })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/replays/:replay_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        replay_id: Type.String({ pattern: '^[0-9a-f]{32}$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        statsPeriod: Type.Optional(Type.String({ minLength: 1 })),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        field: Type.Optional(
          Type.Array(
            Type.Union(
              [
                Type.Literal('activity'),
                Type.Literal('browser'),
                Type.Literal('clicks'),
                Type.Literal('count_dead_clicks'),
                Type.Literal('count_errors'),
                Type.Literal('count_infos'),
                Type.Literal('count_rage_clicks'),
                Type.Literal('count_segments'),
                Type.Literal('count_urls'),
                Type.Literal('count_warnings'),
                Type.Literal('device'),
                Type.Literal('dist'),
                Type.Literal('duration'),
                Type.Literal('environment'),
                Type.Literal('error_ids'),
                Type.Literal('finished_at'),
                Type.Literal('has_viewed'),
                Type.Literal('id'),
                Type.Literal('is_archived'),
                Type.Literal('os'),
                Type.Literal('ota_updates'),
                Type.Literal('platform'),
                Type.Literal('project_id'),
                Type.Literal('releases'),
                Type.Literal('replay_type'),
                Type.Literal('sdk'),
                Type.Literal('segment_names'),
                Type.Literal('started_at'),
                Type.Literal('tags'),
                Type.Literal('trace_ids'),
                Type.Literal('urls'),
                Type.Literal('user'),
              ],
              {
                description:
                  '* `activity`\n* `browser`\n* `clicks`\n* `count_dead_clicks`\n* `count_errors`\n* `count_infos`\n* `count_rage_clicks`\n* `count_segments`\n* `count_urls`\n* `count_warnings`\n* `device`\n* `dist`\n* `duration`\n* `environment`\n* `error_ids`\n* `finished_at`\n* `has_viewed`\n* `id`\n* `is_archived`\n* `os`\n* `ota_updates`\n* `platform`\n* `project_id`\n* `releases`\n* `replay_type`\n* `sdk`\n* `segment_names`\n* `started_at`\n* `tags`\n* `trace_ids`\n* `urls`\n* `user`',
              },
            ),
          ),
        ),
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        projectSlug: Type.Optional(Type.Array(Type.String())),
        environment: Type.Optional(Type.Array(Type.String())),
        sort: Type.Optional(Type.String({ minLength: 1 })),
        sortBy: Type.Optional(Type.String({ minLength: 1 })),
        orderBy: Type.Optional(Type.String({ minLength: 1 })),
        query: Type.Optional(Type.String({ minLength: 1 })),
        queryReferrer: Type.Optional(Type.String({ minLength: 1 })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/repos/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        status: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('deleted')])),
        integration_id: Type.Optional(Type.String()),
        expand: Type.Optional(Type.Array(Type.String())),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/repos/:repo_id/commits/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), repo_id: Type.String() }),
    ),
    tbValidator('query', Type.Object({ cursor: Type.Optional(Type.String({ minLength: 1 })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/repos/settings/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        repositoryIds: Type.Array(Type.Integer(), {
          maxItems: 1000,
          description: 'List of repository IDs to update settings for. Maximum 1000 repositories.',
        }),
        enabledCodeReview: Type.Optional(
          Type.Boolean({ description: 'Whether code review is enabled for these repositories' }),
        ),
        codeReviewTriggers: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('on_new_commit'), Type.Literal('on_ready_for_review')], {
              description:
                'A code review trigger to enable.\n\n* `on_new_commit`\n* `on_ready_for_review`',
            }),
            { description: 'List of triggers for code review' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Groups',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startIndex: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(Type.String({ minLength: 1 })),
        excludedAttributes: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/scim/v2/Groups',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        displayName: Type.String({ description: 'The slug of the team that is shown in the UI.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Groups/:team_id_or_slug',
    tbValidator(
      'param',
      Type.Object({ team_id_or_slug: Type.String(), organization_id_or_slug: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/scim/v2/Groups/:team_id_or_slug',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), team_id_or_slug: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id_or_slug/scim/v2/Groups/:team_id_or_slug',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), team_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        schemas: Type.Array(Type.String(), {
          description:
            'SCIM schema URIs identifying the request format. Must be the PatchOp schema.',
        }),
        Operations: Type.Array(
          Type.Object({
            op: Type.String(),
            value: Type.Optional(Type.Record(Type.String(), Type.Any())),
            path: Type.Optional(Type.String()),
          }),
          {
            description:
              'The list of operations to perform. Valid operations are:\n* Renaming a team:\n```json\n{\n    "Operations": [{\n        "op": "replace",\n        "value": {\n            "id": 23,\n            "displayName": "newName"\n        }\n    }]\n}\n```\n* Adding a member to a team:\n```json\n{\n    "Operations": [{\n        "op": "add",\n        "path": "members",\n        "value": [\n            {\n                "value": 23,\n                "display": "testexample@example.com"\n            }\n        ]\n    }]\n}\n```\n* Removing a member from a team:\n```json\n{\n    "Operations": [{\n        "op": "remove",\n        "path": "members[value eq "23"]"\n    }]\n}\n```\n* Replacing an entire member set of a team:\n```json\n{\n    "Operations": [{\n        "op": "replace",\n        "path": "members",\n        "value": [\n            {\n                "value": 23,\n                "display": "testexample2@sentry.io"\n            },\n            {\n                "value": 24,\n                "display": "testexample3@sentry.io"\n            }\n        ]\n    }]\n}\n```\n',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/ResourceTypes',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/ResourceTypes/:resource_type_name',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), resource_type_name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Schemas/:schema_uri',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), schema_uri: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/ServiceProviderConfig',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Users',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startIndex: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(Type.String({ minLength: 1 })),
        excludedAttributes: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/scim/v2/Users',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        userName: Type.String({ format: 'email', description: 'The SAML field used for email.' }),
        sentryOrgRole: Type.Optional(
          Type.Union(
            [
              Type.Literal('billing'),
              Type.Literal('member'),
              Type.Literal('manager'),
              Type.Literal('admin'),
            ],
            {
              description:
                "The organization role of the member. If unspecified, this will be\n                    set to the organization's default role. The options are:\n\n* `billing` - Can manage payment and compliance details.\n* `member` - Can view and act on events, as well as view most other data within the organization.\n* `manager` - Has full management access to all teams and projects. Can also manage\n        the organization's membership.\n* `admin` - Can edit global integrations, manage projects, and add/remove teams.\n        They automatically assume the Team Admin role for teams they join.\n        Note: This role can no longer be assigned in Business and Enterprise plans. Use `TeamRoles` instead.\n        ",
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Users/:member_id',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), member_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/scim/v2/Users/:member_id',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), member_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id_or_slug/scim/v2/Users/:member_id',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), member_id: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Operations: Type.Array(
          Type.Object({ op: Type.String(), value: Type.Any(), path: Type.Optional(Type.String()) }),
          {
            maxItems: 100,
            description:
              'A list of operations to perform. Currently, the only valid operation is setting\na member\'s `active` attribute to false, after which the member will be permanently deleted.\n```json\n{\n    "Operations": [{\n        "op": "replace",\n        "path": "active",\n        "value": False\n    }]\n}\n```\n',
          },
        ),
        schemas: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'SCIM schema URIs identifying the request format. Must be the PatchOp schema.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/sentry-app-components/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ minLength: 1 })),
        filter: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/sentry-apps/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/sessions/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        field: Type.Array(Type.String()),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        environment: Type.Optional(Type.Array(Type.String())),
        statsPeriod: Type.Optional(Type.String()),
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        interval: Type.Optional(Type.String()),
        groupBy: Type.Optional(Type.Array(Type.String())),
        orderBy: Type.Optional(Type.String()),
        includeTotals: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        includeSeries: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        query: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/shortids/:issue_id/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), issue_id: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        collapse: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('base'),
              Type.Literal('filtered'),
              Type.Literal('lifetime'),
              Type.Literal('stats'),
              Type.Literal('unhandled'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/starred-service-spans/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        service_span: Type.String({
          description: 'The name of the service span to star or unstar.',
        }),
        project_id: Type.Integer({
          minimum: 1,
          description: 'The ID of the project the service span belongs to.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/starred-service-spans/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        service_span: Type.String(),
        project_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/stats-summary/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        field: Type.Union([Type.Literal('sum(quantity)'), Type.Literal('sum(times_seen)')]),
        statsPeriod: Type.Optional(Type.String({ minLength: 1 })),
        interval: Type.Optional(Type.String({ minLength: 1 })),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        project: Type.Optional(Type.Array(Type.Any())),
        category: Type.Optional(
          Type.Union([
            Type.Literal('error'),
            Type.Literal('transaction'),
            Type.Literal('attachment'),
            Type.Literal('replays'),
            Type.Literal('profiles'),
          ]),
        ),
        outcome: Type.Optional(
          Type.Union([
            Type.Literal('accepted'),
            Type.Literal('filtered'),
            Type.Literal('rate_limited'),
            Type.Literal('invalid'),
            Type.Literal('abuse'),
            Type.Literal('client_discard'),
            Type.Literal('cardinality_limited'),
          ]),
        ),
        reason: Type.Optional(Type.String({ minLength: 1 })),
        download: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/stats_v2/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        groupBy: Type.Array(
          Type.Union(
            [
              Type.Literal('outcome'),
              Type.Literal('category'),
              Type.Literal('reason'),
              Type.Literal('project'),
            ],
            { description: '* `outcome`\n* `category`\n* `reason`\n* `project`' },
          ),
        ),
        field: Type.Union([Type.Literal('sum(quantity)'), Type.Literal('sum(times_seen)')]),
        statsPeriod: Type.Optional(Type.String({ minLength: 1 })),
        interval: Type.Optional(Type.String({ minLength: 1 })),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        project: Type.Optional(Type.Array(Type.Any())),
        category: Type.Optional(
          Type.Union([
            Type.Literal('error'),
            Type.Literal('transaction'),
            Type.Literal('attachment'),
            Type.Literal('replay'),
            Type.Literal('profile'),
            Type.Literal('profile_duration'),
            Type.Literal('profile_duration_ui'),
            Type.Literal('profile_chunk'),
            Type.Literal('profile_chunk_ui'),
            Type.Literal('monitor'),
          ]),
        ),
        outcome: Type.Optional(
          Type.Union([
            Type.Literal('accepted'),
            Type.Literal('filtered'),
            Type.Literal('rate_limited'),
            Type.Literal('invalid'),
            Type.Literal('abuse'),
            Type.Literal('client_discard'),
            Type.Literal('cardinality_limited'),
          ]),
        ),
        reason: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/tags/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        environment: Type.Optional(Type.Array(Type.String())),
        statsPeriod: Type.Optional(Type.String()),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        dataset: Type.Optional(
          Type.Union([
            Type.Literal('discover'),
            Type.Literal('events'),
            Type.Literal('replays'),
            Type.Literal('search_issues'),
          ]),
        ),
        use_cache: Type.Optional(Type.Union([Type.Literal('0'), Type.Literal('1')])),
        useFlagsBackend: Type.Optional(Type.Union([Type.Literal('0'), Type.Literal('1')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/teams/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        detailed: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        query: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/teams/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        slug: Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^(?![0-9]+$)[a-z0-9_\\-]+$',
              maxLength: 50,
              description:
                'Uniquely identifies a team and is used for the interface. If not\n        provided, it is automatically generated from the name.',
            }),
            Type.Null(),
          ]),
        ),
        name: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 64,
              description:
                '**`[DEPRECATED]`** The name for the team. If not provided, it is\n        automatically generated from the slug',
              deprecated: true,
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-items/attributes/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        statsPeriod: Type.Optional(Type.String()),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        environment: Type.Optional(Type.Array(Type.String())),
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        dataset: Type.Optional(
          Type.Union([
            Type.Literal('logs'),
            Type.Literal('preprod'),
            Type.Literal('processing_errors'),
            Type.Literal('spans'),
            Type.Literal('tracemetrics'),
          ]),
        ),
        itemType: Type.Optional(
          Type.Union([
            Type.Literal('logs'),
            Type.Literal('preprod'),
            Type.Literal('processing_errors'),
            Type.Literal('spans'),
            Type.Literal('tracemetrics'),
          ]),
        ),
        attributeType: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('array'),
              Type.Literal('boolean'),
              Type.Literal('number'),
              Type.Literal('string'),
            ]),
          ),
        ),
        substringMatch: Type.Optional(Type.String()),
        query: Type.Optional(Type.String()),
        expand: Type.Optional(Type.Array(Type.Literal('context'))),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-items/metrics/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        environment: Type.Optional(Type.Array(Type.String())),
        statsPeriod: Type.Optional(Type.String()),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        query: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('-count'),
            Type.Literal('-lastSeen'),
            Type.Literal('-name'),
            Type.Literal('-type'),
            Type.Literal('-unit'),
            Type.Literal('count'),
            Type.Literal('lastSeen'),
            Type.Literal('name'),
            Type.Literal('type'),
            Type.Literal('unit'),
          ]),
        ),
        expand: Type.Optional(Type.Array(Type.Literal('context'))),
        contextOnly: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-items/stats/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        statsType: Type.Array(
          Type.Literal('attributeDistributions', { description: '* `attributeDistributions`' }),
        ),
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        environment: Type.Optional(Type.Array(Type.String())),
        statsPeriod: Type.Optional(Type.String()),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        query: Type.Optional(Type.String({ minLength: 1 })),
        substringMatch: Type.Optional(Type.String({ minLength: 1 })),
        traceItemsLimit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        itemType: Type.Optional(
          Type.Union([Type.Literal('spans'), Type.Literal('occurrences')], { default: 'spans' }),
        ),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-logs/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        statsPeriod: Type.Optional(Type.String()),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        traceId: Type.Optional(Type.Array(Type.String())),
        replayId: Type.Optional(Type.String()),
        query: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Array(Type.String())),
        timestamp: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-meta/:trace_id/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), trace_id: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        statsPeriod: Type.Optional(Type.String()),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        timestamp: Type.Optional(Type.String()),
        include_uptime: Type.Optional(Type.Union([Type.Literal('0'), Type.Literal('1')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace/:trace_id/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), trace_id: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        statsPeriod: Type.Optional(Type.String()),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        referrer: Type.Optional(Type.String()),
        timestamp: Type.Optional(Type.String()),
        errorId: Type.Optional(Type.String()),
        additional_attributes: Type.Optional(Type.Array(Type.String())),
        include_uptime: Type.Optional(Type.Union([Type.Literal('0'), Type.Literal('1')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/user-teams/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/workflows/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        sortBy: Type.Optional(Type.String()),
        query: Type.Optional(Type.String()),
        id: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        detector: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        type: Type.Optional(Type.Array(Type.Literal('alert'))),
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/workflows/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        id: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        enabled: Type.Boolean({ description: 'Whether to enable or disable the alerts' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/workflows/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ maxLength: 256, description: 'The name of the alert' }),
          id: Type.Optional(Type.String({ description: 'The ID of the existing alert' })),
          enabled: Type.Optional(
            Type.Boolean({
              description: 'Whether the alert is enabled or disabled',
              default: true,
            }),
          ),
          detectorIds: Type.Optional(
            Type.Array(Type.Integer(), {
              description:
                "The IDs of the monitors to connect this alert to. Use 'Fetch an Organization's Monitors' to find the IDs.",
            }),
          ),
          config: Type.Optional(
            Type.Record(Type.String(), Type.Any(), {
              description:
                '\n        Typically the frequency at which the alert will fire, in minutes.\n\n        - `0`: 0 minutes\n        - `5`: 5 minutes\n        - `10`: 10 minutes\n        - `30`: 30 minutes\n        - `60`: 1 hour\n        - `180`: 3 hours\n        - `720`: 12 hours\n        - `1440`: 24 hours\n\n        ```json\n            {\n                "frequency": 60\n            }\n        ```\n        ',
            }),
          ),
          environment: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The name of the environment for the alert to evaluate in',
              }),
              Type.Null(),
            ]),
          ),
          triggers: Type.Optional(
            Type.Object({
              id: Type.Optional(Type.Integer()),
              logicType: Type.Literal('any-short'),
              conditions: Type.Optional(
                Type.Array(
                  Type.Union([
                    Type.Object({
                      id: Type.Optional(Type.Integer()),
                      type: Type.Literal('every_event'),
                      comparison: Type.Boolean(),
                      conditionResult: Type.Any(),
                    }),
                    Type.Object({
                      id: Type.Optional(Type.Integer()),
                      type: Type.Literal('first_seen_event'),
                      comparison: Type.Boolean(),
                      conditionResult: Type.Any(),
                    }),
                    Type.Object({
                      id: Type.Optional(Type.Integer()),
                      type: Type.Literal('issue_resolved_trigger'),
                      comparison: Type.Boolean(),
                      conditionResult: Type.Any(),
                    }),
                    Type.Object({
                      id: Type.Optional(Type.Integer()),
                      type: Type.Literal('reappeared_event'),
                      comparison: Type.Boolean(),
                      conditionResult: Type.Any(),
                    }),
                    Type.Object({
                      id: Type.Optional(Type.Integer()),
                      type: Type.Literal('regression_event'),
                      comparison: Type.Boolean(),
                      conditionResult: Type.Any(),
                    }),
                    Type.Object({
                      id: Type.Optional(Type.Integer()),
                      type: Type.Literal('seer_activity_trigger'),
                      comparison: Type.Array(
                        Type.Union([
                          Type.Literal('rca_completed'),
                          Type.Literal('solution_completed'),
                          Type.Literal('coding_completed'),
                          Type.Literal('pr_ready_for_review'),
                        ]),
                        { minItems: 1, uniqueItems: true },
                      ),
                      conditionResult: Type.Any(),
                    }),
                  ]),
                ),
              ),
            }),
          ),
          actionFilters: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  id: Type.Optional(Type.Integer()),
                  logicType: Type.Union(
                    [
                      Type.Literal('any'),
                      Type.Literal('any-short'),
                      Type.Literal('all'),
                      Type.Literal('none'),
                    ],
                    { description: '* `any`\n* `any-short`\n* `all`\n* `none`' },
                  ),
                  conditions: Type.Optional(
                    Type.Array(
                      Type.Union([
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('age_comparison'),
                          comparison: Type.Object(
                            {
                              comparisonType: Type.Union([
                                Type.Literal('older'),
                                Type.Literal('newer'),
                              ]),
                              value: Type.Integer({ minimum: 0 }),
                              time: Type.Union([
                                Type.Literal('minute'),
                                Type.Literal('hour'),
                                Type.Literal('day'),
                                Type.Literal('week'),
                              ]),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('assigned_to'),
                          comparison: Type.Object(
                            {
                              targetType: Type.Union([
                                Type.Literal('Unassigned'),
                                Type.Literal('Team'),
                                Type.Literal('Member'),
                              ]),
                              targetIdentifier: Type.Optional(
                                Type.Union([Type.Integer(), Type.String()]),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('event_attribute'),
                          comparison: Type.Union([
                            Type.Any(),
                            Type.Object({
                              attribute: Type.Union([
                                Type.Literal('message'),
                                Type.Literal('platform'),
                                Type.Literal('environment'),
                                Type.Literal('type'),
                                Type.Literal('error.handled'),
                                Type.Literal('error.unhandled'),
                                Type.Literal('error.main_thread'),
                                Type.Literal('exception.type'),
                                Type.Literal('exception.value'),
                                Type.Literal('user.id'),
                                Type.Literal('user.email'),
                                Type.Literal('user.username'),
                                Type.Literal('user.ip_address'),
                                Type.Literal('http.method'),
                                Type.Literal('http.url'),
                                Type.Literal('http.status_code'),
                                Type.Literal('sdk.name'),
                                Type.Literal('stacktrace.code'),
                                Type.Literal('stacktrace.module'),
                                Type.Literal('stacktrace.filename'),
                                Type.Literal('stacktrace.abs_path'),
                                Type.Literal('stacktrace.package'),
                                Type.Literal('unreal.crash_type'),
                                Type.Literal('app.in_foreground'),
                                Type.Literal('os.distribution_name'),
                                Type.Literal('os.distribution_version'),
                                Type.Literal('symbolicated_in_app'),
                                Type.Literal('ota_updates.channel'),
                                Type.Literal('ota_updates.runtime_version'),
                                Type.Literal('ota_updates.update_id'),
                              ]),
                              match: Type.Any(),
                              value: Type.String(),
                            }),
                          ]),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('event_frequency_count'),
                          comparison: Type.Object(
                            {
                              interval: Type.Union([
                                Type.Literal('1m'),
                                Type.Literal('5m'),
                                Type.Literal('15m'),
                                Type.Literal('1h'),
                                Type.Literal('1d'),
                                Type.Literal('1w'),
                                Type.Literal('30d'),
                              ]),
                              value: Type.Integer({ minimum: 0 }),
                              filters: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        key: Type.String({ pattern: '^[a-zA-Z0-9_\\.:-]+$' }),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        attribute: Type.Union([
                                          Type.Literal('message'),
                                          Type.Literal('platform'),
                                          Type.Literal('environment'),
                                          Type.Literal('type'),
                                          Type.Literal('error.handled'),
                                          Type.Literal('error.unhandled'),
                                          Type.Literal('error.main_thread'),
                                          Type.Literal('exception.type'),
                                          Type.Literal('exception.value'),
                                          Type.Literal('user.id'),
                                          Type.Literal('user.email'),
                                          Type.Literal('user.username'),
                                          Type.Literal('user.ip_address'),
                                          Type.Literal('http.method'),
                                          Type.Literal('http.url'),
                                          Type.Literal('http.status_code'),
                                          Type.Literal('sdk.name'),
                                          Type.Literal('stacktrace.code'),
                                          Type.Literal('stacktrace.module'),
                                          Type.Literal('stacktrace.filename'),
                                          Type.Literal('stacktrace.abs_path'),
                                          Type.Literal('stacktrace.package'),
                                          Type.Literal('unreal.crash_type'),
                                          Type.Literal('app.in_foreground'),
                                          Type.Literal('os.distribution_name'),
                                          Type.Literal('os.distribution_version'),
                                          Type.Literal('symbolicated_in_app'),
                                          Type.Literal('ota_updates.channel'),
                                          Type.Literal('ota_updates.runtime_version'),
                                          Type.Literal('ota_updates.update_id'),
                                        ]),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                  ]),
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('event_frequency_percent'),
                          comparison: Type.Object(
                            {
                              interval: Type.Union([
                                Type.Literal('1m'),
                                Type.Literal('5m'),
                                Type.Literal('15m'),
                                Type.Literal('1h'),
                                Type.Literal('1d'),
                                Type.Literal('1w'),
                                Type.Literal('30d'),
                              ]),
                              value: Type.Integer({ minimum: 0 }),
                              comparisonInterval: Type.Union([
                                Type.Literal('5m'),
                                Type.Literal('15m'),
                                Type.Literal('1h'),
                                Type.Literal('1d'),
                                Type.Literal('1w'),
                                Type.Literal('30d'),
                              ]),
                              filters: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        key: Type.String({ pattern: '^[a-zA-Z0-9_\\.:-]+$' }),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        attribute: Type.Union([
                                          Type.Literal('message'),
                                          Type.Literal('platform'),
                                          Type.Literal('environment'),
                                          Type.Literal('type'),
                                          Type.Literal('error.handled'),
                                          Type.Literal('error.unhandled'),
                                          Type.Literal('error.main_thread'),
                                          Type.Literal('exception.type'),
                                          Type.Literal('exception.value'),
                                          Type.Literal('user.id'),
                                          Type.Literal('user.email'),
                                          Type.Literal('user.username'),
                                          Type.Literal('user.ip_address'),
                                          Type.Literal('http.method'),
                                          Type.Literal('http.url'),
                                          Type.Literal('http.status_code'),
                                          Type.Literal('sdk.name'),
                                          Type.Literal('stacktrace.code'),
                                          Type.Literal('stacktrace.module'),
                                          Type.Literal('stacktrace.filename'),
                                          Type.Literal('stacktrace.abs_path'),
                                          Type.Literal('stacktrace.package'),
                                          Type.Literal('unreal.crash_type'),
                                          Type.Literal('app.in_foreground'),
                                          Type.Literal('os.distribution_name'),
                                          Type.Literal('os.distribution_version'),
                                          Type.Literal('symbolicated_in_app'),
                                          Type.Literal('ota_updates.channel'),
                                          Type.Literal('ota_updates.runtime_version'),
                                          Type.Literal('ota_updates.update_id'),
                                        ]),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                  ]),
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('event_unique_user_frequency_count'),
                          comparison: Type.Object(
                            {
                              interval: Type.Union([
                                Type.Literal('1m'),
                                Type.Literal('5m'),
                                Type.Literal('15m'),
                                Type.Literal('1h'),
                                Type.Literal('1d'),
                                Type.Literal('1w'),
                                Type.Literal('30d'),
                              ]),
                              value: Type.Integer({ minimum: 0 }),
                              filters: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        key: Type.String({ pattern: '^[a-zA-Z0-9_\\.:-]+$' }),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        attribute: Type.Union([
                                          Type.Literal('message'),
                                          Type.Literal('platform'),
                                          Type.Literal('environment'),
                                          Type.Literal('type'),
                                          Type.Literal('error.handled'),
                                          Type.Literal('error.unhandled'),
                                          Type.Literal('error.main_thread'),
                                          Type.Literal('exception.type'),
                                          Type.Literal('exception.value'),
                                          Type.Literal('user.id'),
                                          Type.Literal('user.email'),
                                          Type.Literal('user.username'),
                                          Type.Literal('user.ip_address'),
                                          Type.Literal('http.method'),
                                          Type.Literal('http.url'),
                                          Type.Literal('http.status_code'),
                                          Type.Literal('sdk.name'),
                                          Type.Literal('stacktrace.code'),
                                          Type.Literal('stacktrace.module'),
                                          Type.Literal('stacktrace.filename'),
                                          Type.Literal('stacktrace.abs_path'),
                                          Type.Literal('stacktrace.package'),
                                          Type.Literal('unreal.crash_type'),
                                          Type.Literal('app.in_foreground'),
                                          Type.Literal('os.distribution_name'),
                                          Type.Literal('os.distribution_version'),
                                          Type.Literal('symbolicated_in_app'),
                                          Type.Literal('ota_updates.channel'),
                                          Type.Literal('ota_updates.runtime_version'),
                                          Type.Literal('ota_updates.update_id'),
                                        ]),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                  ]),
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('event_unique_user_frequency_percent'),
                          comparison: Type.Object(
                            {
                              interval: Type.Union([
                                Type.Literal('1m'),
                                Type.Literal('5m'),
                                Type.Literal('15m'),
                                Type.Literal('1h'),
                                Type.Literal('1d'),
                                Type.Literal('1w'),
                                Type.Literal('30d'),
                              ]),
                              value: Type.Integer({ minimum: 0 }),
                              comparisonInterval: Type.Union([
                                Type.Literal('5m'),
                                Type.Literal('15m'),
                                Type.Literal('1h'),
                                Type.Literal('1d'),
                                Type.Literal('1w'),
                                Type.Literal('30d'),
                              ]),
                              filters: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        key: Type.String({ pattern: '^[a-zA-Z0-9_\\.:-]+$' }),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        attribute: Type.Union([
                                          Type.Literal('message'),
                                          Type.Literal('platform'),
                                          Type.Literal('environment'),
                                          Type.Literal('type'),
                                          Type.Literal('error.handled'),
                                          Type.Literal('error.unhandled'),
                                          Type.Literal('error.main_thread'),
                                          Type.Literal('exception.type'),
                                          Type.Literal('exception.value'),
                                          Type.Literal('user.id'),
                                          Type.Literal('user.email'),
                                          Type.Literal('user.username'),
                                          Type.Literal('user.ip_address'),
                                          Type.Literal('http.method'),
                                          Type.Literal('http.url'),
                                          Type.Literal('http.status_code'),
                                          Type.Literal('sdk.name'),
                                          Type.Literal('stacktrace.code'),
                                          Type.Literal('stacktrace.module'),
                                          Type.Literal('stacktrace.filename'),
                                          Type.Literal('stacktrace.abs_path'),
                                          Type.Literal('stacktrace.package'),
                                          Type.Literal('unreal.crash_type'),
                                          Type.Literal('app.in_foreground'),
                                          Type.Literal('os.distribution_name'),
                                          Type.Literal('os.distribution_version'),
                                          Type.Literal('symbolicated_in_app'),
                                          Type.Literal('ota_updates.channel'),
                                          Type.Literal('ota_updates.runtime_version'),
                                          Type.Literal('ota_updates.update_id'),
                                        ]),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                  ]),
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('issue_category'),
                          comparison: Type.Object(
                            {
                              value: Type.Union([
                                Type.Literal(1),
                                Type.Literal(2),
                                Type.Literal(3),
                                Type.Literal(4),
                                Type.Literal(5),
                                Type.Literal(6),
                                Type.Literal(7),
                                Type.Literal(8),
                                Type.Literal(9),
                                Type.Literal(10),
                                Type.Literal(11),
                                Type.Literal(12),
                                Type.Literal(13),
                                Type.Literal(14),
                                Type.Literal(15),
                                Type.Literal(16),
                                Type.Literal(17),
                                Type.Literal(19),
                              ]),
                              include: Type.Optional(Type.Boolean()),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('issue_occurrences'),
                          comparison: Type.Object(
                            { value: Type.Integer({ minimum: 0 }) },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('issue_priority_deescalating'),
                          comparison: Type.Union([
                            Type.Literal(25),
                            Type.Literal(50),
                            Type.Literal(75),
                          ]),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('issue_priority_greater_or_equal'),
                          comparison: Type.Union([
                            Type.Literal(25),
                            Type.Literal(50),
                            Type.Literal(75),
                          ]),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('issue_type'),
                          comparison: Type.Object(
                            {
                              value: Type.Union([
                                Type.Literal('performance_slow_db_query'),
                                Type.Literal('performance_render_blocking_asset_span'),
                                Type.Literal('performance_n_plus_one_db_queries'),
                                Type.Literal('performance_n_plus_one_db_queries_experimental'),
                                Type.Literal('performance_consecutive_db_queries'),
                                Type.Literal('performance_file_io_main_thread'),
                                Type.Literal('performance_consecutive_http'),
                                Type.Literal('performance_n_plus_one_api_calls'),
                                Type.Literal('performance_n_plus_one_api_calls_experimental'),
                                Type.Literal('performance_m_n_plus_one_db_queries'),
                                Type.Literal('performance_m_n_plus_one_db_queries_experimental'),
                                Type.Literal('performance_uncompressed_assets'),
                                Type.Literal('performance_db_main_thread'),
                                Type.Literal('performance_large_http_payload'),
                                Type.Literal('performance_http_overhead'),
                                Type.Literal('performance_p95_endpoint_regression'),
                                Type.Literal('performance_streamed_spans_exp'),
                                Type.Literal('db_query_injection_vulnerability'),
                                Type.Literal('query_injection_vulnerability'),
                                Type.Literal('profile_file_io_main_thread'),
                                Type.Literal('profile_image_decode_main_thread'),
                                Type.Literal('profile_json_decode_main_thread'),
                                Type.Literal('profile_regex_main_thread'),
                                Type.Literal('profile_frame_drop'),
                                Type.Literal('profile_function_regression'),
                                Type.Literal('llm_detected_experimental'),
                                Type.Literal('llm_detected_experimental_v2'),
                                Type.Literal('ai_detected_http'),
                                Type.Literal('ai_detected_db'),
                                Type.Literal('ai_detected_runtime_performance'),
                                Type.Literal('ai_detected_security'),
                                Type.Literal('ai_detected_code_health'),
                                Type.Literal('ai_detected_general'),
                                Type.Literal('replay_click_rage'),
                                Type.Literal('replay_hydration_error'),
                                Type.Literal('feedback'),
                                Type.Literal('web_vitals'),
                                Type.Literal('issue_stream'),
                                Type.Literal('metric_issue'),
                                Type.Literal('error'),
                                Type.Literal('uptime_domain_failure'),
                                Type.Literal('send-test-notification'),
                                Type.Literal('monitor_check_in_failure'),
                                Type.Literal('sourcemap_configuration'),
                                Type.Literal('low_value_span_configuration'),
                                Type.Literal('preprod_size_analysis'),
                              ]),
                              include: Type.Optional(Type.Boolean()),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('latest_adopted_release'),
                          comparison: Type.Object(
                            {
                              releaseAgeType: Type.Union([
                                Type.Literal('oldest'),
                                Type.Literal('newest'),
                              ]),
                              ageComparison: Type.Union([
                                Type.Literal('older'),
                                Type.Literal('newer'),
                              ]),
                              environment: Type.String(),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('latest_release'),
                          comparison: Type.Boolean(),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('level'),
                          comparison: Type.Object(
                            {
                              level: Type.Union([
                                Type.Literal(0),
                                Type.Literal(10),
                                Type.Literal(20),
                                Type.Literal(30),
                                Type.Literal(40),
                                Type.Literal(50),
                              ]),
                              match: Type.Union([
                                Type.Literal('eq'),
                                Type.Literal('gte'),
                                Type.Literal('lte'),
                              ]),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('percent_sessions_count'),
                          comparison: Type.Object(
                            {
                              interval: Type.Union([
                                Type.Literal('1m'),
                                Type.Literal('5m'),
                                Type.Literal('10m'),
                                Type.Literal('30m'),
                                Type.Literal('1h'),
                              ]),
                              value: Type.Number({ minimum: 0, maximum: 100 }),
                              filters: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        key: Type.String({ pattern: '^[a-zA-Z0-9_\\.:-]+$' }),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        attribute: Type.Union([
                                          Type.Literal('message'),
                                          Type.Literal('platform'),
                                          Type.Literal('environment'),
                                          Type.Literal('type'),
                                          Type.Literal('error.handled'),
                                          Type.Literal('error.unhandled'),
                                          Type.Literal('error.main_thread'),
                                          Type.Literal('exception.type'),
                                          Type.Literal('exception.value'),
                                          Type.Literal('user.id'),
                                          Type.Literal('user.email'),
                                          Type.Literal('user.username'),
                                          Type.Literal('user.ip_address'),
                                          Type.Literal('http.method'),
                                          Type.Literal('http.url'),
                                          Type.Literal('http.status_code'),
                                          Type.Literal('sdk.name'),
                                          Type.Literal('stacktrace.code'),
                                          Type.Literal('stacktrace.module'),
                                          Type.Literal('stacktrace.filename'),
                                          Type.Literal('stacktrace.abs_path'),
                                          Type.Literal('stacktrace.package'),
                                          Type.Literal('unreal.crash_type'),
                                          Type.Literal('app.in_foreground'),
                                          Type.Literal('os.distribution_name'),
                                          Type.Literal('os.distribution_version'),
                                          Type.Literal('symbolicated_in_app'),
                                          Type.Literal('ota_updates.channel'),
                                          Type.Literal('ota_updates.runtime_version'),
                                          Type.Literal('ota_updates.update_id'),
                                        ]),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                  ]),
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('percent_sessions_percent'),
                          comparison: Type.Object(
                            {
                              interval: Type.Union([
                                Type.Literal('1m'),
                                Type.Literal('5m'),
                                Type.Literal('10m'),
                                Type.Literal('30m'),
                                Type.Literal('1h'),
                              ]),
                              value: Type.Number({ minimum: 0 }),
                              comparisonInterval: Type.Union([
                                Type.Literal('5m'),
                                Type.Literal('15m'),
                                Type.Literal('1h'),
                                Type.Literal('1d'),
                                Type.Literal('1w'),
                                Type.Literal('30d'),
                              ]),
                              filters: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        key: Type.String({ pattern: '^[a-zA-Z0-9_\\.:-]+$' }),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        attribute: Type.Union([
                                          Type.Literal('message'),
                                          Type.Literal('platform'),
                                          Type.Literal('environment'),
                                          Type.Literal('type'),
                                          Type.Literal('error.handled'),
                                          Type.Literal('error.unhandled'),
                                          Type.Literal('error.main_thread'),
                                          Type.Literal('exception.type'),
                                          Type.Literal('exception.value'),
                                          Type.Literal('user.id'),
                                          Type.Literal('user.email'),
                                          Type.Literal('user.username'),
                                          Type.Literal('user.ip_address'),
                                          Type.Literal('http.method'),
                                          Type.Literal('http.url'),
                                          Type.Literal('http.status_code'),
                                          Type.Literal('sdk.name'),
                                          Type.Literal('stacktrace.code'),
                                          Type.Literal('stacktrace.module'),
                                          Type.Literal('stacktrace.filename'),
                                          Type.Literal('stacktrace.abs_path'),
                                          Type.Literal('stacktrace.package'),
                                          Type.Literal('unreal.crash_type'),
                                          Type.Literal('app.in_foreground'),
                                          Type.Literal('os.distribution_name'),
                                          Type.Literal('os.distribution_version'),
                                          Type.Literal('symbolicated_in_app'),
                                          Type.Literal('ota_updates.channel'),
                                          Type.Literal('ota_updates.runtime_version'),
                                          Type.Literal('ota_updates.update_id'),
                                        ]),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                  ]),
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('tagged_event'),
                          comparison: Type.Union([
                            Type.Any(),
                            Type.Object({
                              key: Type.String({ pattern: '^[a-zA-Z0-9_\\.:-]+$' }),
                              match: Type.Any(),
                              value: Type.String(),
                            }),
                          ]),
                          conditionResult: Type.Any(),
                        }),
                      ]),
                    ),
                  ),
                  actions: Type.Array(
                    Type.Union([
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('discord'),
                        data: Type.Object(
                          {
                            tags: Type.Optional(
                              Type.String({ description: 'Tags to add to the message' }),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'Schema for Discord action data blob',
                          },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.String(),
                            targetDisplay: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            targetType: Type.Literal('specific'),
                          },
                          {
                            additionalProperties: false,
                            description: 'The configuration schema for a Discord Action',
                          },
                        ),
                        status: Type.Optional(Type.String()),
                        integrationId: Type.String(),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('email'),
                        data: Type.Object(
                          {
                            fallthroughType: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('AllMembers'),
                                  Type.Literal('ActiveMembers'),
                                  Type.Literal('NoOne'),
                                ],
                                {
                                  description:
                                    'The fallthrough type for issue owners email notifications',
                                },
                              ),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description:
                                    "The stringified Sentry User.id or Team.id. Resolve users with the organization members endpoint and teams with the organization teams endpoint. Member IDs, email addresses, team slugs, and 'me' are not accepted. Omit this field when targetType is issue_owners.",
                                }),
                                Type.Null(),
                              ]),
                            ),
                            targetDisplay: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetType: Type.Union([
                              Type.Literal('user'),
                              Type.Literal('team'),
                              Type.Literal('issue_owners'),
                            ]),
                          },
                          {
                            additionalProperties: false,
                            description: 'The configuration schema for an email Action',
                          },
                        ),
                        status: Type.Optional(Type.String()),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('github'),
                        data: Type.Object(
                          {
                            dynamicFormFields: Type.Optional(
                              Type.Array(Type.Object({}), {
                                description: 'Dynamic form fields from customer configuration',
                                default: [],
                              }),
                            ),
                            additionalFields: Type.Object(
                              {
                                repo: Type.String(),
                                labels: Type.Optional(
                                  Type.Union([
                                    Type.Array(Type.String(), { default: [] }),
                                    Type.Null(),
                                  ]),
                                ),
                                assignee: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              },
                              {
                                description:
                                  "Additional fields that aren't part of standard fields",
                              },
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'Schema for GitHub ticket creation action data blob',
                          },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetDisplay: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetType: Type.Optional(Type.Literal('specific')),
                          },
                          { description: 'The configuration schema for a Ticketing Action' },
                        ),
                        status: Type.Optional(Type.String()),
                        integrationId: Type.String(),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('github_enterprise'),
                        data: Type.Object(
                          {
                            dynamicFormFields: Type.Optional(
                              Type.Array(Type.Object({}), {
                                description: 'Dynamic form fields from customer configuration',
                                default: [],
                              }),
                            ),
                            additionalFields: Type.Object(
                              {
                                repo: Type.String(),
                                labels: Type.Optional(
                                  Type.Union([
                                    Type.Array(Type.String(), { default: [] }),
                                    Type.Null(),
                                  ]),
                                ),
                                assignee: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              },
                              {
                                description:
                                  "Additional fields that aren't part of standard fields",
                              },
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'Schema for GitHub ticket creation action data blob',
                          },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetDisplay: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetType: Type.Optional(Type.Literal('specific')),
                          },
                          { description: 'The configuration schema for a Ticketing Action' },
                        ),
                        status: Type.Optional(Type.String()),
                        integrationId: Type.String(),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('jira'),
                        data: Type.Object(
                          {
                            dynamicFormFields: Type.Optional(
                              Type.Array(Type.Object({}), {
                                description: 'Dynamic form fields from customer configuration',
                                default: [],
                              }),
                            ),
                            additionalFields: Type.Optional(
                              Type.Any({
                                description:
                                  "Additional fields that aren't part of standard fields",
                                default: {},
                              }),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'Schema for ticket creation action data blob',
                          },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetDisplay: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetType: Type.Optional(Type.Literal('specific')),
                          },
                          { description: 'The configuration schema for a Ticketing Action' },
                        ),
                        status: Type.Optional(Type.String()),
                        integrationId: Type.String(),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('jira_server'),
                        data: Type.Object(
                          {
                            dynamicFormFields: Type.Optional(
                              Type.Array(Type.Object({}), {
                                description: 'Dynamic form fields from customer configuration',
                                default: [],
                              }),
                            ),
                            additionalFields: Type.Optional(
                              Type.Any({
                                description:
                                  "Additional fields that aren't part of standard fields",
                                default: {},
                              }),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'Schema for ticket creation action data blob',
                          },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetDisplay: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetType: Type.Optional(Type.Literal('specific')),
                          },
                          { description: 'The configuration schema for a Ticketing Action' },
                        ),
                        status: Type.Optional(Type.String()),
                        integrationId: Type.String(),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('msteams'),
                        data: Type.Object(
                          {},
                          {
                            additionalProperties: false,
                            description: 'Schema for MSTeams action data blob',
                          },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.Optional(Type.String()),
                            targetDisplay: Type.String(),
                            targetType: Type.Literal('specific'),
                          },
                          {
                            additionalProperties: false,
                            description: 'The configuration schema for a Messaging Action',
                          },
                        ),
                        status: Type.Optional(Type.String()),
                        integrationId: Type.String(),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('opsgenie'),
                        data: Type.Object(
                          {
                            priority: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('P1'),
                                  Type.Literal('P2'),
                                  Type.Literal('P3'),
                                  Type.Literal('P4'),
                                  Type.Literal('P5'),
                                ],
                                { description: 'The priority of the opsgenie action' },
                              ),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.String(),
                            targetDisplay: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            targetType: Type.Literal('specific'),
                          },
                          {
                            additionalProperties: false,
                            description: 'The configuration schema for a on-call Action',
                          },
                        ),
                        status: Type.Optional(Type.String()),
                        integrationId: Type.String(),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('pagerduty'),
                        data: Type.Object(
                          {
                            priority: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('default'),
                                  Type.Literal('critical'),
                                  Type.Literal('warning'),
                                  Type.Literal('error'),
                                  Type.Literal('info'),
                                ],
                                { description: 'The priority of the pagerduty action' },
                              ),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.String(),
                            targetDisplay: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            targetType: Type.Literal('specific'),
                          },
                          {
                            additionalProperties: false,
                            description: 'The configuration schema for a on-call Action',
                          },
                        ),
                        status: Type.Optional(Type.String()),
                        integrationId: Type.String(),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('seer_workflow'),
                        data: Type.Object({}, { additionalProperties: false }),
                        config: Type.Object({}, { additionalProperties: false }),
                        status: Type.Optional(Type.String()),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('sentry_app'),
                        data: Type.Object(
                          { settings: Type.Optional(Type.Array(Type.Any())) },
                          {
                            additionalProperties: false,
                            description: 'The data schema for a Sentry App Action',
                          },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.String({ pattern: '^[0-9]+$' }),
                            targetDisplay: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            targetType: Type.Literal('sentry_app'),
                          },
                          {
                            additionalProperties: false,
                            description: 'The configuration schema for a Sentry App Action',
                          },
                        ),
                        status: Type.Optional(Type.String()),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('slack'),
                        data: Type.Object(
                          {
                            tags: Type.Optional(
                              Type.String({ description: 'Tags to add to the message' }),
                            ),
                            notes: Type.Optional(
                              Type.String({ description: 'Notes to add to the message' }),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'Schema for Slack action data blob',
                          },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.Optional(Type.String()),
                            targetDisplay: Type.Optional(Type.String()),
                            targetType: Type.Literal('specific'),
                          },
                          {
                            additionalProperties: false,
                            description: 'The configuration schema for a Messaging Action',
                          },
                        ),
                        status: Type.Optional(Type.String()),
                        integrationId: Type.String(),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('slack_staging'),
                        data: Type.Object(
                          {
                            tags: Type.Optional(
                              Type.String({ description: 'Tags to add to the message' }),
                            ),
                            notes: Type.Optional(
                              Type.String({ description: 'Notes to add to the message' }),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'Schema for Slack action data blob',
                          },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.Optional(Type.String()),
                            targetDisplay: Type.Optional(Type.String()),
                            targetType: Type.Literal('specific'),
                          },
                          {
                            additionalProperties: false,
                            description: 'The configuration schema for a Messaging Action',
                          },
                        ),
                        status: Type.Optional(Type.String()),
                        integrationId: Type.String(),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('vsts'),
                        data: Type.Object(
                          {
                            dynamicFormFields: Type.Optional(
                              Type.Array(Type.Object({}), {
                                description: 'Dynamic form fields from customer configuration',
                                default: [],
                              }),
                            ),
                            additionalFields: Type.Optional(
                              Type.Any({
                                description:
                                  "Additional fields that aren't part of standard fields",
                                default: {},
                              }),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'Schema for ticket creation action data blob',
                          },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetDisplay: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetType: Type.Optional(Type.Literal('specific')),
                          },
                          { description: 'The configuration schema for a Ticketing Action' },
                        ),
                        status: Type.Optional(Type.String()),
                        integrationId: Type.String(),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('webhook'),
                        data: Type.Object({}),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.Optional(Type.String()),
                            targetDisplay: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetType: Type.Optional(Type.Union([Type.Null(), Type.Null()])),
                          },
                          { description: 'The configuration schema for Webhook Actions' },
                        ),
                        status: Type.Optional(Type.String()),
                      }),
                    ]),
                  ),
                },
                {
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                },
              ),
              {
                description:
                  'The filters to run before the action will fire and the action(s) to fire.\n\n        `logicType` can be one of `any-short`, `all`, or `none`.\n\n        Below is a basic example. See below for all other options.\n\n        ```json\n            "actionFilters": [\n                {\n                    "logicType": "any",\n                    "conditions": [\n                        {\n                            "type": "level",\n                            "comparison": {\n                                "level": 50,\n                                "match": "eq"\n                            },\n                            "conditionResult": true\n                        }\n                    ],\n                    "actions": [\n                        {\n                            "id": "123",\n                            "type": "email",\n                            "integrationId": null,\n                            "data": {},\n                            "config": {\n                                "targetType": "user",\n                                "targetDisplay": null,\n                                "targetIdentifier": "56789"\n                            },\n                            "status": "active"\n                        }\n                    ]\n                }\n            ]\n        ```\n\n        ## Conditions\n\n        **Issue Age**\n        - `time`: One of `minute`, `hour`, `day`, or `week`.\n        - `value`: A positive integer.\n        - `comparisonType`: One of `older` or `newer`.\n        ```json\n            {\n                "type": "age_comparison",\n                "comparison": {\n                    "time": "minute",\n                    "value": 10,\n                    "comparisonType": "older"\n                },\n                "conditionResult": true\n            }\n\n        ```\n\n        **Issue Assignment**\n        - `targetType`: Who the issue is assigned to\n            - `Unassigned`: Unassigned\n            - `Member`: Assigned to a user\n            - `Team`: Assigned to a team\n        - `targetIdentifier`: The ID of the user or team from the `targetType`. Enter "" if `targetType` is `Unassigned`.\n        ```json\n            {\n                "type": "assigned_to",\n                "comparison": {\n                    "targetType": "Member",\n                    "targetIdentifier": 123456\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Category**\n        - `value`: The issue category to filter to.\n            - `1`: Error issues\n            - `6`: Feedback issues\n            - `10`: Outage issues\n            - `11`: Metric issues\n            - `12`: DB Query issues\n            - `13`: HTTP Client issues\n            - `14`: Front end issues\n            - `15`: Mobile issues\n            - `17`: Preprod issues\n            - `19`: Configuration issues\n        ```json\n            {\n                "type": "issue_category",\n                "comparison": {\n                    "value": 1\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Frequency**\n        - `value`: A positive integer representing how many times the issue has to happen before the alert will fire.\n        ```json\n            {\n                "type": "issue_occurrences",\n                "comparison": {\n                    "value": 10\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **De-escalation**\n        - `comparison`: The priority threshold the issue must de-escalate below.\n            - `75`: High priority\n            - `50`: Medium priority\n            - `25`: Low priority\n        ```json\n            {\n                "type": "issue_priority_deescalating",\n                "comparison": 75,\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Priority**\n        - `comparison`: The priority the issue must be for the alert to fire.\n            - `75`: High priority\n            - `50`: Medium priority\n            - `25`: Low priority\n        ```json\n            {\n                "type": "issue_priority_greater_or_equal",\n                "comparison": 75,\n                "conditionResult": true\n            }\n        ```\n\n        **Number of Users Affected**\n        - `value`: A positive integer representing the number of users that must be affected before the alert will fire.\n        - `filters`: A list of additional sub-filters to evaluate before the alert will fire.\n        - `interval`: The time period in which to evaluate the value. e.g. Number of users affected by an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_unique_user_frequency_count",\n                "comparison": {\n                    "value": 100,\n                    "filters": [{"key": "foo", "match": "eq", "value": "bar"}],\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Number of Events**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value. e.g. Number of events in an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_frequency_count",\n                "comparison": {\n                    "value": 100,\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Percent of Events**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        - `comparisonInterval`: The time period to compare against.\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_frequency_percent",\n                "comparison": {\n                    "value": 100,\n                    "interval": "1h",\n                    "comparisonInterval": "1w"\n                },\n                "conditionResult": true\n            }\n\n        ```\n\n        **Percentage of Sessions Affected Count**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value. e.g. Percentage of sessions affected by an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `10m`: 10 minutes\n            - `30m`: 30 minutes\n            - `1h`: 1 hour\n        ```json\n            {\n                "type": "percent_sessions_count",\n                "comparison": {\n                    "value": 10,\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Percentage of Sessions Affected Percent**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `10m`: 10 minutes\n            - `30m`: 30 minutes\n            - `1h`: 1 hour\n        - `comparisonInterval`: The time period to compare against.\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "percent_sessions_percent",\n                "comparison": {\n                    "value": 10,\n                    "interval": "1h",\n                    "comparisonInterval": "1w"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Event Attribute**\n        The event\'s `attribute` value `match` `value`\n\n        - `attribute`: The event attribute to match on. Valid values are: `message`, `platform`, `environment`, `type`, `error.handled`, `error.unhandled`, `error.main_thread`, `exception.type`, `exception.value`, `user.id`, `user.email`, `user.username`, `user.ip_address`, `http.method`, `http.url`, `http.status_code`, `sdk.name`, `stacktrace.code`, `stacktrace.module`, `stacktrace.filename`, `stacktrace.abs_path`, `stacktrace.package`, `unreal.crash_type`, `app.in_foreground`.\n        - `match`: The comparison operator\n            - `co`: Contains\n            - `nc`: Does not contain\n            - `eq`: Equals\n            - `ne`: Does not equal\n            - `sw`: Starts with\n            - `ew`: Ends with\n            - `is`: Is set\n            - `ns`: Is not set\n        - `value`: A string. Must be omitted when match is `is` or `ns`; required otherwise.\n\n        ```json\n            {\n                "type": "event_attribute",\n                "comparison": {\n                    "match": "co",\n                    "value": "bar",\n                    "attribute": "message"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Tagged Event**\n        The event\'s tags `key` match `value`\n        - `key`: The tag value\n        - `match`: The comparison operator\n            - `co`: Contains\n            - `nc`: Does not contain\n            - `eq`: Equals\n            - `ne`: Does not equal\n            - `sw`: Starts with\n            - `ew`: Ends with\n            - `is`: Is set\n            - `ns`: Is not set\n        - `value`: A string. Must be omitted when match is `is` or `ns`; required otherwise.\n\n        ```json\n            {\n                "type": "tagged_event",\n                "comparison": {\n                    "key": "level",\n                    "match": "eq",\n                    "value": "error"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Latest Release**\n        The event is from the latest release\n\n        ```json\n            {\n                "type": "latest_release",\n                "comparison": true,\n                "conditionResult": true\n            }\n        ```\n\n        **Release Age**\n        ```json\n            {\n                "type": "latest_adopted_release",\n                "comparison": {\n                    "environment": "production",\n                    "ageComparison": "older",\n                    "releaseAgeType": "oldest"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Event Level**\n        The event\'s level is `match` `level`\n        - `match`: The comparison operator\n            - `eq`: Equal\n            - `gte`: Greater than or equal\n            - `lte`: Less than or equal\n        - `level`: The event level\n            - `50`: Fatal\n            - `40`: Error\n            - `30`: Warning\n            - `20`: Info\n            - `10`: Debug\n            - `0`: Sample\n\n        ```json\n            {\n                "type": "level",\n                "comparison": {\n                    "level": 50,\n                    "match": "eq"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        ## Actions\n        A list of actions that take place when all required conditions and filters for the alert are met. See below for a list of possible actions.\n\n\n        **Notify on Preferred Channel**\n        - `data`: A dictionary with the fallthrough type option when choosing to notify Suggested Assignees. Leave empty if notifying a user or team.\n            - `fallthroughType`\n                - `ActiveMembers`\n                - `AllMembers`\n                - `NoOne`\n        - `config`: A dictionary with the configuration options for notification.\n            - `targetType`: The type of recipient to notify\n                - `user`: User\n                - `team`: Team\n                - `issue_owners`: Suggested Assignees\n            - `targetDisplay`: null\n            - `targetIdentifier`: The id of the user or team to notify. Leave null for Suggested Assignees.\n\n        ```json\n            {\n                "type":"email",\n                "integrationId":null,\n                "data":{},\n                "config":{\n                    "targetType":"user",\n                    "targetDisplay":null,\n                    "targetIdentifier":"232692"\n                },\n                "status":"active"\n            },\n            {\n                "type":"email",\n                "integrationId":null,\n                "data":{\n                    "fallthroughType":"ActiveMembers"\n                },\n                "config":{\n                    "targetType":"issue_owners",\n                    "targetDisplay":null,\n                    "targetIdentifier":""}\n                ,\n                "status":"active"\n            }\n        ```\n        **Notify on Slack**\n        - `targetDisplay`: The name of the channel to notify in.\n        `integrationId`: The stringified ID of the integration.\n\n        ```json\n            {\n                "type":"slack",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"",\n                    "targetDisplay":"notify-errors"\n                },\n                "integrationId":"1",\n                "data":{},\n                "status":"active"\n            }\n        ```\n\n        **Notify on PagerDuty**\n        - `targetDisplay`: The name of the service to create the ticket in.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["priority"]`: The severity level for the notification.\n\n        ```json\n            {\n                "type":"pagerduty",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"123456",\n                    "targetDisplay":"Error Service"\n                    },\n                "integrationId":"2345",\n                "data":{\n                    "priority":"default"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on Discord**\n        - `targetDisplay`: The name of the service to create the ticket in.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["tags"]`: Comma separated list of tags to add to the notification.\n\n        ```json\n            {\n                "type":"discord",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"12345",\n                    "targetDisplay":""\n                    },\n                "integrationId":"1234",\n                "data":{\n                    "tags":"transaction,environment"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on MSTeams**\n        - `targetIdentifier` - The integration ID associated with the Microsoft Teams team.\n        - `targetDisplay` - The name of the channel to send the notification to.\n        - `integrationId`: The stringified ID of the integration.\n        ```json\n            {\n                "type":"msteams",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"19:a4b3kghaghgkjah357y6847@thread.skype",\n                    "targetDisplay":"notify-errors"\n                },\n                "integrationId":"1",\n                "data":{},\n                "status":"active"\n            }\n        ```\n\n        **Notify on OpsGenie**\n        - `targetDisplay`: The name of the Opsgenie team.\n        - `targetIdentifier`: The ID of the Opsgenie team to send the notification to.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["priority"]`: The priority level for the notification.\n\n        ```json\n            {\n                "type":"opsgenie",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"123456-Error-Service",\n                    "targetDisplay":"Error Service"\n                    },\n                "integrationId":"2345",\n                "data":{\n                    "priority":"P3"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on Azure DevOps**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"vsts",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a Jira ticket**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"jira",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a Jira Server ticket**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"jira_server",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a GitHub issue**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"github",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{\n                  "additional_fields": {\n                      "assignee": "",\n                      "integration": "2345",\n                      "labels": [],\n                      "repo": "example-repo",\n                  },\n                  "dynamic_form_fields": [\n                      {\n                        "choices": [["YourOrg/example-repo", "example-repo"]],\n                        "default": "YourOrg/example-repo",\n                        "label": "GitHub Repository",\n                        "name": "repo",\n                        "required": true\n                        "type": "select",\n                        "updatesForm": true,\n                        "url": "/extensions/github/search/example-repo/1234567/",\n                      },\n                  ],\n                },\n                "status":"active"\n            }\n        ```\n        ',
              },
            ),
          ),
          owner: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
              }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/workflows/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        id: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        project: Type.Optional(
          Type.Array(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/workflows/:workflow_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        workflow_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/workflows/:workflow_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        workflow_id: Codec(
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
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ maxLength: 256, description: 'The name of the alert' }),
          id: Type.Optional(Type.String({ description: 'The ID of the existing alert' })),
          enabled: Type.Optional(
            Type.Boolean({
              description: 'Whether the alert is enabled or disabled',
              default: true,
            }),
          ),
          detectorIds: Type.Optional(
            Type.Array(Type.Integer(), {
              description:
                "The IDs of the monitors to connect this alert to. Use 'Fetch an Organization's Monitors' to find the IDs.",
            }),
          ),
          config: Type.Optional(
            Type.Record(Type.String(), Type.Any(), {
              description:
                '\n        Typically the frequency at which the alert will fire, in minutes.\n\n        - `0`: 0 minutes\n        - `5`: 5 minutes\n        - `10`: 10 minutes\n        - `30`: 30 minutes\n        - `60`: 1 hour\n        - `180`: 3 hours\n        - `720`: 12 hours\n        - `1440`: 24 hours\n\n        ```json\n            {\n                "frequency": 60\n            }\n        ```\n        ',
            }),
          ),
          environment: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The name of the environment for the alert to evaluate in',
              }),
              Type.Null(),
            ]),
          ),
          triggers: Type.Optional(
            Type.Object({
              id: Type.Optional(Type.Integer()),
              logicType: Type.Literal('any-short'),
              conditions: Type.Optional(
                Type.Array(
                  Type.Union([
                    Type.Object({
                      id: Type.Optional(Type.Integer()),
                      type: Type.Literal('every_event'),
                      comparison: Type.Boolean(),
                      conditionResult: Type.Any(),
                    }),
                    Type.Object({
                      id: Type.Optional(Type.Integer()),
                      type: Type.Literal('first_seen_event'),
                      comparison: Type.Boolean(),
                      conditionResult: Type.Any(),
                    }),
                    Type.Object({
                      id: Type.Optional(Type.Integer()),
                      type: Type.Literal('issue_resolved_trigger'),
                      comparison: Type.Boolean(),
                      conditionResult: Type.Any(),
                    }),
                    Type.Object({
                      id: Type.Optional(Type.Integer()),
                      type: Type.Literal('reappeared_event'),
                      comparison: Type.Boolean(),
                      conditionResult: Type.Any(),
                    }),
                    Type.Object({
                      id: Type.Optional(Type.Integer()),
                      type: Type.Literal('regression_event'),
                      comparison: Type.Boolean(),
                      conditionResult: Type.Any(),
                    }),
                    Type.Object({
                      id: Type.Optional(Type.Integer()),
                      type: Type.Literal('seer_activity_trigger'),
                      comparison: Type.Array(
                        Type.Union([
                          Type.Literal('rca_completed'),
                          Type.Literal('solution_completed'),
                          Type.Literal('coding_completed'),
                          Type.Literal('pr_ready_for_review'),
                        ]),
                        { minItems: 1, uniqueItems: true },
                      ),
                      conditionResult: Type.Any(),
                    }),
                  ]),
                ),
              ),
            }),
          ),
          actionFilters: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  id: Type.Optional(Type.Integer()),
                  logicType: Type.Union(
                    [
                      Type.Literal('any'),
                      Type.Literal('any-short'),
                      Type.Literal('all'),
                      Type.Literal('none'),
                    ],
                    { description: '* `any`\n* `any-short`\n* `all`\n* `none`' },
                  ),
                  conditions: Type.Optional(
                    Type.Array(
                      Type.Union([
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('age_comparison'),
                          comparison: Type.Object(
                            {
                              comparisonType: Type.Union([
                                Type.Literal('older'),
                                Type.Literal('newer'),
                              ]),
                              value: Type.Integer({ minimum: 0 }),
                              time: Type.Union([
                                Type.Literal('minute'),
                                Type.Literal('hour'),
                                Type.Literal('day'),
                                Type.Literal('week'),
                              ]),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('assigned_to'),
                          comparison: Type.Object(
                            {
                              targetType: Type.Union([
                                Type.Literal('Unassigned'),
                                Type.Literal('Team'),
                                Type.Literal('Member'),
                              ]),
                              targetIdentifier: Type.Optional(
                                Type.Union([Type.Integer(), Type.String()]),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('event_attribute'),
                          comparison: Type.Union([
                            Type.Any(),
                            Type.Object({
                              attribute: Type.Union([
                                Type.Literal('message'),
                                Type.Literal('platform'),
                                Type.Literal('environment'),
                                Type.Literal('type'),
                                Type.Literal('error.handled'),
                                Type.Literal('error.unhandled'),
                                Type.Literal('error.main_thread'),
                                Type.Literal('exception.type'),
                                Type.Literal('exception.value'),
                                Type.Literal('user.id'),
                                Type.Literal('user.email'),
                                Type.Literal('user.username'),
                                Type.Literal('user.ip_address'),
                                Type.Literal('http.method'),
                                Type.Literal('http.url'),
                                Type.Literal('http.status_code'),
                                Type.Literal('sdk.name'),
                                Type.Literal('stacktrace.code'),
                                Type.Literal('stacktrace.module'),
                                Type.Literal('stacktrace.filename'),
                                Type.Literal('stacktrace.abs_path'),
                                Type.Literal('stacktrace.package'),
                                Type.Literal('unreal.crash_type'),
                                Type.Literal('app.in_foreground'),
                                Type.Literal('os.distribution_name'),
                                Type.Literal('os.distribution_version'),
                                Type.Literal('symbolicated_in_app'),
                                Type.Literal('ota_updates.channel'),
                                Type.Literal('ota_updates.runtime_version'),
                                Type.Literal('ota_updates.update_id'),
                              ]),
                              match: Type.Any(),
                              value: Type.String(),
                            }),
                          ]),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('event_frequency_count'),
                          comparison: Type.Object(
                            {
                              interval: Type.Union([
                                Type.Literal('1m'),
                                Type.Literal('5m'),
                                Type.Literal('15m'),
                                Type.Literal('1h'),
                                Type.Literal('1d'),
                                Type.Literal('1w'),
                                Type.Literal('30d'),
                              ]),
                              value: Type.Integer({ minimum: 0 }),
                              filters: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        key: Type.String({ pattern: '^[a-zA-Z0-9_\\.:-]+$' }),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        attribute: Type.Union([
                                          Type.Literal('message'),
                                          Type.Literal('platform'),
                                          Type.Literal('environment'),
                                          Type.Literal('type'),
                                          Type.Literal('error.handled'),
                                          Type.Literal('error.unhandled'),
                                          Type.Literal('error.main_thread'),
                                          Type.Literal('exception.type'),
                                          Type.Literal('exception.value'),
                                          Type.Literal('user.id'),
                                          Type.Literal('user.email'),
                                          Type.Literal('user.username'),
                                          Type.Literal('user.ip_address'),
                                          Type.Literal('http.method'),
                                          Type.Literal('http.url'),
                                          Type.Literal('http.status_code'),
                                          Type.Literal('sdk.name'),
                                          Type.Literal('stacktrace.code'),
                                          Type.Literal('stacktrace.module'),
                                          Type.Literal('stacktrace.filename'),
                                          Type.Literal('stacktrace.abs_path'),
                                          Type.Literal('stacktrace.package'),
                                          Type.Literal('unreal.crash_type'),
                                          Type.Literal('app.in_foreground'),
                                          Type.Literal('os.distribution_name'),
                                          Type.Literal('os.distribution_version'),
                                          Type.Literal('symbolicated_in_app'),
                                          Type.Literal('ota_updates.channel'),
                                          Type.Literal('ota_updates.runtime_version'),
                                          Type.Literal('ota_updates.update_id'),
                                        ]),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                  ]),
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('event_frequency_percent'),
                          comparison: Type.Object(
                            {
                              interval: Type.Union([
                                Type.Literal('1m'),
                                Type.Literal('5m'),
                                Type.Literal('15m'),
                                Type.Literal('1h'),
                                Type.Literal('1d'),
                                Type.Literal('1w'),
                                Type.Literal('30d'),
                              ]),
                              value: Type.Integer({ minimum: 0 }),
                              comparisonInterval: Type.Union([
                                Type.Literal('5m'),
                                Type.Literal('15m'),
                                Type.Literal('1h'),
                                Type.Literal('1d'),
                                Type.Literal('1w'),
                                Type.Literal('30d'),
                              ]),
                              filters: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        key: Type.String({ pattern: '^[a-zA-Z0-9_\\.:-]+$' }),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        attribute: Type.Union([
                                          Type.Literal('message'),
                                          Type.Literal('platform'),
                                          Type.Literal('environment'),
                                          Type.Literal('type'),
                                          Type.Literal('error.handled'),
                                          Type.Literal('error.unhandled'),
                                          Type.Literal('error.main_thread'),
                                          Type.Literal('exception.type'),
                                          Type.Literal('exception.value'),
                                          Type.Literal('user.id'),
                                          Type.Literal('user.email'),
                                          Type.Literal('user.username'),
                                          Type.Literal('user.ip_address'),
                                          Type.Literal('http.method'),
                                          Type.Literal('http.url'),
                                          Type.Literal('http.status_code'),
                                          Type.Literal('sdk.name'),
                                          Type.Literal('stacktrace.code'),
                                          Type.Literal('stacktrace.module'),
                                          Type.Literal('stacktrace.filename'),
                                          Type.Literal('stacktrace.abs_path'),
                                          Type.Literal('stacktrace.package'),
                                          Type.Literal('unreal.crash_type'),
                                          Type.Literal('app.in_foreground'),
                                          Type.Literal('os.distribution_name'),
                                          Type.Literal('os.distribution_version'),
                                          Type.Literal('symbolicated_in_app'),
                                          Type.Literal('ota_updates.channel'),
                                          Type.Literal('ota_updates.runtime_version'),
                                          Type.Literal('ota_updates.update_id'),
                                        ]),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                  ]),
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('event_unique_user_frequency_count'),
                          comparison: Type.Object(
                            {
                              interval: Type.Union([
                                Type.Literal('1m'),
                                Type.Literal('5m'),
                                Type.Literal('15m'),
                                Type.Literal('1h'),
                                Type.Literal('1d'),
                                Type.Literal('1w'),
                                Type.Literal('30d'),
                              ]),
                              value: Type.Integer({ minimum: 0 }),
                              filters: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        key: Type.String({ pattern: '^[a-zA-Z0-9_\\.:-]+$' }),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        attribute: Type.Union([
                                          Type.Literal('message'),
                                          Type.Literal('platform'),
                                          Type.Literal('environment'),
                                          Type.Literal('type'),
                                          Type.Literal('error.handled'),
                                          Type.Literal('error.unhandled'),
                                          Type.Literal('error.main_thread'),
                                          Type.Literal('exception.type'),
                                          Type.Literal('exception.value'),
                                          Type.Literal('user.id'),
                                          Type.Literal('user.email'),
                                          Type.Literal('user.username'),
                                          Type.Literal('user.ip_address'),
                                          Type.Literal('http.method'),
                                          Type.Literal('http.url'),
                                          Type.Literal('http.status_code'),
                                          Type.Literal('sdk.name'),
                                          Type.Literal('stacktrace.code'),
                                          Type.Literal('stacktrace.module'),
                                          Type.Literal('stacktrace.filename'),
                                          Type.Literal('stacktrace.abs_path'),
                                          Type.Literal('stacktrace.package'),
                                          Type.Literal('unreal.crash_type'),
                                          Type.Literal('app.in_foreground'),
                                          Type.Literal('os.distribution_name'),
                                          Type.Literal('os.distribution_version'),
                                          Type.Literal('symbolicated_in_app'),
                                          Type.Literal('ota_updates.channel'),
                                          Type.Literal('ota_updates.runtime_version'),
                                          Type.Literal('ota_updates.update_id'),
                                        ]),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                  ]),
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('event_unique_user_frequency_percent'),
                          comparison: Type.Object(
                            {
                              interval: Type.Union([
                                Type.Literal('1m'),
                                Type.Literal('5m'),
                                Type.Literal('15m'),
                                Type.Literal('1h'),
                                Type.Literal('1d'),
                                Type.Literal('1w'),
                                Type.Literal('30d'),
                              ]),
                              value: Type.Integer({ minimum: 0 }),
                              comparisonInterval: Type.Union([
                                Type.Literal('5m'),
                                Type.Literal('15m'),
                                Type.Literal('1h'),
                                Type.Literal('1d'),
                                Type.Literal('1w'),
                                Type.Literal('30d'),
                              ]),
                              filters: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        key: Type.String({ pattern: '^[a-zA-Z0-9_\\.:-]+$' }),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        attribute: Type.Union([
                                          Type.Literal('message'),
                                          Type.Literal('platform'),
                                          Type.Literal('environment'),
                                          Type.Literal('type'),
                                          Type.Literal('error.handled'),
                                          Type.Literal('error.unhandled'),
                                          Type.Literal('error.main_thread'),
                                          Type.Literal('exception.type'),
                                          Type.Literal('exception.value'),
                                          Type.Literal('user.id'),
                                          Type.Literal('user.email'),
                                          Type.Literal('user.username'),
                                          Type.Literal('user.ip_address'),
                                          Type.Literal('http.method'),
                                          Type.Literal('http.url'),
                                          Type.Literal('http.status_code'),
                                          Type.Literal('sdk.name'),
                                          Type.Literal('stacktrace.code'),
                                          Type.Literal('stacktrace.module'),
                                          Type.Literal('stacktrace.filename'),
                                          Type.Literal('stacktrace.abs_path'),
                                          Type.Literal('stacktrace.package'),
                                          Type.Literal('unreal.crash_type'),
                                          Type.Literal('app.in_foreground'),
                                          Type.Literal('os.distribution_name'),
                                          Type.Literal('os.distribution_version'),
                                          Type.Literal('symbolicated_in_app'),
                                          Type.Literal('ota_updates.channel'),
                                          Type.Literal('ota_updates.runtime_version'),
                                          Type.Literal('ota_updates.update_id'),
                                        ]),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                  ]),
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('issue_category'),
                          comparison: Type.Object(
                            {
                              value: Type.Union([
                                Type.Literal(1),
                                Type.Literal(2),
                                Type.Literal(3),
                                Type.Literal(4),
                                Type.Literal(5),
                                Type.Literal(6),
                                Type.Literal(7),
                                Type.Literal(8),
                                Type.Literal(9),
                                Type.Literal(10),
                                Type.Literal(11),
                                Type.Literal(12),
                                Type.Literal(13),
                                Type.Literal(14),
                                Type.Literal(15),
                                Type.Literal(16),
                                Type.Literal(17),
                                Type.Literal(19),
                              ]),
                              include: Type.Optional(Type.Boolean()),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('issue_occurrences'),
                          comparison: Type.Object(
                            { value: Type.Integer({ minimum: 0 }) },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('issue_priority_deescalating'),
                          comparison: Type.Union([
                            Type.Literal(25),
                            Type.Literal(50),
                            Type.Literal(75),
                          ]),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('issue_priority_greater_or_equal'),
                          comparison: Type.Union([
                            Type.Literal(25),
                            Type.Literal(50),
                            Type.Literal(75),
                          ]),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('issue_type'),
                          comparison: Type.Object(
                            {
                              value: Type.Union([
                                Type.Literal('performance_slow_db_query'),
                                Type.Literal('performance_render_blocking_asset_span'),
                                Type.Literal('performance_n_plus_one_db_queries'),
                                Type.Literal('performance_n_plus_one_db_queries_experimental'),
                                Type.Literal('performance_consecutive_db_queries'),
                                Type.Literal('performance_file_io_main_thread'),
                                Type.Literal('performance_consecutive_http'),
                                Type.Literal('performance_n_plus_one_api_calls'),
                                Type.Literal('performance_n_plus_one_api_calls_experimental'),
                                Type.Literal('performance_m_n_plus_one_db_queries'),
                                Type.Literal('performance_m_n_plus_one_db_queries_experimental'),
                                Type.Literal('performance_uncompressed_assets'),
                                Type.Literal('performance_db_main_thread'),
                                Type.Literal('performance_large_http_payload'),
                                Type.Literal('performance_http_overhead'),
                                Type.Literal('performance_p95_endpoint_regression'),
                                Type.Literal('performance_streamed_spans_exp'),
                                Type.Literal('db_query_injection_vulnerability'),
                                Type.Literal('query_injection_vulnerability'),
                                Type.Literal('profile_file_io_main_thread'),
                                Type.Literal('profile_image_decode_main_thread'),
                                Type.Literal('profile_json_decode_main_thread'),
                                Type.Literal('profile_regex_main_thread'),
                                Type.Literal('profile_frame_drop'),
                                Type.Literal('profile_function_regression'),
                                Type.Literal('llm_detected_experimental'),
                                Type.Literal('llm_detected_experimental_v2'),
                                Type.Literal('ai_detected_http'),
                                Type.Literal('ai_detected_db'),
                                Type.Literal('ai_detected_runtime_performance'),
                                Type.Literal('ai_detected_security'),
                                Type.Literal('ai_detected_code_health'),
                                Type.Literal('ai_detected_general'),
                                Type.Literal('replay_click_rage'),
                                Type.Literal('replay_hydration_error'),
                                Type.Literal('feedback'),
                                Type.Literal('web_vitals'),
                                Type.Literal('issue_stream'),
                                Type.Literal('metric_issue'),
                                Type.Literal('error'),
                                Type.Literal('uptime_domain_failure'),
                                Type.Literal('send-test-notification'),
                                Type.Literal('monitor_check_in_failure'),
                                Type.Literal('sourcemap_configuration'),
                                Type.Literal('low_value_span_configuration'),
                                Type.Literal('preprod_size_analysis'),
                              ]),
                              include: Type.Optional(Type.Boolean()),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('latest_adopted_release'),
                          comparison: Type.Object(
                            {
                              releaseAgeType: Type.Union([
                                Type.Literal('oldest'),
                                Type.Literal('newest'),
                              ]),
                              ageComparison: Type.Union([
                                Type.Literal('older'),
                                Type.Literal('newer'),
                              ]),
                              environment: Type.String(),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('latest_release'),
                          comparison: Type.Boolean(),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('level'),
                          comparison: Type.Object(
                            {
                              level: Type.Union([
                                Type.Literal(0),
                                Type.Literal(10),
                                Type.Literal(20),
                                Type.Literal(30),
                                Type.Literal(40),
                                Type.Literal(50),
                              ]),
                              match: Type.Union([
                                Type.Literal('eq'),
                                Type.Literal('gte'),
                                Type.Literal('lte'),
                              ]),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('percent_sessions_count'),
                          comparison: Type.Object(
                            {
                              interval: Type.Union([
                                Type.Literal('1m'),
                                Type.Literal('5m'),
                                Type.Literal('10m'),
                                Type.Literal('30m'),
                                Type.Literal('1h'),
                              ]),
                              value: Type.Number({ minimum: 0, maximum: 100 }),
                              filters: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        key: Type.String({ pattern: '^[a-zA-Z0-9_\\.:-]+$' }),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        attribute: Type.Union([
                                          Type.Literal('message'),
                                          Type.Literal('platform'),
                                          Type.Literal('environment'),
                                          Type.Literal('type'),
                                          Type.Literal('error.handled'),
                                          Type.Literal('error.unhandled'),
                                          Type.Literal('error.main_thread'),
                                          Type.Literal('exception.type'),
                                          Type.Literal('exception.value'),
                                          Type.Literal('user.id'),
                                          Type.Literal('user.email'),
                                          Type.Literal('user.username'),
                                          Type.Literal('user.ip_address'),
                                          Type.Literal('http.method'),
                                          Type.Literal('http.url'),
                                          Type.Literal('http.status_code'),
                                          Type.Literal('sdk.name'),
                                          Type.Literal('stacktrace.code'),
                                          Type.Literal('stacktrace.module'),
                                          Type.Literal('stacktrace.filename'),
                                          Type.Literal('stacktrace.abs_path'),
                                          Type.Literal('stacktrace.package'),
                                          Type.Literal('unreal.crash_type'),
                                          Type.Literal('app.in_foreground'),
                                          Type.Literal('os.distribution_name'),
                                          Type.Literal('os.distribution_version'),
                                          Type.Literal('symbolicated_in_app'),
                                          Type.Literal('ota_updates.channel'),
                                          Type.Literal('ota_updates.runtime_version'),
                                          Type.Literal('ota_updates.update_id'),
                                        ]),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                  ]),
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('percent_sessions_percent'),
                          comparison: Type.Object(
                            {
                              interval: Type.Union([
                                Type.Literal('1m'),
                                Type.Literal('5m'),
                                Type.Literal('10m'),
                                Type.Literal('30m'),
                                Type.Literal('1h'),
                              ]),
                              value: Type.Number({ minimum: 0 }),
                              comparisonInterval: Type.Union([
                                Type.Literal('5m'),
                                Type.Literal('15m'),
                                Type.Literal('1h'),
                                Type.Literal('1d'),
                                Type.Literal('1w'),
                                Type.Literal('30d'),
                              ]),
                              filters: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        key: Type.String({ pattern: '^[a-zA-Z0-9_\\.:-]+$' }),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                    Type.Union([
                                      Type.Any(),
                                      Type.Object({
                                        attribute: Type.Union([
                                          Type.Literal('message'),
                                          Type.Literal('platform'),
                                          Type.Literal('environment'),
                                          Type.Literal('type'),
                                          Type.Literal('error.handled'),
                                          Type.Literal('error.unhandled'),
                                          Type.Literal('error.main_thread'),
                                          Type.Literal('exception.type'),
                                          Type.Literal('exception.value'),
                                          Type.Literal('user.id'),
                                          Type.Literal('user.email'),
                                          Type.Literal('user.username'),
                                          Type.Literal('user.ip_address'),
                                          Type.Literal('http.method'),
                                          Type.Literal('http.url'),
                                          Type.Literal('http.status_code'),
                                          Type.Literal('sdk.name'),
                                          Type.Literal('stacktrace.code'),
                                          Type.Literal('stacktrace.module'),
                                          Type.Literal('stacktrace.filename'),
                                          Type.Literal('stacktrace.abs_path'),
                                          Type.Literal('stacktrace.package'),
                                          Type.Literal('unreal.crash_type'),
                                          Type.Literal('app.in_foreground'),
                                          Type.Literal('os.distribution_name'),
                                          Type.Literal('os.distribution_version'),
                                          Type.Literal('symbolicated_in_app'),
                                          Type.Literal('ota_updates.channel'),
                                          Type.Literal('ota_updates.runtime_version'),
                                          Type.Literal('ota_updates.update_id'),
                                        ]),
                                        match: Type.Any(),
                                        value: Type.String(),
                                      }),
                                    ]),
                                  ]),
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          conditionResult: Type.Any(),
                        }),
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          type: Type.Literal('tagged_event'),
                          comparison: Type.Union([
                            Type.Any(),
                            Type.Object({
                              key: Type.String({ pattern: '^[a-zA-Z0-9_\\.:-]+$' }),
                              match: Type.Any(),
                              value: Type.String(),
                            }),
                          ]),
                          conditionResult: Type.Any(),
                        }),
                      ]),
                    ),
                  ),
                  actions: Type.Array(
                    Type.Union([
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('discord'),
                        data: Type.Object(
                          {
                            tags: Type.Optional(
                              Type.String({ description: 'Tags to add to the message' }),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'Schema for Discord action data blob',
                          },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.String(),
                            targetDisplay: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            targetType: Type.Literal('specific'),
                          },
                          {
                            additionalProperties: false,
                            description: 'The configuration schema for a Discord Action',
                          },
                        ),
                        status: Type.Optional(Type.String()),
                        integrationId: Type.String(),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('email'),
                        data: Type.Object(
                          {
                            fallthroughType: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('AllMembers'),
                                  Type.Literal('ActiveMembers'),
                                  Type.Literal('NoOne'),
                                ],
                                {
                                  description:
                                    'The fallthrough type for issue owners email notifications',
                                },
                              ),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description:
                                    "The stringified Sentry User.id or Team.id. Resolve users with the organization members endpoint and teams with the organization teams endpoint. Member IDs, email addresses, team slugs, and 'me' are not accepted. Omit this field when targetType is issue_owners.",
                                }),
                                Type.Null(),
                              ]),
                            ),
                            targetDisplay: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetType: Type.Union([
                              Type.Literal('user'),
                              Type.Literal('team'),
                              Type.Literal('issue_owners'),
                            ]),
                          },
                          {
                            additionalProperties: false,
                            description: 'The configuration schema for an email Action',
                          },
                        ),
                        status: Type.Optional(Type.String()),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('github'),
                        data: Type.Object(
                          {
                            dynamicFormFields: Type.Optional(
                              Type.Array(Type.Object({}), {
                                description: 'Dynamic form fields from customer configuration',
                                default: [],
                              }),
                            ),
                            additionalFields: Type.Object(
                              {
                                repo: Type.String(),
                                labels: Type.Optional(
                                  Type.Union([
                                    Type.Array(Type.String(), { default: [] }),
                                    Type.Null(),
                                  ]),
                                ),
                                assignee: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              },
                              {
                                description:
                                  "Additional fields that aren't part of standard fields",
                              },
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'Schema for GitHub ticket creation action data blob',
                          },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetDisplay: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetType: Type.Optional(Type.Literal('specific')),
                          },
                          { description: 'The configuration schema for a Ticketing Action' },
                        ),
                        status: Type.Optional(Type.String()),
                        integrationId: Type.String(),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('github_enterprise'),
                        data: Type.Object(
                          {
                            dynamicFormFields: Type.Optional(
                              Type.Array(Type.Object({}), {
                                description: 'Dynamic form fields from customer configuration',
                                default: [],
                              }),
                            ),
                            additionalFields: Type.Object(
                              {
                                repo: Type.String(),
                                labels: Type.Optional(
                                  Type.Union([
                                    Type.Array(Type.String(), { default: [] }),
                                    Type.Null(),
                                  ]),
                                ),
                                assignee: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              },
                              {
                                description:
                                  "Additional fields that aren't part of standard fields",
                              },
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'Schema for GitHub ticket creation action data blob',
                          },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetDisplay: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetType: Type.Optional(Type.Literal('specific')),
                          },
                          { description: 'The configuration schema for a Ticketing Action' },
                        ),
                        status: Type.Optional(Type.String()),
                        integrationId: Type.String(),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('jira'),
                        data: Type.Object(
                          {
                            dynamicFormFields: Type.Optional(
                              Type.Array(Type.Object({}), {
                                description: 'Dynamic form fields from customer configuration',
                                default: [],
                              }),
                            ),
                            additionalFields: Type.Optional(
                              Type.Any({
                                description:
                                  "Additional fields that aren't part of standard fields",
                                default: {},
                              }),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'Schema for ticket creation action data blob',
                          },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetDisplay: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetType: Type.Optional(Type.Literal('specific')),
                          },
                          { description: 'The configuration schema for a Ticketing Action' },
                        ),
                        status: Type.Optional(Type.String()),
                        integrationId: Type.String(),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('jira_server'),
                        data: Type.Object(
                          {
                            dynamicFormFields: Type.Optional(
                              Type.Array(Type.Object({}), {
                                description: 'Dynamic form fields from customer configuration',
                                default: [],
                              }),
                            ),
                            additionalFields: Type.Optional(
                              Type.Any({
                                description:
                                  "Additional fields that aren't part of standard fields",
                                default: {},
                              }),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'Schema for ticket creation action data blob',
                          },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetDisplay: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetType: Type.Optional(Type.Literal('specific')),
                          },
                          { description: 'The configuration schema for a Ticketing Action' },
                        ),
                        status: Type.Optional(Type.String()),
                        integrationId: Type.String(),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('msteams'),
                        data: Type.Object(
                          {},
                          {
                            additionalProperties: false,
                            description: 'Schema for MSTeams action data blob',
                          },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.Optional(Type.String()),
                            targetDisplay: Type.String(),
                            targetType: Type.Literal('specific'),
                          },
                          {
                            additionalProperties: false,
                            description: 'The configuration schema for a Messaging Action',
                          },
                        ),
                        status: Type.Optional(Type.String()),
                        integrationId: Type.String(),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('opsgenie'),
                        data: Type.Object(
                          {
                            priority: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('P1'),
                                  Type.Literal('P2'),
                                  Type.Literal('P3'),
                                  Type.Literal('P4'),
                                  Type.Literal('P5'),
                                ],
                                { description: 'The priority of the opsgenie action' },
                              ),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.String(),
                            targetDisplay: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            targetType: Type.Literal('specific'),
                          },
                          {
                            additionalProperties: false,
                            description: 'The configuration schema for a on-call Action',
                          },
                        ),
                        status: Type.Optional(Type.String()),
                        integrationId: Type.String(),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('pagerduty'),
                        data: Type.Object(
                          {
                            priority: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('default'),
                                  Type.Literal('critical'),
                                  Type.Literal('warning'),
                                  Type.Literal('error'),
                                  Type.Literal('info'),
                                ],
                                { description: 'The priority of the pagerduty action' },
                              ),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.String(),
                            targetDisplay: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            targetType: Type.Literal('specific'),
                          },
                          {
                            additionalProperties: false,
                            description: 'The configuration schema for a on-call Action',
                          },
                        ),
                        status: Type.Optional(Type.String()),
                        integrationId: Type.String(),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('seer_workflow'),
                        data: Type.Object({}, { additionalProperties: false }),
                        config: Type.Object({}, { additionalProperties: false }),
                        status: Type.Optional(Type.String()),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('sentry_app'),
                        data: Type.Object(
                          { settings: Type.Optional(Type.Array(Type.Any())) },
                          {
                            additionalProperties: false,
                            description: 'The data schema for a Sentry App Action',
                          },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.String({ pattern: '^[0-9]+$' }),
                            targetDisplay: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            targetType: Type.Literal('sentry_app'),
                          },
                          {
                            additionalProperties: false,
                            description: 'The configuration schema for a Sentry App Action',
                          },
                        ),
                        status: Type.Optional(Type.String()),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('slack'),
                        data: Type.Object(
                          {
                            tags: Type.Optional(
                              Type.String({ description: 'Tags to add to the message' }),
                            ),
                            notes: Type.Optional(
                              Type.String({ description: 'Notes to add to the message' }),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'Schema for Slack action data blob',
                          },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.Optional(Type.String()),
                            targetDisplay: Type.Optional(Type.String()),
                            targetType: Type.Literal('specific'),
                          },
                          {
                            additionalProperties: false,
                            description: 'The configuration schema for a Messaging Action',
                          },
                        ),
                        status: Type.Optional(Type.String()),
                        integrationId: Type.String(),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('slack_staging'),
                        data: Type.Object(
                          {
                            tags: Type.Optional(
                              Type.String({ description: 'Tags to add to the message' }),
                            ),
                            notes: Type.Optional(
                              Type.String({ description: 'Notes to add to the message' }),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'Schema for Slack action data blob',
                          },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.Optional(Type.String()),
                            targetDisplay: Type.Optional(Type.String()),
                            targetType: Type.Literal('specific'),
                          },
                          {
                            additionalProperties: false,
                            description: 'The configuration schema for a Messaging Action',
                          },
                        ),
                        status: Type.Optional(Type.String()),
                        integrationId: Type.String(),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('vsts'),
                        data: Type.Object(
                          {
                            dynamicFormFields: Type.Optional(
                              Type.Array(Type.Object({}), {
                                description: 'Dynamic form fields from customer configuration',
                                default: [],
                              }),
                            ),
                            additionalFields: Type.Optional(
                              Type.Any({
                                description:
                                  "Additional fields that aren't part of standard fields",
                                default: {},
                              }),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'Schema for ticket creation action data blob',
                          },
                        ),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetDisplay: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetType: Type.Optional(Type.Literal('specific')),
                          },
                          { description: 'The configuration schema for a Ticketing Action' },
                        ),
                        status: Type.Optional(Type.String()),
                        integrationId: Type.String(),
                      }),
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Literal('webhook'),
                        data: Type.Object({}),
                        config: Type.Object(
                          {
                            targetIdentifier: Type.Optional(Type.String()),
                            targetDisplay: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                            targetType: Type.Optional(Type.Union([Type.Null(), Type.Null()])),
                          },
                          { description: 'The configuration schema for Webhook Actions' },
                        ),
                        status: Type.Optional(Type.String()),
                      }),
                    ]),
                  ),
                },
                {
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                },
              ),
              {
                description:
                  'The filters to run before the action will fire and the action(s) to fire.\n\n        `logicType` can be one of `any-short`, `all`, or `none`.\n\n        Below is a basic example. See below for all other options.\n\n        ```json\n            "actionFilters": [\n                {\n                    "logicType": "any",\n                    "conditions": [\n                        {\n                            "type": "level",\n                            "comparison": {\n                                "level": 50,\n                                "match": "eq"\n                            },\n                            "conditionResult": true\n                        }\n                    ],\n                    "actions": [\n                        {\n                            "id": "123",\n                            "type": "email",\n                            "integrationId": null,\n                            "data": {},\n                            "config": {\n                                "targetType": "user",\n                                "targetDisplay": null,\n                                "targetIdentifier": "56789"\n                            },\n                            "status": "active"\n                        }\n                    ]\n                }\n            ]\n        ```\n\n        ## Conditions\n\n        **Issue Age**\n        - `time`: One of `minute`, `hour`, `day`, or `week`.\n        - `value`: A positive integer.\n        - `comparisonType`: One of `older` or `newer`.\n        ```json\n            {\n                "type": "age_comparison",\n                "comparison": {\n                    "time": "minute",\n                    "value": 10,\n                    "comparisonType": "older"\n                },\n                "conditionResult": true\n            }\n\n        ```\n\n        **Issue Assignment**\n        - `targetType`: Who the issue is assigned to\n            - `Unassigned`: Unassigned\n            - `Member`: Assigned to a user\n            - `Team`: Assigned to a team\n        - `targetIdentifier`: The ID of the user or team from the `targetType`. Enter "" if `targetType` is `Unassigned`.\n        ```json\n            {\n                "type": "assigned_to",\n                "comparison": {\n                    "targetType": "Member",\n                    "targetIdentifier": 123456\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Category**\n        - `value`: The issue category to filter to.\n            - `1`: Error issues\n            - `6`: Feedback issues\n            - `10`: Outage issues\n            - `11`: Metric issues\n            - `12`: DB Query issues\n            - `13`: HTTP Client issues\n            - `14`: Front end issues\n            - `15`: Mobile issues\n            - `17`: Preprod issues\n            - `19`: Configuration issues\n        ```json\n            {\n                "type": "issue_category",\n                "comparison": {\n                    "value": 1\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Frequency**\n        - `value`: A positive integer representing how many times the issue has to happen before the alert will fire.\n        ```json\n            {\n                "type": "issue_occurrences",\n                "comparison": {\n                    "value": 10\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **De-escalation**\n        - `comparison`: The priority threshold the issue must de-escalate below.\n            - `75`: High priority\n            - `50`: Medium priority\n            - `25`: Low priority\n        ```json\n            {\n                "type": "issue_priority_deescalating",\n                "comparison": 75,\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Priority**\n        - `comparison`: The priority the issue must be for the alert to fire.\n            - `75`: High priority\n            - `50`: Medium priority\n            - `25`: Low priority\n        ```json\n            {\n                "type": "issue_priority_greater_or_equal",\n                "comparison": 75,\n                "conditionResult": true\n            }\n        ```\n\n        **Number of Users Affected**\n        - `value`: A positive integer representing the number of users that must be affected before the alert will fire.\n        - `filters`: A list of additional sub-filters to evaluate before the alert will fire.\n        - `interval`: The time period in which to evaluate the value. e.g. Number of users affected by an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_unique_user_frequency_count",\n                "comparison": {\n                    "value": 100,\n                    "filters": [{"key": "foo", "match": "eq", "value": "bar"}],\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Number of Events**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value. e.g. Number of events in an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_frequency_count",\n                "comparison": {\n                    "value": 100,\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Percent of Events**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        - `comparisonInterval`: The time period to compare against.\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_frequency_percent",\n                "comparison": {\n                    "value": 100,\n                    "interval": "1h",\n                    "comparisonInterval": "1w"\n                },\n                "conditionResult": true\n            }\n\n        ```\n\n        **Percentage of Sessions Affected Count**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value. e.g. Percentage of sessions affected by an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `10m`: 10 minutes\n            - `30m`: 30 minutes\n            - `1h`: 1 hour\n        ```json\n            {\n                "type": "percent_sessions_count",\n                "comparison": {\n                    "value": 10,\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Percentage of Sessions Affected Percent**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `10m`: 10 minutes\n            - `30m`: 30 minutes\n            - `1h`: 1 hour\n        - `comparisonInterval`: The time period to compare against.\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "percent_sessions_percent",\n                "comparison": {\n                    "value": 10,\n                    "interval": "1h",\n                    "comparisonInterval": "1w"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Event Attribute**\n        The event\'s `attribute` value `match` `value`\n\n        - `attribute`: The event attribute to match on. Valid values are: `message`, `platform`, `environment`, `type`, `error.handled`, `error.unhandled`, `error.main_thread`, `exception.type`, `exception.value`, `user.id`, `user.email`, `user.username`, `user.ip_address`, `http.method`, `http.url`, `http.status_code`, `sdk.name`, `stacktrace.code`, `stacktrace.module`, `stacktrace.filename`, `stacktrace.abs_path`, `stacktrace.package`, `unreal.crash_type`, `app.in_foreground`.\n        - `match`: The comparison operator\n            - `co`: Contains\n            - `nc`: Does not contain\n            - `eq`: Equals\n            - `ne`: Does not equal\n            - `sw`: Starts with\n            - `ew`: Ends with\n            - `is`: Is set\n            - `ns`: Is not set\n        - `value`: A string. Must be omitted when match is `is` or `ns`; required otherwise.\n\n        ```json\n            {\n                "type": "event_attribute",\n                "comparison": {\n                    "match": "co",\n                    "value": "bar",\n                    "attribute": "message"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Tagged Event**\n        The event\'s tags `key` match `value`\n        - `key`: The tag value\n        - `match`: The comparison operator\n            - `co`: Contains\n            - `nc`: Does not contain\n            - `eq`: Equals\n            - `ne`: Does not equal\n            - `sw`: Starts with\n            - `ew`: Ends with\n            - `is`: Is set\n            - `ns`: Is not set\n        - `value`: A string. Must be omitted when match is `is` or `ns`; required otherwise.\n\n        ```json\n            {\n                "type": "tagged_event",\n                "comparison": {\n                    "key": "level",\n                    "match": "eq",\n                    "value": "error"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Latest Release**\n        The event is from the latest release\n\n        ```json\n            {\n                "type": "latest_release",\n                "comparison": true,\n                "conditionResult": true\n            }\n        ```\n\n        **Release Age**\n        ```json\n            {\n                "type": "latest_adopted_release",\n                "comparison": {\n                    "environment": "production",\n                    "ageComparison": "older",\n                    "releaseAgeType": "oldest"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Event Level**\n        The event\'s level is `match` `level`\n        - `match`: The comparison operator\n            - `eq`: Equal\n            - `gte`: Greater than or equal\n            - `lte`: Less than or equal\n        - `level`: The event level\n            - `50`: Fatal\n            - `40`: Error\n            - `30`: Warning\n            - `20`: Info\n            - `10`: Debug\n            - `0`: Sample\n\n        ```json\n            {\n                "type": "level",\n                "comparison": {\n                    "level": 50,\n                    "match": "eq"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        ## Actions\n        A list of actions that take place when all required conditions and filters for the alert are met. See below for a list of possible actions.\n\n\n        **Notify on Preferred Channel**\n        - `data`: A dictionary with the fallthrough type option when choosing to notify Suggested Assignees. Leave empty if notifying a user or team.\n            - `fallthroughType`\n                - `ActiveMembers`\n                - `AllMembers`\n                - `NoOne`\n        - `config`: A dictionary with the configuration options for notification.\n            - `targetType`: The type of recipient to notify\n                - `user`: User\n                - `team`: Team\n                - `issue_owners`: Suggested Assignees\n            - `targetDisplay`: null\n            - `targetIdentifier`: The id of the user or team to notify. Leave null for Suggested Assignees.\n\n        ```json\n            {\n                "type":"email",\n                "integrationId":null,\n                "data":{},\n                "config":{\n                    "targetType":"user",\n                    "targetDisplay":null,\n                    "targetIdentifier":"232692"\n                },\n                "status":"active"\n            },\n            {\n                "type":"email",\n                "integrationId":null,\n                "data":{\n                    "fallthroughType":"ActiveMembers"\n                },\n                "config":{\n                    "targetType":"issue_owners",\n                    "targetDisplay":null,\n                    "targetIdentifier":""}\n                ,\n                "status":"active"\n            }\n        ```\n        **Notify on Slack**\n        - `targetDisplay`: The name of the channel to notify in.\n        `integrationId`: The stringified ID of the integration.\n\n        ```json\n            {\n                "type":"slack",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"",\n                    "targetDisplay":"notify-errors"\n                },\n                "integrationId":"1",\n                "data":{},\n                "status":"active"\n            }\n        ```\n\n        **Notify on PagerDuty**\n        - `targetDisplay`: The name of the service to create the ticket in.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["priority"]`: The severity level for the notification.\n\n        ```json\n            {\n                "type":"pagerduty",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"123456",\n                    "targetDisplay":"Error Service"\n                    },\n                "integrationId":"2345",\n                "data":{\n                    "priority":"default"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on Discord**\n        - `targetDisplay`: The name of the service to create the ticket in.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["tags"]`: Comma separated list of tags to add to the notification.\n\n        ```json\n            {\n                "type":"discord",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"12345",\n                    "targetDisplay":""\n                    },\n                "integrationId":"1234",\n                "data":{\n                    "tags":"transaction,environment"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on MSTeams**\n        - `targetIdentifier` - The integration ID associated with the Microsoft Teams team.\n        - `targetDisplay` - The name of the channel to send the notification to.\n        - `integrationId`: The stringified ID of the integration.\n        ```json\n            {\n                "type":"msteams",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"19:a4b3kghaghgkjah357y6847@thread.skype",\n                    "targetDisplay":"notify-errors"\n                },\n                "integrationId":"1",\n                "data":{},\n                "status":"active"\n            }\n        ```\n\n        **Notify on OpsGenie**\n        - `targetDisplay`: The name of the Opsgenie team.\n        - `targetIdentifier`: The ID of the Opsgenie team to send the notification to.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["priority"]`: The priority level for the notification.\n\n        ```json\n            {\n                "type":"opsgenie",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"123456-Error-Service",\n                    "targetDisplay":"Error Service"\n                    },\n                "integrationId":"2345",\n                "data":{\n                    "priority":"P3"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on Azure DevOps**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"vsts",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a Jira ticket**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"jira",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a Jira Server ticket**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"jira_server",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a GitHub issue**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"github",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{\n                  "additional_fields": {\n                      "assignee": "",\n                      "integration": "2345",\n                      "labels": [],\n                      "repo": "example-repo",\n                  },\n                  "dynamic_form_fields": [\n                      {\n                        "choices": [["YourOrg/example-repo", "example-repo"]],\n                        "default": "YourOrg/example-repo",\n                        "label": "GitHub Repository",\n                        "name": "repo",\n                        "required": true\n                        "type": "select",\n                        "updatesForm": true,\n                        "url": "/extensions/github/search/example-repo/1234567/",\n                      },\n                  ],\n                },\n                "status":"active"\n            }\n        ```\n        ',
              },
            ),
          ),
          owner: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
              }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/workflows/:workflow_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        workflow_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/commitfiles/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), version: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/sentry-app-installations/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator('query', Type.Object({ cursor: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/spike-protections/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          projects: Type.Array(Type.String(), {
            description:
              'Slugs of projects to enable Spike Protection for. Set to `$all` to enable Spike Protection for all the projects in the organization.',
          }),
        },
        {
          description:
            'Django Rest Framework serializer for incoming Spike Protection API payloads',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/spike-protections/',
    tbValidator('param', Type.Object({ organization_id_or_slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          projects: Type.Array(Type.String(), {
            description:
              'Slugs of projects to disable Spike Protection for. Set to `$all` to disable Spike Protection for all the projects in the organization.',
          }),
        },
        {
          description:
            'Django Rest Framework serializer for incoming Spike Protection API payloads',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), issue_id: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.Array(Type.String())),
        expand: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('forecast'),
              Type.Literal('inbox'),
              Type.Literal('integrationIssues'),
              Type.Literal('latestEventHasAttachments'),
              Type.Literal('owners'),
              Type.Literal('sentryAppIssues'),
            ]),
          ),
        ),
        collapse: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('release'), Type.Literal('stats'), Type.Literal('tags')]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/issues/:issue_id/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), issue_id: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        inbox: Type.Optional(
          Type.Boolean({ description: 'If true, marks the issue as reviewed by the requestor.' }),
        ),
        status: Type.Optional(
          Type.Union(
            [
              Type.Literal('resolved'),
              Type.Literal('unresolved'),
              Type.Literal('ignored'),
              Type.Literal('resolvedInNextRelease'),
              Type.Literal('muted'),
            ],
            {
              description:
                'The new status for the issues.\n\n* `resolved`\n* `unresolved`\n* `ignored`\n* `resolvedInNextRelease`\n* `muted`',
            },
          ),
        ),
        statusDetails: Type.Optional(
          Type.Object({
            inNextRelease: Type.Optional(
              Type.Boolean({
                description: 'If true, marks the issue as resolved in the next release.',
              }),
            ),
            inRelease: Type.Optional(
              Type.String({
                description:
                  'The version of the release that the issue should be resolved in.If set to `latest`, the latest release will be used.',
              }),
            ),
            inCommit: Type.Optional(
              Type.Object({
                commit: Type.String({ description: 'The SHA of the resolving commit.' }),
                repository: Type.String({
                  description: 'The name of the repository (as it appears in Sentry).',
                }),
              }),
            ),
            ignoreDuration: Type.Optional(
              Type.Integer({
                minimum: 0,
                description: 'Ignore the issue until for this many minutes.',
              }),
            ),
            ignoreCount: Type.Optional(
              Type.Integer({
                minimum: 0,
                description:
                  'Ignore the issue until it has occurred this many times in `ignoreWindow` minutes.',
              }),
            ),
            ignoreWindow: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 10080,
                description:
                  'Ignore the issue until it has occurred `ignoreCount` times in this many minutes. (Max: 1 week)',
              }),
            ),
            ignoreUserCount: Type.Optional(
              Type.Integer({
                minimum: 0,
                description:
                  'Ignore the issue until it has affected this many users in `ignoreUserWindow` minutes.',
              }),
            ),
            ignoreUserWindow: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 10080,
                description:
                  'Ignore the issue until it has affected `ignoreUserCount` users in this many minutes. (Max: 1 week)',
              }),
            ),
          }),
        ),
        substatus: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('archived_until_escalating'),
                Type.Literal('archived_until_condition_met'),
                Type.Literal('archived_forever'),
                Type.Literal('escalating'),
                Type.Literal('ongoing'),
                Type.Literal('regressed'),
                Type.Literal('new'),
              ],
              {
                description:
                  'The new substatus of the issue.\n\n* `archived_until_escalating`\n* `archived_until_condition_met`\n* `archived_forever`\n* `escalating`\n* `ongoing`\n* `regressed`\n* `new`',
              },
            ),
            Type.Null(),
          ]),
        ),
        hasSeen: Type.Optional(
          Type.Boolean({ description: 'If true, marks the issue as seen by the requestor.' }),
        ),
        isBookmarked: Type.Optional(
          Type.Boolean({ description: 'If true, bookmarks the issue for the requestor.' }),
        ),
        isPublic: Type.Optional(Type.Boolean({ description: 'If true, publishes the issue.' })),
        isSubscribed: Type.Optional(
          Type.Boolean({ description: 'If true, subscribes the requestor to the issue.' }),
        ),
        merge: Type.Optional(Type.Boolean({ description: 'If true, merges the issues together.' })),
        discard: Type.Optional(
          Type.Boolean({ description: 'If true, discards the issues instead of updating them.' }),
        ),
        assignedTo: Type.Optional(
          Type.String({
            description:
              'The user or team that should be assigned to the issues. Values take the form of `<user_id>`, `user:<user_id>`, `<username>`, `<user_primary_email>`, or `team:<team_id>`.',
          }),
        ),
        priority: Type.Optional(
          Type.Union([Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')], {
            description:
              'The priority that should be set for the issues\n\n* `low`\n* `medium`\n* `high`',
          }),
        ),
        ignoreDuration: Type.Optional(
          Type.Integer({ minimum: 0, description: 'Ignore the issue for this many minutes.' }),
        ),
        ignoreCount: Type.Optional(
          Type.Integer({
            minimum: 0,
            description: 'Ignore the issue until it is seen this many more times.',
          }),
        ),
        ignoreWindow: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 10080,
            description:
              'Window in minutes over which `ignoreCount` is measured. Maximum is 7 days.',
          }),
        ),
        ignoreUserCount: Type.Optional(
          Type.Integer({
            minimum: 0,
            description: 'Ignore the issue until it affects this many more users.',
          }),
        ),
        ignoreUserWindow: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 10080,
            description:
              'Window in minutes over which `ignoreUserCount` is measured. Maximum is 7 days.',
          }),
        ),
        snoozeDuration: Type.Optional(
          Type.Union([
            Type.Integer({ minimum: 0, description: 'Snooze the issue for this many minutes.' }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/issues/:issue_id/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), issue_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/autofix/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), issue_id: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        llmFormat: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('markdown'), Type.Literal('xml')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/issues/:issue_id/autofix/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), issue_id: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          step: Type.Optional(
            Type.Union(
              [
                Type.Literal('root_cause'),
                Type.Literal('solution'),
                Type.Literal('code_changes'),
                Type.Literal('pr_iteration'),
                Type.Literal('open_pr'),
                Type.Literal('coding_agent_handoff'),
              ],
              {
                description:
                  'Which autofix step to run.\n\n* `root_cause`\n* `solution`\n* `code_changes`\n* `pr_iteration`\n* `open_pr`\n* `coding_agent_handoff`',
                default: 'root_cause',
              },
            ),
          ),
          stopping_point: Type.Optional(
            Type.Union(
              [
                Type.Literal('root_cause'),
                Type.Literal('solution'),
                Type.Literal('code_changes'),
                Type.Literal('open_pr'),
              ],
              {
                description:
                  'Where the issue fix process should stop. If not provided, will run to root cause.\n\n* `root_cause`\n* `solution`\n* `code_changes`\n* `open_pr`',
              },
            ),
          ),
          run_id: Type.Optional(
            Type.Integer({
              description:
                "**Deprecated** in favor of sentry_run_id; retained for backward compatibility. The existing run's numeric Seer id to continue. If neither run_id nor sentry_run_id is provided, starts a new run.",
            }),
          ),
          sentry_run_id: Type.Optional(
            Type.String({
              format: 'uuid',
              description:
                "Existing run's UUID to continue. Preferred over run_id, and takes precedence when both are given.",
            }),
          ),
          integration_id: Type.Optional(
            Type.Integer({
              description:
                'Coding agent integration ID. Required for coding_agent_handoff step (unless provider is specified).',
            }),
          ),
          provider: Type.Optional(
            Type.String({
              description:
                "Coding agent provider (e.g., 'github_copilot'). Alternative to integration_id for user-authenticated providers.",
            }),
          ),
          user_context: Type.Optional(
            Type.String({
              maxLength: 10000,
              description: 'Optional user context to append to the step prompt.',
            }),
          ),
          repo_name: Type.Optional(
            Type.String({
              description:
                'Optional repository name for which to create the pull request. Do not pass a repository name to create pull requests in all relevant repositories.',
            }),
          ),
          insert_index: Type.Optional(
            Type.Integer({
              description:
                'Block index to insert at. When provided, truncates blocks after this point for retry-from-step.',
            }),
          ),
          referrer: Type.Optional(
            Type.String({
              description: 'Referrer identifying where the issue fix was triggered from.',
            }),
          ),
        },
        { description: 'Serializer for the agent-based autofix requests.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/events/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), issue_id: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        statsPeriod: Type.Optional(Type.String()),
        statsPeriodStart: Type.Optional(Type.String()),
        statsPeriodEnd: Type.Optional(Type.String()),
        environment: Type.Optional(Type.Array(Type.String())),
        full: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sample: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        query: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/events/:event_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        issue_id: Type.String(),
        event_id: Type.Union([
          Type.Literal('latest'),
          Type.Literal('oldest'),
          Type.Literal('recommended'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.Array(Type.String())),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        statsPeriod: Type.Optional(Type.String()),
        statsPeriodStart: Type.Optional(Type.String()),
        statsPeriodEnd: Type.Optional(Type.String()),
        collapse: Type.Optional(Type.Array(Type.Literal('adjacentEvents'))),
        llmFormat: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('markdown'), Type.Literal('xml')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/external-issues/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), issue_id: Type.String() }),
    ),
    tbValidator('query', Type.Object({ cursor: Type.Optional(Type.String({ minLength: 1 })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/issues/:issue_id/external-issues/:external_issue_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        issue_id: Type.String(),
        external_issue_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/hashes/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), issue_id: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        full: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), issue_id: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ minLength: 1 })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        issue_id: Type.String(),
        integration_id: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ action: Type.Union([Type.Literal('create'), Type.Literal('link')]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        issue_id: Type.String(),
        integration_id: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        externalIssue: Type.String({
          description:
            'The identifier or full URL of the existing external issue to link. URL support depends on the selected integration.',
        }),
        repo: Type.Optional(
          Type.String({
            description:
              'The repository containing the external issue, in owner/name format. Required by GitHub, GitHub Enterprise, and Bitbucket integrations.',
          }),
        ),
        comment: Type.Optional(
          Type.String({
            description:
              'An optional comment to post to the external issue when linking, if supported by the integration.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        issue_id: Type.String(),
        integration_id: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        title: Type.String({ description: 'The title of the external issue to create.' }),
        description: Type.Optional(
          Type.String({ description: 'The description (body) of the external issue to create.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        issue_id: Type.String(),
        integration_id: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        externalIssue: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/tags/:key/',
    tbValidator(
      'param',
      Type.Object({
        issue_id: Type.String(),
        organization_id_or_slug: Type.String(),
        key: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ environment: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/tags/:key/values/',
    tbValidator(
      'param',
      Type.Object({
        issue_id: Type.String(),
        organization_id_or_slug: Type.String(),
        key: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(
          Type.Union([
            Type.Literal('age'),
            Type.Literal('count'),
            Type.Literal('date'),
            Type.Literal('id'),
          ]),
        ),
        environment: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/shared/issues/:share_id/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), share_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
