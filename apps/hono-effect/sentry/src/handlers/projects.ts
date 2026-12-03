import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const projectsHandler = new Hono()
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/',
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
        Schema.Struct({
          digestsMinDelay: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(60),
            Schema.isLessThanOrEqualTo(3600),
          ).annotate({
            description: 'Minimum time in seconds to wait before sending an issue digest email.',
          }),
          digestsMaxDelay: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(60),
            Schema.isLessThanOrEqualTo(3600),
          ).annotate({
            description: 'Maximum time in seconds to wait before sending an issue digest email.',
          }),
          securityToken: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9+\/=\s]+$/),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description:
              'Token sent with security reports (CSP, Expect-CT, HPKP) so Sentry can verify their origin.',
          }),
          securityTokenHeader: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9_\-]+$/),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              'Name of the header carrying the security token on inbound security reports.',
          }),
          isBookmarked: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enables starring the project within the projects tab. Can be updated with **`project:read`** permission.',
            }),
          ),
          autofixAutomationTuning: Schema.optionalKey(
            Schema.Literals(['off', 'super_low', 'low', 'medium', 'high', 'always']).annotate({
              description:
                'How aggressively Seer runs Autofix on new issues. Can be updated with **`project:read`** permission.\n\n* `off`\n* `super_low`\n* `low`\n* `medium`\n* `high`\n* `always`',
            }),
          ),
          seerScannerAutomation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Let Seer scan new issues automatically. Can be updated with **`project:read`** permission.',
            }),
          ),
          preprodSizeStatusChecksEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable preprod size status checks. Can be updated with **`project:read`** permission.',
            }),
          ),
          preprodSizeStatusChecksRules: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                'Rules controlling when preprod size status checks fail. Can be updated with **`project:read`** permission.',
            }),
          ),
          preprodSizePrCommentsEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable preprod size PR comments. Can be updated with **`project:read`** permission.',
            }),
          ),
          preprodSizePrCommentsRules: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                'Rules controlling which preprod size changes are posted as PR comments. Can be updated with **`project:read`** permission.',
            }),
          ),
          preprodSnapshotStatusChecksEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable preprod snapshot status checks.' }),
          ),
          preprodSnapshotStatusChecksFailOnAdded: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Fail the preprod snapshot status check when snapshots are added.',
            }),
          ),
          preprodSnapshotStatusChecksFailOnRemoved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Fail the preprod snapshot status check when snapshots are removed.',
            }),
          ),
          preprodSnapshotStatusChecksFailOnChanged: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Fail the preprod snapshot status check when snapshots change.',
            }),
          ),
          preprodSnapshotStatusChecksFailOnRenamed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Fail the preprod snapshot status check when snapshots are renamed.',
            }),
          ),
          preprodSizeEnabledByCustomer: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Enable preprod size analysis. Can be updated with **`project:read`** permission.',
            }),
          ),
          preprodDistributionEnabledByCustomer: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Enable preprod build distribution. Can be updated with **`project:read`** permission.',
            }),
          ),
          preprodDistributionPrCommentsEnabledByCustomer: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Post preprod distribution updates as PR comments. Can be updated with **`project:read`** permission.',
            }),
          ),
          preprodSnapshotPrCommentsEnabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Post preprod snapshot changes as PR comments.',
            }),
          ),
          preprodSnapshotPrCommentsPostOnAdded: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Include added snapshots in preprod snapshot PR comments.',
            }),
          ),
          preprodSnapshotPrCommentsPostOnRemoved: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Include removed snapshots in preprod snapshot PR comments.',
            }),
          ),
          preprodSnapshotPrCommentsPostOnChanged: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Include changed snapshots in preprod snapshot PR comments.',
            }),
          ),
          preprodSnapshotPrCommentsPostOnRenamed: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Include renamed snapshots in preprod snapshot PR comments.',
            }),
          ),
          preprodSizeEnabledQuery: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Query selecting which preprod builds are size-analyzed. Can be updated with **`project:read`** permission.',
            }),
          ),
          preprodDistributionEnabledQuery: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Query selecting which preprod builds are distributed. Can be updated with **`project:read`** permission.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'The name for the project' }),
          ),
          slug: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?![0-9]+$)[a-z0-9_\-]+$/),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description: 'Uniquely identifies a project and is used for the interface.',
            }),
          ),
          platform: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The platform for the project' }),
          ),
          subjectPrefix: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'Custom prefix for emails from this project.' }),
          ),
          subjectTemplate: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description:
                'The email subject to use (excluding the prefix) for individual alerts. Here are the list of variables you can use:\n- `$title`\n- `$shortID`\n- `$projectID`\n- `$orgID`\n- `${tag:key}` - such as `${tag:environment}` or `${tag:release}`.',
            }),
          ),
          resolveAge: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                "Automatically resolve an issue if it hasn't been seen for this many hours. Set to `0` to disable auto-resolve.",
            }),
          ),
          highlightContext: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                "A JSON mapping of context types to lists of strings for their keys.\nE.g. `{'user': ['id', 'email']}`",
            }),
          ),
          highlightTags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "A list of strings with tag keys to highlight on this project's issues.\nE.g. `['release', 'environment']`",
            }),
          ),
          verifySSL: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Verify SSL certificates when delivering outbound webhooks and service hooks.',
            }),
          ),
          defaultEnvironment: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Environment selected by default when viewing this project.',
            }),
          ),
          dataScrubber: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Remove known sensitive values from events before storing them.',
            }),
          ),
          dataScrubberDefaults: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Also scrub Sentry's built-in list of sensitive field names.",
            }),
          ),
          sensitiveFields: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Additional field names to scrub from events, beyond the defaults.',
            }),
          ),
          safeFields: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Field names to exempt from scrubbing, including the built-in defaults.',
            }),
          ),
          storeCrashReports: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-1),
                Schema.isLessThanOrEqualTo(100),
              ),
            ).annotate({
              description:
                'Number of native crash report files to store per issue. Use `-1` for unlimited or `0` to store none.',
            }),
          ),
          relayPiiConfig: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Advanced data scrubbing rules, as a JSON string, applied before events are stored.',
            }),
          ),
          builtinSymbolSources: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Identifiers of Sentry-hosted symbol sources to use when symbolicating events.',
            }),
          ),
          symbolSources: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Custom symbol sources, as a JSON string, to use when symbolicating events.',
            }),
          ),
          enableNativeSourceServerMapping: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Apply source server (srcsrv) information from native debug files to symbolicated frames.',
            }),
          ),
          scrubIPAddresses: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Discard client IP addresses rather than storing them on events.',
            }),
          ),
          groupingConfig: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Identifier of the grouping algorithm used to assign events to issues.',
            }),
          ),
          groupingEnhancements: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Grouping enhancement rules, as a newline-delimited config string, adjusting which stack frames contribute to an issue.',
            }),
          ),
          fingerprintingRules: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Fingerprinting rules, as a newline-delimited config string, controlling how events are grouped into issues.',
            }),
          ),
          secondaryGroupingConfig: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Grouping algorithm run alongside the primary one during a grouping migration.',
            }),
          ),
          secondaryGroupingExpiry: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            ).annotate({
              description:
                'Unix timestamp after which the secondary grouping algorithm stops running.',
            }),
          ),
          scrapeJavaScript: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Allow Sentry to fetch source files and source maps from your servers.',
            }),
          ),
          enableAutoReleaseCreation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Automatically create releases from ingested events. When disabled, releases must be created manually (e.g. via the Sentry CLI).',
            }),
          ),
          allowedDomains: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Origins permitted to send events to this project. Use `*` to allow any.',
            }),
          ),
          copy_from_project: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'ID of a project whose settings, teams, and keys should be copied into this one.',
            }),
          ),
          dynamicSamplingBiases: Schema.Array(
            Schema.Struct({
              id: Schema.Literals([
                'boostEnvironments',
                'boostKeyTransactions',
                'boostLatestRelease',
                'boostLowVolumeTransactions',
                'boostReplayId',
                'ignoreHealthChecks',
                'minimumSampleRate',
                'recalibrationRule',
              ]).annotate({
                description:
                  '* `boostEnvironments`\n* `boostKeyTransactions`\n* `boostLatestRelease`\n* `boostLowVolumeTransactions`\n* `boostReplayId`\n* `ignoreHealthChecks`\n* `minimumSampleRate`\n* `recalibrationRule`',
              }),
              active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
            }),
          ).annotate({
            description:
              'Per-bias toggles adjusting which transactions dynamic sampling favors retaining.',
          }),
          tempestFetchScreenshots: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Fetch screenshots attached to console crash reports. Requires the Tempest feature.',
            }),
          ),
          scmSourceContextEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable on-demand source context fetching from SCM integrations for stack traces.',
            }),
          ),
          debugFilesRole: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['member', 'admin', 'manager', 'owner'])).annotate({
              description:
                'The role required to download debug information files, ProGuard mappings and source maps. If not set, inherits from organization setting.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/code-mapping-prefixes/stack/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/',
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              Schema.decodeTo(Schema.Array(Schema.Literals(['codeMapping', 'ownershipSyntax']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/',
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
        Schema.Struct({
          raw: Schema.String.annotate({ description: 'The raw contents of the CODEOWNERS file.' }),
          codeMappingId: Schema.String.annotate({
            description:
              'The ID of the code mapping used to translate repository paths to stack trace paths.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/:codeowners_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          codeowners_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/:codeowners_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          codeowners_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.optionalKey(
            Schema.String.annotate({ description: 'The raw contents of the CODEOWNERS file.' }),
          ),
          codeMappingId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the code mapping used to translate repository paths to stack trace paths.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/:codeowners_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          codeowners_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/',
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
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the filter.', readOnly: true }),
          dataType: Schema.Literals(['all', 'error', 'log', 'metric', 'span']).annotate({
            description:
              'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
          }),
          conditions: Schema.Array(
            Schema.Struct({
              type: Schema.Literals([
                'error_type',
                'error_message',
                'log_message',
                'metric_name',
                'release',
                'environment',
                'ip_address',
                'geo_country_code',
              ]).annotate({
                description:
                  'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
              }),
              operator: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({
                  description:
                    'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                }),
              ),
              value: Schema.Array(Schema.String).annotate({
                description:
                  'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
              }),
            }),
          ).annotate({
            description:
              "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          }),
          dateCreated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the filter was created.', readOnly: true }),
          dateUpdated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the filter was last changed.', readOnly: true }),
          legacyFilter: Schema.NullOr(Schema.String).annotate({
            description:
              'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
            readOnly: true,
          }),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            ).annotate({ description: 'A human-readable label for the filter.' }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the filter drops matching data. An inactive filter is kept but ignored.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/:filter_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          filter_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/:filter_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          filter_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the filter.', readOnly: true }),
          dataType: Schema.Literals(['all', 'error', 'log', 'metric', 'span']).annotate({
            description:
              'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
          }),
          conditions: Schema.Array(
            Schema.Struct({
              type: Schema.Literals([
                'error_type',
                'error_message',
                'log_message',
                'metric_name',
                'release',
                'environment',
                'ip_address',
                'geo_country_code',
              ]).annotate({
                description:
                  'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
              }),
              operator: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({
                  description:
                    'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                }),
              ),
              value: Schema.Array(Schema.String).annotate({
                description:
                  'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
              }),
            }),
          ).annotate({
            description:
              "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          }),
          dateCreated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the filter was created.', readOnly: true }),
          dateUpdated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the filter was last changed.', readOnly: true }),
          legacyFilter: Schema.NullOr(Schema.String).annotate({
            description:
              'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
            readOnly: true,
          }),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            ).annotate({ description: 'A human-readable label for the filter.' }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the filter drops matching data. An inactive filter is kept but ignored.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/:filter_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          filter_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments/',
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
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments/',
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
        Schema.Struct({
          environmentNames: Schema.Array(Schema.String)
            .check(Schema.isMaxLength(1000))
            .annotate({ description: 'List of environment names to update. Maximum 1000.' }),
          isHidden: Schema.Boolean.annotate({
            description: 'Specify `true` to hide or `false` to show the specified environments.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments/:environment/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          environment: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments/:environment/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          environment: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isHidden: Schema.Boolean.annotate({
            description:
              'Specify `true` to make the environment visible or `false` to make the environment hidden.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/',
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          event_id: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id/attachments/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          event_id: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
        }),
      ),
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
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id/attachments/:attachment_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          event_id: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
          attachment_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ download: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id/source-map-debug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          event_id: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/files/difs/assemble/',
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
        Schema.Record(
          Schema.String,
          Schema.Struct({
            name: Schema.String.annotate({
              description:
                'The file name. A ProGuard mapping without `debug_id` can carry it in the name, as in `/proguard/mapping-<uuid>.txt`.',
            }),
            chunks: Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9a-f]{40}$/))).annotate({
              description:
                "The SHA-1 checksums of the file's chunks, in order. Upload missing chunks with the chunk upload endpoint. Send an empty list to poll the file's state.",
            }),
            debug_id: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^[A-Fa-f0-9-]+$/)).annotate({
                description:
                  'The debug ID to store the file under, overriding the one read from the file.',
              }),
            ),
          }),
        ).annotate({
          description: 'The files to assemble, keyed by the SHA-1 checksum of each whole file.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/files/dsyms/',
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          debug_id: Schema.optionalKey(Schema.String),
          code_id: Schema.optionalKey(Schema.String),
          file_formats: Schema.optionalKey(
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/files/preprodartifacts/assemble/',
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
        Schema.StructWithRest(
          Schema.Struct({
            checksum: Schema.String.check(Schema.isPattern(/^[0-9a-f]{40}$/)).annotate({
              description: 'SHA-1 checksum of the whole build file.',
            }),
            chunks: Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9a-f]{40}$/))).annotate({
              description:
                "SHA-1 checksums of the file's chunks, in order. Upload missing chunks with the chunk upload endpoint first.",
            }),
            build_configuration: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Name of the build configuration, such as `Release` or `Debug`.',
              }),
            ),
            release_notes: Schema.optionalKey(
              Schema.String.annotate({ description: 'Release notes to show with the build.' }),
            ),
            install_groups: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
              )
                .check(Schema.isMinLength(1), Schema.isMaxLength(16), Schema.isUnique())
                .annotate({ description: 'Install groups that can install the build.' }),
            ),
            head_sha: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^(|[0-9a-f]{40})$/)).annotate({
                description: 'SHA of the commit the build was made from.',
              }),
            ),
            base_sha: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^(|[0-9a-f]{40})$/)).annotate({
                description:
                  'SHA of the commit to compare against, such as the merge base of a pull request. Requires `head_sha`.',
              }),
            ),
            provider: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({ description: 'VCS provider of the repository, such as `github`.' }),
            ),
            head_repo_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({
                description:
                  'Name of the repository the build was made from, such as `owner/repo`.',
              }),
            ),
            base_repo_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({
                description: 'Name of the repository of the base commit, such as `owner/repo`.',
              }),
            ),
            head_ref: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
                ),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({
                description: 'Branch or ref the build was made from, such as `feature/xyz`.',
              }),
            ),
            base_ref: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
                ),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({ description: 'Branch or ref of the base commit, such as `main`.' }),
            ),
            pr_number: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                description: 'Number of the pull request the build belongs to.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'checksum',
                'chunks',
                'build_configuration',
                'release_notes',
                'install_groups',
                'head_sha',
                'base_sha',
                'provider',
                'head_repo_name',
                'base_repo_name',
                'head_ref',
                'base_ref',
                'pr_number',
              ].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/filters/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/filters/:filter_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          filter_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Toggle the browser-extensions, localhost, filtered-transaction, or web-crawlers filter on or off.',
            }),
          ),
          subfilters: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              ]).annotate({
                description:
                  '* `ie`\n* `edge`\n* `safari`\n* `firefox`\n* `chrome`\n* `opera`\n* `android`\n* `opera_mini`\n* `ie_pre_9`\n* `ie9`\n* `ie10`\n* `ie11`\n* `opera_pre_15`\n* `android_pre_4`\n* `safari_pre_6`\n* `opera_mini_pre_8`\n* `edge_pre_79`',
              }),
            ).annotate({
              description:
                '\nSpecifies which legacy browser filters should be active. Anything excluded from the list will be\ndisabled. The options are:\n- `ie` - Internet Explorer Version 11 and lower\n- `edge` - Edge Version 110 and lower\n- `safari` - Safari Version 15 and lower\n- `firefox` - Firefox Version 110 and lower\n- `chrome` - Chrome Version 110 and lower\n- `opera` - Opera Version 99 and lower\n- `android` - Android Version 3 and lower\n- `opera_mini` - Opera Mini Version 34 and lower\n\nDeprecated options:\n- `ie_pre_9` - Internet Explorer Version 8 and lower\n- `ie9` - Internet Explorer Version 9\n- `ie10` - Internet Explorer Version 10\n- `ie11` - Internet Explorer Version 11\n- `safari_pre_6` - Safari Version 5 and lower\n- `opera_pre_15` - Opera Version 14 and lower\n- `opera_mini_pre_8` - Opera Mini Version 8 and lower\n- `android_pre_4` - Android Version 3 and lower\n- `edge_pre_79` - Edge Version 18 and lower (non Chromium based)\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/',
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
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/',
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
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ),
            ).annotate({
              description:
                'The optional name of the key. If not provided it will be automatically generated.',
            }),
          ),
          rateLimit: Schema.optionalKey(
            Schema.Struct({
              count: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
              window: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(86400),
                  ),
                ),
              ),
            }).annotate({
              description:
                'Applies a rate limit to cap the number of errors accepted during a given time window. To\ndisable entirely set `rateLimit` to null.\n```json\n{\n    "rateLimit": {\n        "window": 7200, // time in seconds\n        "count": 1000 // error cap\n    }\n}\n```',
            }),
          ),
          useCase: Schema.Literals(['user', 'profiling', 'tempest', 'demo'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('user')))
            .annotate({ description: '* `user`\n* `profiling`\n* `tempest`\n* `demo`' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/:key_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          key_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/:key_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          key_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name for the client key' }),
          ),
          isActive: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Activate or deactivate the client key.' }),
          ),
          rateLimit: Schema.optionalKey(
            Schema.Struct({
              count: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
              window: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(86400),
                  ),
                ),
              ),
            }).annotate({
              description:
                'Applies a rate limit to cap the number of errors accepted during a given time window. To\ndisable entirely set `rateLimit` to null.\n```json\n{\n    "rateLimit": {\n        "window": 7200, // time in seconds\n        "count": 1000 // error cap\n    }\n}\n```',
            }),
          ),
          browserSdkVersion: Schema.optionalKey(
            Schema.Literals(['latest', '7.x']).annotate({
              description:
                'The Sentry Javascript SDK version to use. The currently supported options are:\n\n* `latest` - Most recent version\n* `7.x` - Version 7 releases',
            }),
          ),
          dynamicSdkLoaderOptions: Schema.optionalKey(
            Schema.Struct({
              hasReplay: Schema.optionalKey(Schema.Boolean),
              hasPerformance: Schema.optionalKey(Schema.Boolean),
              hasDebug: Schema.optionalKey(Schema.Boolean),
              hasFeedback: Schema.optionalKey(Schema.Boolean),
              hasLogsAndMetrics: Schema.optionalKey(Schema.Boolean),
            }).annotate({
              description:
                'Configures multiple options for the Javascript Loader Script.\n- `Performance Monitoring`\n- `Debug Bundles & Logging`\n- `Session Replay` - Note that the loader will load the ES6 bundle instead of the ES5 bundle.\n- `User Feedback` - Note that the loader will load the ES6 bundle instead of the ES5 bundle.\n- `Logs and Metrics` - Note that the loader will load the ES6 bundle instead of the ES5 bundle. Requires SDK >= 10.0.0.\n```json\n{\n    "dynamicSdkLoaderOptions": {\n        "hasReplay": true,\n        "hasPerformance": true,\n        "hasDebug": true,\n        "hasFeedback": true,\n        "hasLogsAndMetrics": true\n    }\n}\n```',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/:key_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          key_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/members/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          monitor_id_or_slug: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug/checkins/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          monitor_id_or_slug: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/ownership/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/ownership/',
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
        Schema.Struct({
          raw: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Raw input for ownership configuration. See the [Ownership Rules Documentation](/product/issues/ownership-rules/) to learn more.',
            }),
          ),
          fallthrough: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean determining who to assign ownership to when an ownership rule has no match. If set to `True`, all project members are made owners. Otherwise, no owners are set.',
            }),
          ),
          autoAssignment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Auto-assignment settings. The available options are:\n- Auto Assign to Issue Owner\n- Auto Assign to Suspect Commits\n- Turn off Auto-Assignment',
            }),
          ),
          codeownersAutoSync: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'Set to `True` to sync issue owners with CODEOWNERS updates in a release.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/size-analysis/status-check-rules/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/size-analysis/status-checks/skip/',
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
        Schema.Struct({
          sha: Schema.String.check(
            Schema.isPattern(/^[0-9a-f]{40}$/),
            Schema.makeFilter((input) => [...input].length <= 40, {
              expected: 'a string of at most 40 characters',
            }),
          ).annotate({ description: 'The full 40-character lowercase commit SHA.' }),
          repository: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The repository name in `owner/name` format.' }),
          provider: Schema.Literals(['github', 'github_enterprise']).annotate({
            description:
              'The repository integration provider.\n\n* `github`\n* `github_enterprise`',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/snapshots/status-check-rules/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/snapshots/status-checks/skip/',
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
        Schema.Struct({
          sha: Schema.String.check(
            Schema.isPattern(/^[0-9a-f]{40}$/),
            Schema.makeFilter((input) => [...input].length <= 40, {
              expected: 'a string of at most 40 characters',
            }),
          ).annotate({ description: 'The full 40-character lowercase commit SHA.' }),
          repository: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The repository name in `owner/name` format.' }),
          provider: Schema.Literals(['github', 'github_enterprise']).annotate({
            description:
              'The repository integration provider.\n\n* `github`\n* `github_enterprise`',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprodartifacts/build-distribution/latest/',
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          platform: Schema.Literals(['apple', 'android']),
          buildVersion: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          buildNumber: Schema.optionalKey(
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
          mainBinaryIdentifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          buildConfiguration: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          codesigningType: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          installGroups: Schema.optionalKey(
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprodartifacts/snapshots/',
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
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description: 'ID of the app the snapshot belongs to, such as `com.example.app`.',
          }),
          images: Schema.Record(
            Schema.String,
            Schema.Struct({
              content_hash: Schema.String.annotate({
                description: 'Hash of the uploaded image file, which identifies the image.',
              }),
              display_name: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Name to show for the image.',
                }),
              ),
              group: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Group to show the image in, such as a device name.',
                }),
              ),
              width: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate(
                { description: 'Width in pixels.' },
              ),
              height: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
              ).annotate({ description: 'Height in pixels.' }),
              diff_threshold: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThan(1)),
                ).annotate({
                  description: "Overrides the snapshot's `diff_threshold` for this image.",
                }),
              ),
              description: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'Description of the image.' }),
              ),
              tags: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Record(Schema.String, Schema.String),
                    Schema.Array(Schema.String),
                  ]),
                ).annotate({
                  description:
                    'Tags of the image, as an object of names to values or a list of names.',
                }),
              ),
              canvas_theme: Schema.optionalKey(
                Schema.NullOr(Schema.Literals(['light', 'dark'])).annotate({
                  description: 'Theme the image was rendered in. Other values count as not set.',
                }),
              ),
            }),
          ).annotate({
            description: "Metadata of the snapshot's images, keyed by image file name.",
          }),
          diff_threshold: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThan(1)).annotate({
              description:
                'Fraction of changed pixels, from 0 up to but not including 1, above which an image counts as changed. Images can override it.',
            }),
          ),
          selective: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the snapshot holds only some of the app's images. Requires `base_sha`.",
            }),
          ),
          all_image_file_names: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(100000))
              .annotate({
                description:
                  "File names of all the app's images, including the ones a selective snapshot leaves out. Requires `selective`, and must include every key of `images`.",
              }),
          ),
          head_sha: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(|[0-9a-f]{40})$/)).annotate({
              description: 'SHA of the commit the build was made from.',
            }),
          ),
          base_sha: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(|[0-9a-f]{40})$/)).annotate({
              description:
                'SHA of the commit to compare against, such as the merge base of a pull request. Requires `head_sha`.',
            }),
          ),
          provider: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'VCS provider of the repository, such as `github`.' }),
          ),
          head_repo_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Name of the repository the build was made from, such as `owner/repo`.',
            }),
          ),
          base_repo_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Name of the repository of the base commit, such as `owner/repo`.',
            }),
          ),
          head_ref: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
              ),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Branch or ref the build was made from, such as `feature/xyz`.',
            }),
          ),
          base_ref: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
              ),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Branch or ref of the base commit, such as `main`.' }),
          ),
          pr_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'Number of the pull request the build belongs to.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/profiling/profiles/:profile_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          profile_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/',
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/commits/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          version: Schema.String,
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
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          version: Schema.String,
        }),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          version: Schema.String,
        }),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/:file_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/:file_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/:file_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          version: Schema.String,
          file_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/completion/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          replay_id: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/clicks/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          replay_id: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/recording-segments/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          replay_id: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/recording-segments/:segment_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          replay_id: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
          segment_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/viewed-by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          replay_id: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/jobs/delete/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/jobs/delete/',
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
        Schema.Struct({
          data: Schema.Struct({
            rangeStart: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            rangeEnd: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            environments: Schema.Array(Schema.String),
            query: Schema.NullOr(Schema.String),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/jobs/delete/:job_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          job_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/repo/',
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ includeMappingCount: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/repo/',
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
        Schema.Struct({
          repositoryId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID of the repository to link.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/seer/repos/',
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.Literals(['-name', '-provider', 'name', 'provider'])),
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
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/seer/repos/',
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
        Schema.Struct({
          repos: Schema.Array(
            Schema.Struct({
              repository_id: Schema.Number.check(Schema.isInt()).annotate({
                description: 'The ID of an active, supported repository in the organization.',
              }),
              branch_name: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "The branch Seer works from in this repository. Leave empty to use the repository's default branch.",
                }),
              ),
              instructions: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Extra context Seer should use when working with this repository.',
                }),
              ),
              branch_overrides: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    tag_name: Schema.String.annotate({ description: 'Event tag key to match.' }),
                    tag_value: Schema.String.annotate({ description: 'Event tag value to match.' }),
                    branch_name: Schema.String.annotate({
                      description:
                        'The repository branch Seer uses for issues whose events have this tag value.',
                    }),
                  }).annotate({
                    description:
                      'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                  }),
                ).annotate({
                  description: 'Deprecated. Branch overrides selected by matching tags.',
                  jsonSchemaDeprecated: true,
                }),
              ),
            }).annotate({
              description:
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            }),
          ).annotate({
            description: 'Repositories to link and configure for Seer in this project.',
          }),
        }).annotate({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/seer/repos/',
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
        Schema.Struct({
          repos: Schema.Array(
            Schema.Struct({
              repository_id: Schema.Number.check(Schema.isInt()).annotate({
                description: 'The ID of an active, supported repository in the organization.',
              }),
              branch_name: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "The branch Seer works from in this repository. Leave empty to use the repository's default branch.",
                }),
              ),
              instructions: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Extra context Seer should use when working with this repository.',
                }),
              ),
              branch_overrides: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    tag_name: Schema.String.annotate({ description: 'Event tag key to match.' }),
                    tag_value: Schema.String.annotate({ description: 'Event tag value to match.' }),
                    branch_name: Schema.String.annotate({
                      description:
                        'The repository branch Seer uses for issues whose events have this tag value.',
                    }),
                  }).annotate({
                    description:
                      'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                  }),
                ).annotate({
                  description: 'Deprecated. Branch overrides selected by matching tags.',
                  jsonSchemaDeprecated: true,
                }),
              ),
            }).annotate({
              description:
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            }),
          ).annotate({
            description: 'Repositories to link and configure for Seer in this project.',
          }),
        }).annotate({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/stacktrace-link/',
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.String,
          platform: Schema.optionalKey(Schema.String),
          absPath: Schema.optionalKey(Schema.String),
          commitId: Schema.optionalKey(Schema.String),
          sdkName: Schema.optionalKey(Schema.String),
          module: Schema.optionalKey(Schema.String),
          package: Schema.optionalKey(Schema.String),
          lineNo: Schema.optionalKey(Schema.String),
          groupId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/stats/',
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stat: Schema.optionalKey(
            Schema.Literals(['blacklisted', 'generated', 'received', 'rejected']),
          ),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          resolution: Schema.optionalKey(Schema.Literals(['10s', '1d', '1h'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources/',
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
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['http', 'gcs', 's3', 'azure']).annotate({
            description:
              'The type of the source.\n\n* `http` - SymbolServer (HTTP)\n* `gcs` - Google Cloud Storage\n* `s3` - Amazon S3\n* `azure` - Azure Blob Storage',
          }),
          name: Schema.String.annotate({ description: 'The human-readable name of the source.' }),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The internal ID of the source. Must be distinct from all other source IDs and cannot start with '`sentry:`'. If this is not provided, a new UUID will be generated.",
            }),
          ),
          layout: Schema.optionalKey(
            Schema.Struct({
              type: Schema.Literals([
                'native',
                'symstore',
                'symstore_index2',
                'ssqp',
                'unified',
                'debuginfod',
                'slashsymbols',
                'nnsymstore',
              ]).annotate({
                description:
                  "The source's layout type.\n\n* `native`\n* `symstore`\n* `symstore_index2`\n* `ssqp`\n* `unified`\n* `debuginfod`\n* `slashsymbols`\n* `nnsymstore`",
              }),
              casing: Schema.Literals(['lowercase', 'uppercase', 'default']).annotate({
                description:
                  "The source's casing rules.\n\n* `lowercase`\n* `uppercase`\n* `default`",
              }),
            }).annotate({
              description:
                'Layout settings for the source. This is required for HTTP, GCS, and S3 sources.\n\n**`type`** ***(string)*** - The layout of the folder structure. The options are:\n- `native` - Platform-Specific (SymStore / GDB / LLVM)\n- `symstore` - Microsoft SymStore\n- `symstore_index2` - Microsoft SymStore (with index2.txt)\n- `ssqp` - Microsoft SSQP\n- `unified` - Unified Symbol Server Layout\n- `debuginfod` - debuginfod\n- `nnsymstore` - Nintendo Symbol Store\n\n**`casing`** ***(string)*** - The layout of the folder structure. The options are:\n- `default` - Default (mixed case)\n- `uppercase` - Uppercase\n- `lowercase` - Lowercase\n\n```json\n{\n    "layout": {\n        "type": "native"\n        "casing": "default"\n    }\n}\n```',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.Struct({
              filetypes: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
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
                  ]).annotate({
                    description:
                      '* `pe`\n* `pdb`\n* `portablepdb`\n* `mach_debug`\n* `mach_code`\n* `elf_debug`\n* `elf_code`\n* `wasm_debug`\n* `wasm_code`\n* `breakpad`\n* `sourcebundle`\n* `uuidmap`\n* `bcsymbolmap`\n* `il2cpp`\n* `proguard`\n* `dartsymbolmap`',
                  }),
                ).annotate({ description: 'The file types enabled for the source.' }),
              ),
              path_patterns: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The debug and code file paths enabled for the source.',
                }),
              ),
              requires_checksum: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the source requires debug checksums.',
                }),
              ),
            }).annotate({
              description:
                'Filter settings for the source. This is optional for all sources.\n\n**`filetypes`** ***(list)*** - A list of file types that can be found on this source. If this is left empty, all file types will be enabled. The options are:\n- `pe` - Windows executable files\n- `pdb` - Windows debug files\n- `portablepdb` - .NET portable debug files\n- `mach_code` - MacOS executable files\n- `mach_debug` - MacOS debug files\n- `elf_code` - ELF executable files\n- `elf_debug` - ELF debug files\n- `wasm_code` - WASM executable files\n- `wasm_debug` - WASM debug files\n- `breakpad` - Breakpad symbol files\n- `sourcebundle` - Source code bundles\n- `uuidmap` - Apple UUID mapping files\n- `bcsymbolmap` - Apple bitcode symbol maps\n- `il2cpp` - Unity IL2CPP mapping files\n- `proguard` - ProGuard mapping files\n\n**`path_patterns`** ***(list)*** - A list of glob patterns to check against the debug and code file paths of debug files. Only files that match one of these patterns will be requested from the source. If this is left empty, no path-based filtering takes place.\n\n**`requires_checksum`** ***(boolean)*** - Whether this source requires a debug checksum to be sent with each request. Defaults to `false`.\n\n```json\n{\n    "filters": {\n        "filetypes": ["pe", "pdb", "portablepdb"],\n        "path_patterns": ["*ffmpeg*"]\n    }\n}\n```',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: "The source's URL. Optional for HTTP sources, invalid for all others.",
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user name for accessing the source. Optional for HTTP sources, invalid for all others.',
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The password for accessing the source. Optional for HTTP sources, invalid for all others.',
            }),
          ),
          bucket: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The GCS or S3 bucket where the source resides. Required for GCS and S3 source, invalid for HTTP sources.',
            }),
          ),
          region: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                "The source's [S3 region](https://docs.aws.amazon.com/general/latest/gr/s3.html). Required for S3 sources, invalid for all others.\n\n* `us-east-2` - US East (Ohio)\n* `us-east-1` - US East (N. Virginia)\n* `us-west-1` - US West (N. California)\n* `us-west-2` - US West (Oregon)\n* `ap-east-1` - Asia Pacific (Hong Kong)\n* `ap-south-1` - Asia Pacific (Mumbai)\n* `ap-northeast-2` - Asia Pacific (Seoul)\n* `ap-southeast-1` - Asia Pacific (Singapore)\n* `ap-southeast-2` - Asia Pacific (Sydney)\n* `ap-northeast-1` - Asia Pacific (Tokyo)\n* `ca-central-1` - Canada (Central)\n* `cn-north-1` - China (Beijing)\n* `cn-northwest-1` - China (Ningxia)\n* `eu-central-1` - EU (Frankfurt)\n* `eu-west-1` - EU (Ireland)\n* `eu-west-2` - EU (London)\n* `eu-west-3` - EU (Paris)\n* `eu-north-1` - EU (Stockholm)\n* `sa-east-1` - South America (São Paulo)\n* `us-gov-east-1` - AWS GovCloud (US-East)\n* `us-gov-west-1` - AWS GovCloud (US)",
            }),
          ),
          access_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The [AWS Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
            }),
          ),
          secret_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The [AWS Secret Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
            }),
          ),
          prefix: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The GCS, Azure or [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html) prefix. Optional for GCS, Azure and S3 sources, invalid for HTTP.',
            }),
          ),
          client_email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The GCS email address for authentication. Required for GCS sources, invalid for all others.',
            }),
          ),
          private_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The GCS private key. Required for GCS sources if not using impersonated tokens. Invalid for all others.',
            }),
          ),
          account: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Azure storage account name. Required for Azure sources, invalid for all others.',
            }),
          ),
          container: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Azure blob container name. Required for Azure sources, invalid for all others.',
            }),
          ),
          tenant_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Microsoft Entra tenant ID. Required for Azure sources, invalid for all others.',
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Microsoft Entra application (client) ID. Required for Azure sources, invalid for all others.',
            }),
          ),
          client_secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Microsoft Entra client secret. Required for Azure sources, invalid for all others.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources/',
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
        Schema.Struct({
          type: Schema.Literals(['http', 'gcs', 's3', 'azure']).annotate({
            description:
              'The type of the source.\n\n* `http` - SymbolServer (HTTP)\n* `gcs` - Google Cloud Storage\n* `s3` - Amazon S3\n* `azure` - Azure Blob Storage',
          }),
          name: Schema.String.annotate({ description: 'The human-readable name of the source.' }),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The internal ID of the source. Must be distinct from all other source IDs and cannot start with '`sentry:`'. If this is not provided, a new UUID will be generated.",
            }),
          ),
          layout: Schema.optionalKey(
            Schema.Struct({
              type: Schema.Literals([
                'native',
                'symstore',
                'symstore_index2',
                'ssqp',
                'unified',
                'debuginfod',
                'slashsymbols',
                'nnsymstore',
              ]).annotate({
                description:
                  "The source's layout type.\n\n* `native`\n* `symstore`\n* `symstore_index2`\n* `ssqp`\n* `unified`\n* `debuginfod`\n* `slashsymbols`\n* `nnsymstore`",
              }),
              casing: Schema.Literals(['lowercase', 'uppercase', 'default']).annotate({
                description:
                  "The source's casing rules.\n\n* `lowercase`\n* `uppercase`\n* `default`",
              }),
            }).annotate({
              description:
                'Layout settings for the source. This is required for HTTP, GCS, and S3 sources.\n\n**`type`** ***(string)*** - The layout of the folder structure. The options are:\n- `native` - Platform-Specific (SymStore / GDB / LLVM)\n- `symstore` - Microsoft SymStore\n- `symstore_index2` - Microsoft SymStore (with index2.txt)\n- `ssqp` - Microsoft SSQP\n- `unified` - Unified Symbol Server Layout\n- `debuginfod` - debuginfod\n- `nnsymstore` - Nintendo Symbol Store\n\n**`casing`** ***(string)*** - The layout of the folder structure. The options are:\n- `default` - Default (mixed case)\n- `uppercase` - Uppercase\n- `lowercase` - Lowercase\n\n```json\n{\n    "layout": {\n        "type": "native"\n        "casing": "default"\n    }\n}\n```',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.Struct({
              filetypes: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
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
                  ]).annotate({
                    description:
                      '* `pe`\n* `pdb`\n* `portablepdb`\n* `mach_debug`\n* `mach_code`\n* `elf_debug`\n* `elf_code`\n* `wasm_debug`\n* `wasm_code`\n* `breakpad`\n* `sourcebundle`\n* `uuidmap`\n* `bcsymbolmap`\n* `il2cpp`\n* `proguard`\n* `dartsymbolmap`',
                  }),
                ).annotate({ description: 'The file types enabled for the source.' }),
              ),
              path_patterns: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The debug and code file paths enabled for the source.',
                }),
              ),
              requires_checksum: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the source requires debug checksums.',
                }),
              ),
            }).annotate({
              description:
                'Filter settings for the source. This is optional for all sources.\n\n**`filetypes`** ***(list)*** - A list of file types that can be found on this source. If this is left empty, all file types will be enabled. The options are:\n- `pe` - Windows executable files\n- `pdb` - Windows debug files\n- `portablepdb` - .NET portable debug files\n- `mach_code` - MacOS executable files\n- `mach_debug` - MacOS debug files\n- `elf_code` - ELF executable files\n- `elf_debug` - ELF debug files\n- `wasm_code` - WASM executable files\n- `wasm_debug` - WASM debug files\n- `breakpad` - Breakpad symbol files\n- `sourcebundle` - Source code bundles\n- `uuidmap` - Apple UUID mapping files\n- `bcsymbolmap` - Apple bitcode symbol maps\n- `il2cpp` - Unity IL2CPP mapping files\n- `proguard` - ProGuard mapping files\n\n**`path_patterns`** ***(list)*** - A list of glob patterns to check against the debug and code file paths of debug files. Only files that match one of these patterns will be requested from the source. If this is left empty, no path-based filtering takes place.\n\n**`requires_checksum`** ***(boolean)*** - Whether this source requires a debug checksum to be sent with each request. Defaults to `false`.\n\n```json\n{\n    "filters": {\n        "filetypes": ["pe", "pdb", "portablepdb"],\n        "path_patterns": ["*ffmpeg*"]\n    }\n}\n```',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: "The source's URL. Optional for HTTP sources, invalid for all others.",
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user name for accessing the source. Optional for HTTP sources, invalid for all others.',
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The password for accessing the source. Optional for HTTP sources, invalid for all others.',
            }),
          ),
          bucket: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The GCS or S3 bucket where the source resides. Required for GCS and S3 source, invalid for HTTP sources.',
            }),
          ),
          region: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                "The source's [S3 region](https://docs.aws.amazon.com/general/latest/gr/s3.html). Required for S3 sources, invalid for all others.\n\n* `us-east-2` - US East (Ohio)\n* `us-east-1` - US East (N. Virginia)\n* `us-west-1` - US West (N. California)\n* `us-west-2` - US West (Oregon)\n* `ap-east-1` - Asia Pacific (Hong Kong)\n* `ap-south-1` - Asia Pacific (Mumbai)\n* `ap-northeast-2` - Asia Pacific (Seoul)\n* `ap-southeast-1` - Asia Pacific (Singapore)\n* `ap-southeast-2` - Asia Pacific (Sydney)\n* `ap-northeast-1` - Asia Pacific (Tokyo)\n* `ca-central-1` - Canada (Central)\n* `cn-north-1` - China (Beijing)\n* `cn-northwest-1` - China (Ningxia)\n* `eu-central-1` - EU (Frankfurt)\n* `eu-west-1` - EU (Ireland)\n* `eu-west-2` - EU (London)\n* `eu-west-3` - EU (Paris)\n* `eu-north-1` - EU (Stockholm)\n* `sa-east-1` - South America (São Paulo)\n* `us-gov-east-1` - AWS GovCloud (US-East)\n* `us-gov-west-1` - AWS GovCloud (US)",
            }),
          ),
          access_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The [AWS Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
            }),
          ),
          secret_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The [AWS Secret Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
            }),
          ),
          prefix: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The GCS, Azure or [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html) prefix. Optional for GCS, Azure and S3 sources, invalid for HTTP.',
            }),
          ),
          client_email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The GCS email address for authentication. Required for GCS sources, invalid for all others.',
            }),
          ),
          private_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The GCS private key. Required for GCS sources if not using impersonated tokens. Invalid for all others.',
            }),
          ),
          account: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Azure storage account name. Required for Azure sources, invalid for all others.',
            }),
          ),
          container: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Azure blob container name. Required for Azure sources, invalid for all others.',
            }),
          ),
          tenant_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Microsoft Entra tenant ID. Required for Azure sources, invalid for all others.',
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Microsoft Entra application (client) ID. Required for Azure sources, invalid for all others.',
            }),
          ),
          client_secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Microsoft Entra client secret. Required for Azure sources, invalid for all others.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/teams/',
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/teams/:team_id_or_slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          team_id_or_slug: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/teams/:team_id_or_slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          team_id_or_slug: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/trace-items/:item_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          item_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trace_id: Schema.String,
          item_type: Schema.Literals([
            'attachments',
            'logs',
            'occurrences',
            'preprod',
            'processing_errors',
            'profile_functions',
            'spans',
            'tracemetrics',
            'uptime_results',
          ]),
          routing_hint: Schema.optionalKey(Schema.String),
          timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/user-feedback/',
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/user-feedback/',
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
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: "User's name." }),
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            Schema.makeFilter((input) => [...input].length <= 75, {
              expected: 'a string of at most 75 characters',
            }),
          ).annotate({ description: "User's email address." }),
          comments: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ).annotate({ description: 'Comments supplied by user.' }),
          event_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({
            description:
              'The event ID. This can be retrieved from the [beforeSend callback](https://docs.sentry.io/platforms/javascript/configuration/filtering/#using-beforesend).',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/users/',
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
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/tags/:key/values/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          key: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ cursor: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/',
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
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ cursor: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/',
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
        Schema.Struct({
          url: Schema.String.annotate({ description: 'The URL for the webhook.' }),
          events: Schema.Array(Schema.String).annotate({
            description: 'The events to subscribe to.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/:hook_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          hook_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/:hook_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          hook_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.annotate({ description: 'The URL for the webhook.' }),
          events: Schema.Array(Schema.String).annotate({
            description: 'The events to subscribe to.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/:hook_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          hook_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/issues/',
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          statsPeriod: Schema.optionalKey(Schema.String),
          shortIdLookup: Schema.optionalKey(Schema.Literals(['1', '0'])),
          query: Schema.optionalKey(Schema.String),
          hashes: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['date', 'new', 'trends', 'freq', 'user', 'recommended']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('date')),
          ),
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
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/issues/',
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The new status for the issues. Valid values are `"resolved"`, `"resolvedInNextRelease"`, `"unresolved"`, and `"ignored"`.',
            }),
          ),
          statusDetails: Schema.optionalKey(
            Schema.Struct({
              inRelease: Schema.optionalKey(Schema.String),
              inNextRelease: Schema.optionalKey(Schema.Boolean),
              inCommit: Schema.optionalKey(Schema.String),
              ignoreDuration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              ignoreCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              ignoreWindow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              ignoreUserCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              ignoreUserWindow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }).annotate({
              description:
                'Additional details about the resolution. Valid values are `"inRelease"`, `"inNextRelease"`, `"inCommit"`, `"ignoreDuration"`, `"ignoreCount"`, `"ignoreWindow"`, `"ignoreUserCount"`, and `"ignoreUserWindow"`.',
            }),
          ),
          ignoreDuration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of minutes to ignore this issue.',
            }),
          ),
          isPublic: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Sets the issue to public or private.' }),
          ),
          merge: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Allows to merge or unmerge different issues.',
            }),
          ),
          assignedTo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The actor ID (or username) of the user or team that should be assigned to this issue.',
            }),
          ),
          hasSeen: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'In case this API call is invoked with a user context this allows changing of the flag that indicates if the user has seen the event.',
            }),
          ),
          isBookmarked: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'In case this API call is invoked with a user context this allows changing of the bookmark flag.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/issues/',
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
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
