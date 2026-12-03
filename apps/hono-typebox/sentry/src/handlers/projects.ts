import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const projectsHandler = new Hono()
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        digestsMinDelay: Type.Integer({
          minimum: 60,
          maximum: 3600,
          description: 'Minimum time in seconds to wait before sending an issue digest email.',
        }),
        digestsMaxDelay: Type.Integer({
          minimum: 60,
          maximum: 3600,
          description: 'Maximum time in seconds to wait before sending an issue digest email.',
        }),
        securityToken: Type.String({
          pattern: '^[-a-zA-Z0-9+/=\\s]+$',
          maxLength: 255,
          description:
            'Token sent with security reports (CSP, Expect-CT, HPKP) so Sentry can verify their origin.',
        }),
        securityTokenHeader: Type.String({
          pattern: '^[a-zA-Z0-9_\\-]+$',
          maxLength: 64,
          description:
            'Name of the header carrying the security token on inbound security reports.',
        }),
        isBookmarked: Type.Optional(
          Type.Boolean({
            description:
              'Enables starring the project within the projects tab. Can be updated with **`project:read`** permission.',
          }),
        ),
        autofixAutomationTuning: Type.Optional(
          Type.Union(
            [
              Type.Literal('off'),
              Type.Literal('super_low'),
              Type.Literal('low'),
              Type.Literal('medium'),
              Type.Literal('high'),
              Type.Literal('always'),
            ],
            {
              description:
                'How aggressively Seer runs Autofix on new issues. Can be updated with **`project:read`** permission.\n\n* `off`\n* `super_low`\n* `low`\n* `medium`\n* `high`\n* `always`',
            },
          ),
        ),
        seerScannerAutomation: Type.Optional(
          Type.Boolean({
            description:
              'Let Seer scan new issues automatically. Can be updated with **`project:read`** permission.',
          }),
        ),
        preprodSizeStatusChecksEnabled: Type.Optional(
          Type.Boolean({
            description:
              'Enable preprod size status checks. Can be updated with **`project:read`** permission.',
          }),
        ),
        preprodSizeStatusChecksRules: Type.Optional(
          Type.Record(Type.String(), Type.Any(), {
            description:
              'Rules controlling when preprod size status checks fail. Can be updated with **`project:read`** permission.',
          }),
        ),
        preprodSizePrCommentsEnabled: Type.Optional(
          Type.Boolean({
            description:
              'Enable preprod size PR comments. Can be updated with **`project:read`** permission.',
          }),
        ),
        preprodSizePrCommentsRules: Type.Optional(
          Type.Record(Type.String(), Type.Any(), {
            description:
              'Rules controlling which preprod size changes are posted as PR comments. Can be updated with **`project:read`** permission.',
          }),
        ),
        preprodSnapshotStatusChecksEnabled: Type.Optional(
          Type.Boolean({ description: 'Enable preprod snapshot status checks.' }),
        ),
        preprodSnapshotStatusChecksFailOnAdded: Type.Optional(
          Type.Boolean({
            description: 'Fail the preprod snapshot status check when snapshots are added.',
          }),
        ),
        preprodSnapshotStatusChecksFailOnRemoved: Type.Optional(
          Type.Boolean({
            description: 'Fail the preprod snapshot status check when snapshots are removed.',
          }),
        ),
        preprodSnapshotStatusChecksFailOnChanged: Type.Optional(
          Type.Boolean({
            description: 'Fail the preprod snapshot status check when snapshots change.',
          }),
        ),
        preprodSnapshotStatusChecksFailOnRenamed: Type.Optional(
          Type.Boolean({
            description: 'Fail the preprod snapshot status check when snapshots are renamed.',
          }),
        ),
        preprodSizeEnabledByCustomer: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Enable preprod size analysis. Can be updated with **`project:read`** permission.',
            }),
            Type.Null(),
          ]),
        ),
        preprodDistributionEnabledByCustomer: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Enable preprod build distribution. Can be updated with **`project:read`** permission.',
            }),
            Type.Null(),
          ]),
        ),
        preprodDistributionPrCommentsEnabledByCustomer: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Post preprod distribution updates as PR comments. Can be updated with **`project:read`** permission.',
            }),
            Type.Null(),
          ]),
        ),
        preprodSnapshotPrCommentsEnabled: Type.Optional(
          Type.Union([
            Type.Boolean({ description: 'Post preprod snapshot changes as PR comments.' }),
            Type.Null(),
          ]),
        ),
        preprodSnapshotPrCommentsPostOnAdded: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Include added snapshots in preprod snapshot PR comments.',
            }),
            Type.Null(),
          ]),
        ),
        preprodSnapshotPrCommentsPostOnRemoved: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Include removed snapshots in preprod snapshot PR comments.',
            }),
            Type.Null(),
          ]),
        ),
        preprodSnapshotPrCommentsPostOnChanged: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Include changed snapshots in preprod snapshot PR comments.',
            }),
            Type.Null(),
          ]),
        ),
        preprodSnapshotPrCommentsPostOnRenamed: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Include renamed snapshots in preprod snapshot PR comments.',
            }),
            Type.Null(),
          ]),
        ),
        preprodSizeEnabledQuery: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Query selecting which preprod builds are size-analyzed. Can be updated with **`project:read`** permission.',
            }),
            Type.Null(),
          ]),
        ),
        preprodDistributionEnabledQuery: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Query selecting which preprod builds are distributed. Can be updated with **`project:read`** permission.',
            }),
            Type.Null(),
          ]),
        ),
        name: Type.Optional(
          Type.String({ maxLength: 200, description: 'The name for the project' }),
        ),
        slug: Type.Optional(
          Type.String({
            pattern: '^(?![0-9]+$)[a-z0-9_\\-]+$',
            maxLength: 100,
            description: 'Uniquely identifies a project and is used for the interface.',
          }),
        ),
        platform: Type.Optional(
          Type.Union([Type.String({ description: 'The platform for the project' }), Type.Null()]),
        ),
        subjectPrefix: Type.Optional(
          Type.String({
            maxLength: 200,
            description: 'Custom prefix for emails from this project.',
          }),
        ),
        subjectTemplate: Type.Optional(
          Type.String({
            maxLength: 200,
            description:
              'The email subject to use (excluding the prefix) for individual alerts. Here are the list of variables you can use:\n- `$title`\n- `$shortID`\n- `$projectID`\n- `$orgID`\n- `${tag:key}` - such as `${tag:environment}` or `${tag:release}`.',
          }),
        ),
        resolveAge: Type.Optional(
          Type.Union([
            Type.Integer({
              description:
                "Automatically resolve an issue if it hasn't been seen for this many hours. Set to `0` to disable auto-resolve.",
            }),
            Type.Null(),
          ]),
        ),
        highlightContext: Type.Optional(
          Type.Record(Type.String(), Type.Any(), {
            description:
              "A JSON mapping of context types to lists of strings for their keys.\nE.g. `{'user': ['id', 'email']}`",
          }),
        ),
        highlightTags: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "A list of strings with tag keys to highlight on this project's issues.\nE.g. `['release', 'environment']`",
          }),
        ),
        verifySSL: Type.Optional(
          Type.Boolean({
            description:
              'Verify SSL certificates when delivering outbound webhooks and service hooks.',
          }),
        ),
        defaultEnvironment: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Environment selected by default when viewing this project.',
            }),
            Type.Null(),
          ]),
        ),
        dataScrubber: Type.Optional(
          Type.Boolean({
            description: 'Remove known sensitive values from events before storing them.',
          }),
        ),
        dataScrubberDefaults: Type.Optional(
          Type.Boolean({
            description: "Also scrub Sentry's built-in list of sensitive field names.",
          }),
        ),
        sensitiveFields: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Additional field names to scrub from events, beyond the defaults.',
          }),
        ),
        safeFields: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Field names to exempt from scrubbing, including the built-in defaults.',
          }),
        ),
        storeCrashReports: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: -1,
              maximum: 100,
              description:
                'Number of native crash report files to store per issue. Use `-1` for unlimited or `0` to store none.',
            }),
            Type.Null(),
          ]),
        ),
        relayPiiConfig: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Advanced data scrubbing rules, as a JSON string, applied before events are stored.',
            }),
            Type.Null(),
          ]),
        ),
        builtinSymbolSources: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Identifiers of Sentry-hosted symbol sources to use when symbolicating events.',
          }),
        ),
        symbolSources: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Custom symbol sources, as a JSON string, to use when symbolicating events.',
            }),
            Type.Null(),
          ]),
        ),
        enableNativeSourceServerMapping: Type.Optional(
          Type.Boolean({
            description:
              'Apply source server (srcsrv) information from native debug files to symbolicated frames.',
          }),
        ),
        scrubIPAddresses: Type.Optional(
          Type.Boolean({
            description: 'Discard client IP addresses rather than storing them on events.',
          }),
        ),
        groupingConfig: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Identifier of the grouping algorithm used to assign events to issues.',
            }),
            Type.Null(),
          ]),
        ),
        groupingEnhancements: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Grouping enhancement rules, as a newline-delimited config string, adjusting which stack frames contribute to an issue.',
            }),
            Type.Null(),
          ]),
        ),
        fingerprintingRules: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Fingerprinting rules, as a newline-delimited config string, controlling how events are grouped into issues.',
            }),
            Type.Null(),
          ]),
        ),
        secondaryGroupingConfig: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Grouping algorithm run alongside the primary one during a grouping migration.',
            }),
            Type.Null(),
          ]),
        ),
        secondaryGroupingExpiry: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 1,
              description:
                'Unix timestamp after which the secondary grouping algorithm stops running.',
            }),
            Type.Null(),
          ]),
        ),
        scrapeJavaScript: Type.Optional(
          Type.Boolean({
            description: 'Allow Sentry to fetch source files and source maps from your servers.',
          }),
        ),
        enableAutoReleaseCreation: Type.Optional(
          Type.Boolean({
            description:
              'Automatically create releases from ingested events. When disabled, releases must be created manually (e.g. via the Sentry CLI).',
          }),
        ),
        allowedDomains: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Origins permitted to send events to this project. Use `*` to allow any.',
          }),
        ),
        copy_from_project: Type.Optional(
          Type.Integer({
            description:
              'ID of a project whose settings, teams, and keys should be copied into this one.',
          }),
        ),
        dynamicSamplingBiases: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Union(
                [
                  Type.Literal('boostEnvironments'),
                  Type.Literal('boostKeyTransactions'),
                  Type.Literal('boostLatestRelease'),
                  Type.Literal('boostLowVolumeTransactions'),
                  Type.Literal('boostReplayId'),
                  Type.Literal('ignoreHealthChecks'),
                  Type.Literal('minimumSampleRate'),
                  Type.Literal('recalibrationRule'),
                ],
                {
                  description:
                    '* `boostEnvironments`\n* `boostKeyTransactions`\n* `boostLatestRelease`\n* `boostLowVolumeTransactions`\n* `boostReplayId`\n* `ignoreHealthChecks`\n* `minimumSampleRate`\n* `recalibrationRule`',
                },
              ),
              active: Type.Optional(Type.Boolean({ default: false })),
            }),
            {
              description:
                'Per-bias toggles adjusting which transactions dynamic sampling favors retaining.',
            },
          ),
        ),
        tempestFetchScreenshots: Type.Optional(
          Type.Boolean({
            description:
              'Fetch screenshots attached to console crash reports. Requires the Tempest feature.',
          }),
        ),
        scmSourceContextEnabled: Type.Optional(
          Type.Boolean({
            description:
              'Enable on-demand source context fetching from SCM integrations for stack traces.',
          }),
        ),
        debugFilesRole: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('member'),
                Type.Literal('admin'),
                Type.Literal('manager'),
                Type.Literal('owner'),
              ],
              {
                description:
                  'The role required to download debug information files, ProGuard mappings and source maps. If not set, inherits from organization setting.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
              },
            ),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/code-mapping-prefixes/stack/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.Array(Type.Union([Type.Literal('codeMapping'), Type.Literal('ownershipSyntax')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        raw: Type.String({ description: 'The raw contents of the CODEOWNERS file.' }),
        codeMappingId: Type.String({
          description:
            'The ID of the code mapping used to translate repository paths to stack trace paths.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/:codeowners_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        codeowners_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/:codeowners_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        codeowners_id: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        raw: Type.Optional(
          Type.String({ description: 'The raw contents of the CODEOWNERS file.' }),
        ),
        codeMappingId: Type.Optional(
          Type.String({
            description:
              'The ID of the code mapping used to translate repository paths to stack trace paths.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/:codeowners_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        codeowners_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        id: Type.String({ description: 'The ID of the filter.', readOnly: true }),
        dataType: Type.Union(
          [
            Type.Literal('all'),
            Type.Literal('error'),
            Type.Literal('log'),
            Type.Literal('metric'),
            Type.Literal('span'),
          ],
          {
            description:
              'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
          },
        ),
        conditions: Type.Array(
          Type.Object({
            type: Type.Union(
              [
                Type.Literal('error_type'),
                Type.Literal('error_message'),
                Type.Literal('log_message'),
                Type.Literal('metric_name'),
                Type.Literal('release'),
                Type.Literal('environment'),
                Type.Literal('ip_address'),
                Type.Literal('geo_country_code'),
              ],
              {
                description:
                  'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
              },
            ),
            operator: Type.Optional(
              Type.Union(
                [
                  Type.Literal('glob'),
                  Type.Literal('equals'),
                  Type.Literal('starts_with'),
                  Type.Literal('contains'),
                  Type.Literal('ends_with'),
                  Type.Literal('does_not_start_with'),
                  Type.Literal('does_not_contain'),
                  Type.Literal('does_not_end_with'),
                  Type.Literal('cidr'),
                  Type.Literal('not_cidr'),
                  Type.Literal('gt'),
                  Type.Literal('gte'),
                  Type.Literal('lt'),
                  Type.Literal('lte'),
                ],
                {
                  description:
                    'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                },
              ),
            ),
            value: Type.Array(Type.String(), {
              description:
                'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
            }),
          }),
          {
            description:
              "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          },
        ),
        dateCreated: Type.String({
          format: 'date-time',
          description: 'When the filter was created.',
          readOnly: true,
        }),
        dateUpdated: Type.String({
          format: 'date-time',
          description: 'When the filter was last changed.',
          readOnly: true,
        }),
        legacyFilter: Type.Union([
          Type.String({
            description:
              'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
            readOnly: true,
          }),
          Type.Null(),
        ]),
        name: Type.Optional(
          Type.Union([
            Type.String({ maxLength: 256, description: 'A human-readable label for the filter.' }),
            Type.Null(),
          ]),
        ),
        active: Type.Optional(
          Type.Boolean({
            description:
              'Whether the filter drops matching data. An inactive filter is kept but ignored.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/:filter_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        filter_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/:filter_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        filter_id: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        id: Type.String({ description: 'The ID of the filter.', readOnly: true }),
        dataType: Type.Union(
          [
            Type.Literal('all'),
            Type.Literal('error'),
            Type.Literal('log'),
            Type.Literal('metric'),
            Type.Literal('span'),
          ],
          {
            description:
              'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
          },
        ),
        conditions: Type.Array(
          Type.Object({
            type: Type.Union(
              [
                Type.Literal('error_type'),
                Type.Literal('error_message'),
                Type.Literal('log_message'),
                Type.Literal('metric_name'),
                Type.Literal('release'),
                Type.Literal('environment'),
                Type.Literal('ip_address'),
                Type.Literal('geo_country_code'),
              ],
              {
                description:
                  'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
              },
            ),
            operator: Type.Optional(
              Type.Union(
                [
                  Type.Literal('glob'),
                  Type.Literal('equals'),
                  Type.Literal('starts_with'),
                  Type.Literal('contains'),
                  Type.Literal('ends_with'),
                  Type.Literal('does_not_start_with'),
                  Type.Literal('does_not_contain'),
                  Type.Literal('does_not_end_with'),
                  Type.Literal('cidr'),
                  Type.Literal('not_cidr'),
                  Type.Literal('gt'),
                  Type.Literal('gte'),
                  Type.Literal('lt'),
                  Type.Literal('lte'),
                ],
                {
                  description:
                    'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                },
              ),
            ),
            value: Type.Array(Type.String(), {
              description:
                'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
            }),
          }),
          {
            description:
              "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          },
        ),
        dateCreated: Type.String({
          format: 'date-time',
          description: 'When the filter was created.',
          readOnly: true,
        }),
        dateUpdated: Type.String({
          format: 'date-time',
          description: 'When the filter was last changed.',
          readOnly: true,
        }),
        legacyFilter: Type.Union([
          Type.String({
            description:
              'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
            readOnly: true,
          }),
          Type.Null(),
        ]),
        name: Type.Optional(
          Type.Union([
            Type.String({ maxLength: 256, description: 'A human-readable label for the filter.' }),
            Type.Null(),
          ]),
        ),
        active: Type.Optional(
          Type.Boolean({
            description:
              'Whether the filter drops matching data. An inactive filter is kept but ignored.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/:filter_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        filter_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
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
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        environmentNames: Type.Array(Type.String(), {
          maxItems: 1000,
          description: 'List of environment names to update. Maximum 1000.',
        }),
        isHidden: Type.Boolean({
          description: 'Specify `true` to hide or `false` to show the specified environments.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments/:environment/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        environment: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments/:environment/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        environment: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        isHidden: Type.Boolean({
          description:
            'Specify `true` to make the environment visible or `false` to make the environment hidden.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        statsPeriod: Type.Optional(Type.String()),
        statsPeriodStart: Type.Optional(Type.String()),
        statsPeriodEnd: Type.Optional(Type.String()),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        event_id: Type.String({ pattern: '^[0-9a-f]{32}$' }),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id/attachments/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        event_id: Type.String({ pattern: '^[0-9a-f]{32}$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id/attachments/:attachment_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        event_id: Type.String({ pattern: '^[0-9a-f]{32}$' }),
        attachment_id: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ download: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id/source-map-debug/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        event_id: Type.String({ pattern: '^[0-9a-f]{32}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/files/difs/assemble/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Record(
        Type.String(),
        Type.Object({
          name: Type.String({
            description:
              'The file name. A ProGuard mapping without `debug_id` can carry it in the name, as in `/proguard/mapping-<uuid>.txt`.',
          }),
          chunks: Type.Array(Type.String({ pattern: '^[0-9a-f]{40}$' }), {
            description:
              "The SHA-1 checksums of the file's chunks, in order. Upload missing chunks with the chunk upload endpoint. Send an empty list to poll the file's state.",
          }),
          debug_id: Type.Optional(
            Type.String({
              pattern: '^[A-Fa-f0-9-]+$',
              description:
                'The debug ID to store the file under, overriding the one read from the file.',
            }),
          ),
        }),
        { description: 'The files to assemble, keyed by the SHA-1 checksum of each whole file.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/files/dsyms/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        debug_id: Type.Optional(Type.String()),
        code_id: Type.Optional(Type.String()),
        file_formats: Type.Optional(Type.Array(Type.String())),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/files/preprodartifacts/assemble/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          checksum: Type.String({
            pattern: '^[0-9a-f]{40}$',
            description: 'SHA-1 checksum of the whole build file.',
          }),
          chunks: Type.Array(Type.String({ pattern: '^[0-9a-f]{40}$' }), {
            description:
              "SHA-1 checksums of the file's chunks, in order. Upload missing chunks with the chunk upload endpoint first.",
          }),
          build_configuration: Type.Optional(
            Type.String({
              description: 'Name of the build configuration, such as `Release` or `Debug`.',
            }),
          ),
          release_notes: Type.Optional(
            Type.String({ description: 'Release notes to show with the build.' }),
          ),
          install_groups: Type.Optional(
            Type.Array(Type.String({ minLength: 1, maxLength: 255 }), {
              minItems: 1,
              maxItems: 16,
              uniqueItems: true,
              description: 'Install groups that can install the build.',
            }),
          ),
          head_sha: Type.Optional(
            Type.String({
              pattern: '^(|[0-9a-f]{40})$',
              description: 'SHA of the commit the build was made from.',
            }),
          ),
          base_sha: Type.Optional(
            Type.String({
              pattern: '^(|[0-9a-f]{40})$',
              description:
                'SHA of the commit to compare against, such as the merge base of a pull request. Requires `head_sha`.',
            }),
          ),
          provider: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'VCS provider of the repository, such as `github`.',
            }),
          ),
          head_repo_name: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'Name of the repository the build was made from, such as `owner/repo`.',
            }),
          ),
          base_repo_name: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'Name of the repository of the base commit, such as `owner/repo`.',
            }),
          ),
          head_ref: Type.Optional(
            Type.String({
              pattern:
                '^(?:(?!/)(?!.*/$)(?!.*\\.$)(?!.*//)(?!.*\\.\\.)(?!(?:.*/)?\\.)(?!.*\\.lock(?:/|$))(?!.*@\\{)(?!@$)[^\\x00-\\x20\\x7f~^:?*\\[\\\\]+)?$',
              maxLength: 255,
              description: 'Branch or ref the build was made from, such as `feature/xyz`.',
            }),
          ),
          base_ref: Type.Optional(
            Type.String({
              pattern:
                '^(?:(?!/)(?!.*/$)(?!.*\\.$)(?!.*//)(?!.*\\.\\.)(?!(?:.*/)?\\.)(?!.*\\.lock(?:/|$))(?!.*@\\{)(?!@$)[^\\x00-\\x20\\x7f~^:?*\\[\\\\]+)?$',
              maxLength: 255,
              description: 'Branch or ref of the base commit, such as `main`.',
            }),
          ),
          pr_number: Type.Optional(
            Type.Integer({
              minimum: 1,
              description: 'Number of the pull request the build belongs to.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/filters/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/filters/:filter_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        filter_id: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        active: Type.Optional(
          Type.Boolean({
            description:
              'Toggle the browser-extensions, localhost, filtered-transaction, or web-crawlers filter on or off.',
          }),
        ),
        subfilters: Type.Optional(
          Type.Array(
            Type.Union(
              [
                Type.Literal('ie'),
                Type.Literal('edge'),
                Type.Literal('safari'),
                Type.Literal('firefox'),
                Type.Literal('chrome'),
                Type.Literal('opera'),
                Type.Literal('android'),
                Type.Literal('opera_mini'),
                Type.Literal('ie_pre_9'),
                Type.Literal('ie9'),
                Type.Literal('ie10'),
                Type.Literal('ie11'),
                Type.Literal('opera_pre_15'),
                Type.Literal('android_pre_4'),
                Type.Literal('safari_pre_6'),
                Type.Literal('opera_mini_pre_8'),
                Type.Literal('edge_pre_79'),
              ],
              {
                description:
                  '* `ie`\n* `edge`\n* `safari`\n* `firefox`\n* `chrome`\n* `opera`\n* `android`\n* `opera_mini`\n* `ie_pre_9`\n* `ie9`\n* `ie10`\n* `ie11`\n* `opera_pre_15`\n* `android_pre_4`\n* `safari_pre_6`\n* `opera_mini_pre_8`\n* `edge_pre_79`',
              },
            ),
            {
              description:
                '\nSpecifies which legacy browser filters should be active. Anything excluded from the list will be\ndisabled. The options are:\n- `ie` - Internet Explorer Version 11 and lower\n- `edge` - Edge Version 110 and lower\n- `safari` - Safari Version 15 and lower\n- `firefox` - Firefox Version 110 and lower\n- `chrome` - Chrome Version 110 and lower\n- `opera` - Opera Version 99 and lower\n- `android` - Android Version 3 and lower\n- `opera_mini` - Opera Mini Version 34 and lower\n\nDeprecated options:\n- `ie_pre_9` - Internet Explorer Version 8 and lower\n- `ie9` - Internet Explorer Version 9\n- `ie10` - Internet Explorer Version 10\n- `ie11` - Internet Explorer Version 11\n- `safari_pre_6` - Safari Version 5 and lower\n- `opera_pre_15` - Opera Version 14 and lower\n- `opera_mini_pre_8` - Opera Mini Version 8 and lower\n- `android_pre_4` - Android Version 3 and lower\n- `edge_pre_79` - Edge Version 18 and lower (non Chromium based)\n',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ minLength: 1 })),
        status: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 64,
              description:
                'The optional name of the key. If not provided it will be automatically generated.',
            }),
            Type.Null(),
          ]),
        ),
        rateLimit: Type.Optional(
          Type.Object(
            {
              count: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
              window: Type.Optional(
                Type.Union([Type.Integer({ minimum: 0, maximum: 86400 }), Type.Null()]),
              ),
            },
            {
              description:
                'Applies a rate limit to cap the number of errors accepted during a given time window. To\ndisable entirely set `rateLimit` to null.\n```json\n{\n    "rateLimit": {\n        "window": 7200, // time in seconds\n        "count": 1000 // error cap\n    }\n}\n```',
            },
          ),
        ),
        useCase: Type.Optional(
          Type.Union(
            [
              Type.Literal('user'),
              Type.Literal('profiling'),
              Type.Literal('tempest'),
              Type.Literal('demo'),
            ],
            { description: '* `user`\n* `profiling`\n* `tempest`\n* `demo`', default: 'user' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/:key_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        key_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/:key_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        key_id: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ description: 'The name for the client key' })),
        isActive: Type.Optional(
          Type.Boolean({ description: 'Activate or deactivate the client key.' }),
        ),
        rateLimit: Type.Optional(
          Type.Object(
            {
              count: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
              window: Type.Optional(
                Type.Union([Type.Integer({ minimum: 0, maximum: 86400 }), Type.Null()]),
              ),
            },
            {
              description:
                'Applies a rate limit to cap the number of errors accepted during a given time window. To\ndisable entirely set `rateLimit` to null.\n```json\n{\n    "rateLimit": {\n        "window": 7200, // time in seconds\n        "count": 1000 // error cap\n    }\n}\n```',
            },
          ),
        ),
        browserSdkVersion: Type.Optional(
          Type.Union([Type.Literal('latest'), Type.Literal('7.x')], {
            description:
              'The Sentry Javascript SDK version to use. The currently supported options are:\n\n* `latest` - Most recent version\n* `7.x` - Version 7 releases',
          }),
        ),
        dynamicSdkLoaderOptions: Type.Optional(
          Type.Object(
            {
              hasReplay: Type.Optional(Type.Boolean()),
              hasPerformance: Type.Optional(Type.Boolean()),
              hasDebug: Type.Optional(Type.Boolean()),
              hasFeedback: Type.Optional(Type.Boolean()),
              hasLogsAndMetrics: Type.Optional(Type.Boolean()),
            },
            {
              description:
                'Configures multiple options for the Javascript Loader Script.\n- `Performance Monitoring`\n- `Debug Bundles & Logging`\n- `Session Replay` - Note that the loader will load the ES6 bundle instead of the ES5 bundle.\n- `User Feedback` - Note that the loader will load the ES6 bundle instead of the ES5 bundle.\n- `Logs and Metrics` - Note that the loader will load the ES6 bundle instead of the ES5 bundle. Requires SDK >= 10.0.0.\n```json\n{\n    "dynamicSdkLoaderOptions": {\n        "hasReplay": true,\n        "hasPerformance": true,\n        "hasDebug": true,\n        "hasFeedback": true,\n        "hasLogsAndMetrics": true\n    }\n}\n```',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/:key_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        key_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/members/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        monitor_id_or_slug: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        monitor_id_or_slug: Type.String(),
      }),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        monitor_id_or_slug: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ environment: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug/checkins/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        monitor_id_or_slug: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/ownership/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/ownership/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        raw: Type.Optional(
          Type.String({
            description:
              'Raw input for ownership configuration. See the [Ownership Rules Documentation](/product/issues/ownership-rules/) to learn more.',
          }),
        ),
        fallthrough: Type.Optional(
          Type.Boolean({
            description:
              'A boolean determining who to assign ownership to when an ownership rule has no match. If set to `True`, all project members are made owners. Otherwise, no owners are set.',
          }),
        ),
        autoAssignment: Type.Optional(
          Type.String({
            description:
              'Auto-assignment settings. The available options are:\n- Auto Assign to Issue Owner\n- Auto Assign to Suspect Commits\n- Turn off Auto-Assignment',
          }),
        ),
        codeownersAutoSync: Type.Optional(
          Type.Boolean({
            description: 'Set to `True` to sync issue owners with CODEOWNERS updates in a release.',
            default: true,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/size-analysis/status-check-rules/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/size-analysis/status-checks/skip/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        sha: Type.String({
          pattern: '^[0-9a-f]{40}$',
          maxLength: 40,
          description: 'The full 40-character lowercase commit SHA.',
        }),
        repository: Type.String({
          maxLength: 255,
          description: 'The repository name in `owner/name` format.',
        }),
        provider: Type.Union([Type.Literal('github'), Type.Literal('github_enterprise')], {
          description: 'The repository integration provider.\n\n* `github`\n* `github_enterprise`',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/snapshots/status-check-rules/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/snapshots/status-checks/skip/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        sha: Type.String({
          pattern: '^[0-9a-f]{40}$',
          maxLength: 40,
          description: 'The full 40-character lowercase commit SHA.',
        }),
        repository: Type.String({
          maxLength: 255,
          description: 'The repository name in `owner/name` format.',
        }),
        provider: Type.Union([Type.Literal('github'), Type.Literal('github_enterprise')], {
          description: 'The repository integration provider.\n\n* `github`\n* `github_enterprise`',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprodartifacts/build-distribution/latest/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        appId: Type.String({ minLength: 1 }),
        platform: Type.Union([Type.Literal('apple'), Type.Literal('android')]),
        buildVersion: Type.Optional(Type.String({ minLength: 1 })),
        buildNumber: Type.Optional(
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
        mainBinaryIdentifier: Type.Optional(Type.String({ minLength: 1 })),
        buildConfiguration: Type.Optional(Type.String({ minLength: 1 })),
        codesigningType: Type.Optional(Type.String({ minLength: 1 })),
        installGroups: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprodartifacts/snapshots/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        app_id: Type.String({
          maxLength: 255,
          description: 'ID of the app the snapshot belongs to, such as `com.example.app`.',
        }),
        images: Type.Record(
          Type.String(),
          Type.Object({
            content_hash: Type.String({
              description: 'Hash of the uploaded image file, which identifies the image.',
            }),
            display_name: Type.Optional(
              Type.Union([
                Type.String({ description: 'Name to show for the image.' }),
                Type.Null(),
              ]),
            ),
            group: Type.Optional(
              Type.Union([
                Type.String({ description: 'Group to show the image in, such as a device name.' }),
                Type.Null(),
              ]),
            ),
            width: Type.Integer({ minimum: 0, description: 'Width in pixels.' }),
            height: Type.Integer({ minimum: 0, description: 'Height in pixels.' }),
            diff_threshold: Type.Optional(
              Type.Union([
                Type.Number({
                  minimum: 0,
                  exclusiveMaximum: 1,
                  description: "Overrides the snapshot's `diff_threshold` for this image.",
                }),
                Type.Null(),
              ]),
            ),
            description: Type.Optional(
              Type.Union([Type.String({ description: 'Description of the image.' }), Type.Null()]),
            ),
            tags: Type.Optional(
              Type.Union([
                Type.Union([Type.Record(Type.String(), Type.String()), Type.Array(Type.String())], {
                  description:
                    'Tags of the image, as an object of names to values or a list of names.',
                }),
                Type.Null(),
              ]),
            ),
            canvas_theme: Type.Optional(
              Type.Union([
                Type.Union([Type.Literal('light'), Type.Literal('dark')], {
                  description: 'Theme the image was rendered in. Other values count as not set.',
                }),
                Type.Null(),
              ]),
            ),
          }),
          {
            maxProperties: 100000,
            description: "Metadata of the snapshot's images, keyed by image file name.",
          },
        ),
        diff_threshold: Type.Optional(
          Type.Number({
            minimum: 0,
            exclusiveMaximum: 1,
            description:
              'Fraction of changed pixels, from 0 up to but not including 1, above which an image counts as changed. Images can override it.',
          }),
        ),
        selective: Type.Optional(
          Type.Boolean({
            description:
              "Whether the snapshot holds only some of the app's images. Requires `base_sha`.",
          }),
        ),
        all_image_file_names: Type.Optional(
          Type.Array(Type.String(), {
            maxItems: 100000,
            description:
              "File names of all the app's images, including the ones a selective snapshot leaves out. Requires `selective`, and must include every key of `images`.",
          }),
        ),
        head_sha: Type.Optional(
          Type.String({
            pattern: '^(|[0-9a-f]{40})$',
            description: 'SHA of the commit the build was made from.',
          }),
        ),
        base_sha: Type.Optional(
          Type.String({
            pattern: '^(|[0-9a-f]{40})$',
            description:
              'SHA of the commit to compare against, such as the merge base of a pull request. Requires `head_sha`.',
          }),
        ),
        provider: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'VCS provider of the repository, such as `github`.',
          }),
        ),
        head_repo_name: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'Name of the repository the build was made from, such as `owner/repo`.',
          }),
        ),
        base_repo_name: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'Name of the repository of the base commit, such as `owner/repo`.',
          }),
        ),
        head_ref: Type.Optional(
          Type.String({
            pattern:
              '^(?:(?!/)(?!.*/$)(?!.*\\.$)(?!.*//)(?!.*\\.\\.)(?!(?:.*/)?\\.)(?!.*\\.lock(?:/|$))(?!.*@\\{)(?!@$)[^\\x00-\\x20\\x7f~^:?*\\[\\\\]+)?$',
            maxLength: 255,
            description: 'Branch or ref the build was made from, such as `feature/xyz`.',
          }),
        ),
        base_ref: Type.Optional(
          Type.String({
            pattern:
              '^(?:(?!/)(?!.*/$)(?!.*\\.$)(?!.*//)(?!.*\\.\\.)(?!(?:.*/)?\\.)(?!.*\\.lock(?:/|$))(?!.*@\\{)(?!@$)[^\\x00-\\x20\\x7f~^:?*\\[\\\\]+)?$',
            maxLength: 255,
            description: 'Branch or ref of the base commit, such as `main`.',
          }),
        ),
        pr_number: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: 'Number of the pull request the build belongs to.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/profiling/profiles/:profile_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        profile_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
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
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/commits/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        version: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ cursor: Type.Optional(Type.String({ minLength: 1 })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        version: Type.String(),
      }),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        version: Type.String(),
      }),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/:file_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        version: Type.String(),
        file_id: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ download: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/:file_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/:file_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        version: Type.String(),
        file_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/completion/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        replay_id: Type.String({ pattern: '^[0-9a-f]{32}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/clicks/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        replay_id: Type.String({ pattern: '^[0-9a-f]{32}$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ minLength: 1 })),
        environment: Type.Optional(Type.Array(Type.String())),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/recording-segments/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        replay_id: Type.String({ pattern: '^[0-9a-f]{32}$' }),
      }),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/recording-segments/:segment_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        replay_id: Type.String({ pattern: '^[0-9a-f]{32}$' }),
        segment_id: Codec(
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/viewed-by/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        replay_id: Type.String({ pattern: '^[0-9a-f]{32}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/jobs/delete/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/jobs/delete/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        data: Type.Object({
          rangeStart: Type.String({ format: 'date-time' }),
          rangeEnd: Type.String({ format: 'date-time' }),
          environments: Type.Array(Type.String()),
          query: Type.Union([Type.String(), Type.Null()]),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/jobs/delete/:job_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        job_id: Codec(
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/repo/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator('query', Type.Object({ includeMappingCount: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/repo/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        repositoryId: Type.Integer({ description: 'The ID of the repository to link.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/seer/repos/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        sortBy: Type.Optional(
          Type.Union([
            Type.Literal('-name'),
            Type.Literal('-provider'),
            Type.Literal('name'),
            Type.Literal('provider'),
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
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/seer/repos/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          repos: Type.Array(
            Type.Object(
              {
                repository_id: Type.Integer({
                  description: 'The ID of an active, supported repository in the organization.',
                }),
                branch_name: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        "The branch Seer works from in this repository. Leave empty to use the repository's default branch.",
                    }),
                    Type.Null(),
                  ]),
                ),
                instructions: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'Extra context Seer should use when working with this repository.',
                    }),
                    Type.Null(),
                  ]),
                ),
                branch_overrides: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        tag_name: Type.String({ description: 'Event tag key to match.' }),
                        tag_value: Type.String({ description: 'Event tag value to match.' }),
                        branch_name: Type.String({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/seer/repos/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          repos: Type.Array(
            Type.Object(
              {
                repository_id: Type.Integer({
                  description: 'The ID of an active, supported repository in the organization.',
                }),
                branch_name: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        "The branch Seer works from in this repository. Leave empty to use the repository's default branch.",
                    }),
                    Type.Null(),
                  ]),
                ),
                instructions: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'Extra context Seer should use when working with this repository.',
                    }),
                    Type.Null(),
                  ]),
                ),
                branch_overrides: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        tag_name: Type.String({ description: 'Event tag key to match.' }),
                        tag_value: Type.String({ description: 'Event tag value to match.' }),
                        branch_name: Type.String({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/stacktrace-link/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        file: Type.String(),
        platform: Type.Optional(Type.String()),
        absPath: Type.Optional(Type.String()),
        commitId: Type.Optional(Type.String()),
        sdkName: Type.Optional(Type.String()),
        module: Type.Optional(Type.String()),
        package: Type.Optional(Type.String()),
        lineNo: Type.Optional(Type.String()),
        groupId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/stats/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        stat: Type.Optional(
          Type.Union([
            Type.Literal('blacklisted'),
            Type.Literal('generated'),
            Type.Literal('received'),
            Type.Literal('rejected'),
          ]),
        ),
        since: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        until: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        resolution: Type.Optional(
          Type.Union([Type.Literal('10s'), Type.Literal('1d'), Type.Literal('1h')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator('query', Type.Object({ id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator('query', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        type: Type.Union(
          [Type.Literal('http'), Type.Literal('gcs'), Type.Literal('s3'), Type.Literal('azure')],
          {
            description:
              'The type of the source.\n\n* `http` - SymbolServer (HTTP)\n* `gcs` - Google Cloud Storage\n* `s3` - Amazon S3\n* `azure` - Azure Blob Storage',
          },
        ),
        name: Type.String({ description: 'The human-readable name of the source.' }),
        id: Type.Optional(
          Type.String({
            description:
              "The internal ID of the source. Must be distinct from all other source IDs and cannot start with '`sentry:`'. If this is not provided, a new UUID will be generated.",
          }),
        ),
        layout: Type.Optional(
          Type.Object(
            {
              type: Type.Union(
                [
                  Type.Literal('native'),
                  Type.Literal('symstore'),
                  Type.Literal('symstore_index2'),
                  Type.Literal('ssqp'),
                  Type.Literal('unified'),
                  Type.Literal('debuginfod'),
                  Type.Literal('slashsymbols'),
                  Type.Literal('nnsymstore'),
                ],
                {
                  description:
                    "The source's layout type.\n\n* `native`\n* `symstore`\n* `symstore_index2`\n* `ssqp`\n* `unified`\n* `debuginfod`\n* `slashsymbols`\n* `nnsymstore`",
                },
              ),
              casing: Type.Union(
                [Type.Literal('lowercase'), Type.Literal('uppercase'), Type.Literal('default')],
                {
                  description:
                    "The source's casing rules.\n\n* `lowercase`\n* `uppercase`\n* `default`",
                },
              ),
            },
            {
              description:
                'Layout settings for the source. This is required for HTTP, GCS, and S3 sources.\n\n**`type`** ***(string)*** - The layout of the folder structure. The options are:\n- `native` - Platform-Specific (SymStore / GDB / LLVM)\n- `symstore` - Microsoft SymStore\n- `symstore_index2` - Microsoft SymStore (with index2.txt)\n- `ssqp` - Microsoft SSQP\n- `unified` - Unified Symbol Server Layout\n- `debuginfod` - debuginfod\n- `nnsymstore` - Nintendo Symbol Store\n\n**`casing`** ***(string)*** - The layout of the folder structure. The options are:\n- `default` - Default (mixed case)\n- `uppercase` - Uppercase\n- `lowercase` - Lowercase\n\n```json\n{\n    "layout": {\n        "type": "native"\n        "casing": "default"\n    }\n}\n```',
            },
          ),
        ),
        filters: Type.Optional(
          Type.Object(
            {
              filetypes: Type.Optional(
                Type.Array(
                  Type.Union(
                    [
                      Type.Literal('pe'),
                      Type.Literal('pdb'),
                      Type.Literal('portablepdb'),
                      Type.Literal('mach_debug'),
                      Type.Literal('mach_code'),
                      Type.Literal('elf_debug'),
                      Type.Literal('elf_code'),
                      Type.Literal('wasm_debug'),
                      Type.Literal('wasm_code'),
                      Type.Literal('breakpad'),
                      Type.Literal('sourcebundle'),
                      Type.Literal('uuidmap'),
                      Type.Literal('bcsymbolmap'),
                      Type.Literal('il2cpp'),
                      Type.Literal('proguard'),
                      Type.Literal('dartsymbolmap'),
                    ],
                    {
                      description:
                        '* `pe`\n* `pdb`\n* `portablepdb`\n* `mach_debug`\n* `mach_code`\n* `elf_debug`\n* `elf_code`\n* `wasm_debug`\n* `wasm_code`\n* `breakpad`\n* `sourcebundle`\n* `uuidmap`\n* `bcsymbolmap`\n* `il2cpp`\n* `proguard`\n* `dartsymbolmap`',
                    },
                  ),
                  { description: 'The file types enabled for the source.' },
                ),
              ),
              path_patterns: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'The debug and code file paths enabled for the source.',
                }),
              ),
              requires_checksum: Type.Optional(
                Type.Boolean({ description: 'Whether the source requires debug checksums.' }),
              ),
            },
            {
              description:
                'Filter settings for the source. This is optional for all sources.\n\n**`filetypes`** ***(list)*** - A list of file types that can be found on this source. If this is left empty, all file types will be enabled. The options are:\n- `pe` - Windows executable files\n- `pdb` - Windows debug files\n- `portablepdb` - .NET portable debug files\n- `mach_code` - MacOS executable files\n- `mach_debug` - MacOS debug files\n- `elf_code` - ELF executable files\n- `elf_debug` - ELF debug files\n- `wasm_code` - WASM executable files\n- `wasm_debug` - WASM debug files\n- `breakpad` - Breakpad symbol files\n- `sourcebundle` - Source code bundles\n- `uuidmap` - Apple UUID mapping files\n- `bcsymbolmap` - Apple bitcode symbol maps\n- `il2cpp` - Unity IL2CPP mapping files\n- `proguard` - ProGuard mapping files\n\n**`path_patterns`** ***(list)*** - A list of glob patterns to check against the debug and code file paths of debug files. Only files that match one of these patterns will be requested from the source. If this is left empty, no path-based filtering takes place.\n\n**`requires_checksum`** ***(boolean)*** - Whether this source requires a debug checksum to be sent with each request. Defaults to `false`.\n\n```json\n{\n    "filters": {\n        "filetypes": ["pe", "pdb", "portablepdb"],\n        "path_patterns": ["*ffmpeg*"]\n    }\n}\n```',
            },
          ),
        ),
        url: Type.Optional(
          Type.String({
            description: "The source's URL. Optional for HTTP sources, invalid for all others.",
          }),
        ),
        username: Type.Optional(
          Type.String({
            description:
              'The user name for accessing the source. Optional for HTTP sources, invalid for all others.',
          }),
        ),
        password: Type.Optional(
          Type.String({
            description:
              'The password for accessing the source. Optional for HTTP sources, invalid for all others.',
          }),
        ),
        bucket: Type.Optional(
          Type.String({
            description:
              'The GCS or S3 bucket where the source resides. Required for GCS and S3 source, invalid for HTTP sources.',
          }),
        ),
        region: Type.Optional(
          Type.Union(
            [
              Type.Literal('us-east-2'),
              Type.Literal('us-east-1'),
              Type.Literal('us-west-1'),
              Type.Literal('us-west-2'),
              Type.Literal('ap-east-1'),
              Type.Literal('ap-south-1'),
              Type.Literal('ap-northeast-2'),
              Type.Literal('ap-southeast-1'),
              Type.Literal('ap-southeast-2'),
              Type.Literal('ap-northeast-1'),
              Type.Literal('ca-central-1'),
              Type.Literal('cn-north-1'),
              Type.Literal('cn-northwest-1'),
              Type.Literal('eu-central-1'),
              Type.Literal('eu-west-1'),
              Type.Literal('eu-west-2'),
              Type.Literal('eu-west-3'),
              Type.Literal('eu-north-1'),
              Type.Literal('sa-east-1'),
              Type.Literal('us-gov-east-1'),
              Type.Literal('us-gov-west-1'),
            ],
            {
              description:
                "The source's [S3 region](https://docs.aws.amazon.com/general/latest/gr/s3.html). Required for S3 sources, invalid for all others.\n\n* `us-east-2` - US East (Ohio)\n* `us-east-1` - US East (N. Virginia)\n* `us-west-1` - US West (N. California)\n* `us-west-2` - US West (Oregon)\n* `ap-east-1` - Asia Pacific (Hong Kong)\n* `ap-south-1` - Asia Pacific (Mumbai)\n* `ap-northeast-2` - Asia Pacific (Seoul)\n* `ap-southeast-1` - Asia Pacific (Singapore)\n* `ap-southeast-2` - Asia Pacific (Sydney)\n* `ap-northeast-1` - Asia Pacific (Tokyo)\n* `ca-central-1` - Canada (Central)\n* `cn-north-1` - China (Beijing)\n* `cn-northwest-1` - China (Ningxia)\n* `eu-central-1` - EU (Frankfurt)\n* `eu-west-1` - EU (Ireland)\n* `eu-west-2` - EU (London)\n* `eu-west-3` - EU (Paris)\n* `eu-north-1` - EU (Stockholm)\n* `sa-east-1` - South America (São Paulo)\n* `us-gov-east-1` - AWS GovCloud (US-East)\n* `us-gov-west-1` - AWS GovCloud (US)",
            },
          ),
        ),
        access_key: Type.Optional(
          Type.String({
            description:
              'The [AWS Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
          }),
        ),
        secret_key: Type.Optional(
          Type.String({
            description:
              'The [AWS Secret Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
          }),
        ),
        prefix: Type.Optional(
          Type.String({
            description:
              'The GCS, Azure or [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html) prefix. Optional for GCS, Azure and S3 sources, invalid for HTTP.',
          }),
        ),
        client_email: Type.Optional(
          Type.String({
            description:
              'The GCS email address for authentication. Required for GCS sources, invalid for all others.',
          }),
        ),
        private_key: Type.Optional(
          Type.String({
            description:
              'The GCS private key. Required for GCS sources if not using impersonated tokens. Invalid for all others.',
          }),
        ),
        account: Type.Optional(
          Type.String({
            description:
              'The Azure storage account name. Required for Azure sources, invalid for all others.',
          }),
        ),
        container: Type.Optional(
          Type.String({
            description:
              'The Azure blob container name. Required for Azure sources, invalid for all others.',
          }),
        ),
        tenant_id: Type.Optional(
          Type.String({
            description:
              'The Microsoft Entra tenant ID. Required for Azure sources, invalid for all others.',
          }),
        ),
        client_id: Type.Optional(
          Type.String({
            description:
              'The Microsoft Entra application (client) ID. Required for Azure sources, invalid for all others.',
          }),
        ),
        client_secret: Type.Optional(
          Type.String({
            description:
              'The Microsoft Entra client secret. Required for Azure sources, invalid for all others.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        type: Type.Union(
          [Type.Literal('http'), Type.Literal('gcs'), Type.Literal('s3'), Type.Literal('azure')],
          {
            description:
              'The type of the source.\n\n* `http` - SymbolServer (HTTP)\n* `gcs` - Google Cloud Storage\n* `s3` - Amazon S3\n* `azure` - Azure Blob Storage',
          },
        ),
        name: Type.String({ description: 'The human-readable name of the source.' }),
        id: Type.Optional(
          Type.String({
            description:
              "The internal ID of the source. Must be distinct from all other source IDs and cannot start with '`sentry:`'. If this is not provided, a new UUID will be generated.",
          }),
        ),
        layout: Type.Optional(
          Type.Object(
            {
              type: Type.Union(
                [
                  Type.Literal('native'),
                  Type.Literal('symstore'),
                  Type.Literal('symstore_index2'),
                  Type.Literal('ssqp'),
                  Type.Literal('unified'),
                  Type.Literal('debuginfod'),
                  Type.Literal('slashsymbols'),
                  Type.Literal('nnsymstore'),
                ],
                {
                  description:
                    "The source's layout type.\n\n* `native`\n* `symstore`\n* `symstore_index2`\n* `ssqp`\n* `unified`\n* `debuginfod`\n* `slashsymbols`\n* `nnsymstore`",
                },
              ),
              casing: Type.Union(
                [Type.Literal('lowercase'), Type.Literal('uppercase'), Type.Literal('default')],
                {
                  description:
                    "The source's casing rules.\n\n* `lowercase`\n* `uppercase`\n* `default`",
                },
              ),
            },
            {
              description:
                'Layout settings for the source. This is required for HTTP, GCS, and S3 sources.\n\n**`type`** ***(string)*** - The layout of the folder structure. The options are:\n- `native` - Platform-Specific (SymStore / GDB / LLVM)\n- `symstore` - Microsoft SymStore\n- `symstore_index2` - Microsoft SymStore (with index2.txt)\n- `ssqp` - Microsoft SSQP\n- `unified` - Unified Symbol Server Layout\n- `debuginfod` - debuginfod\n- `nnsymstore` - Nintendo Symbol Store\n\n**`casing`** ***(string)*** - The layout of the folder structure. The options are:\n- `default` - Default (mixed case)\n- `uppercase` - Uppercase\n- `lowercase` - Lowercase\n\n```json\n{\n    "layout": {\n        "type": "native"\n        "casing": "default"\n    }\n}\n```',
            },
          ),
        ),
        filters: Type.Optional(
          Type.Object(
            {
              filetypes: Type.Optional(
                Type.Array(
                  Type.Union(
                    [
                      Type.Literal('pe'),
                      Type.Literal('pdb'),
                      Type.Literal('portablepdb'),
                      Type.Literal('mach_debug'),
                      Type.Literal('mach_code'),
                      Type.Literal('elf_debug'),
                      Type.Literal('elf_code'),
                      Type.Literal('wasm_debug'),
                      Type.Literal('wasm_code'),
                      Type.Literal('breakpad'),
                      Type.Literal('sourcebundle'),
                      Type.Literal('uuidmap'),
                      Type.Literal('bcsymbolmap'),
                      Type.Literal('il2cpp'),
                      Type.Literal('proguard'),
                      Type.Literal('dartsymbolmap'),
                    ],
                    {
                      description:
                        '* `pe`\n* `pdb`\n* `portablepdb`\n* `mach_debug`\n* `mach_code`\n* `elf_debug`\n* `elf_code`\n* `wasm_debug`\n* `wasm_code`\n* `breakpad`\n* `sourcebundle`\n* `uuidmap`\n* `bcsymbolmap`\n* `il2cpp`\n* `proguard`\n* `dartsymbolmap`',
                    },
                  ),
                  { description: 'The file types enabled for the source.' },
                ),
              ),
              path_patterns: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'The debug and code file paths enabled for the source.',
                }),
              ),
              requires_checksum: Type.Optional(
                Type.Boolean({ description: 'Whether the source requires debug checksums.' }),
              ),
            },
            {
              description:
                'Filter settings for the source. This is optional for all sources.\n\n**`filetypes`** ***(list)*** - A list of file types that can be found on this source. If this is left empty, all file types will be enabled. The options are:\n- `pe` - Windows executable files\n- `pdb` - Windows debug files\n- `portablepdb` - .NET portable debug files\n- `mach_code` - MacOS executable files\n- `mach_debug` - MacOS debug files\n- `elf_code` - ELF executable files\n- `elf_debug` - ELF debug files\n- `wasm_code` - WASM executable files\n- `wasm_debug` - WASM debug files\n- `breakpad` - Breakpad symbol files\n- `sourcebundle` - Source code bundles\n- `uuidmap` - Apple UUID mapping files\n- `bcsymbolmap` - Apple bitcode symbol maps\n- `il2cpp` - Unity IL2CPP mapping files\n- `proguard` - ProGuard mapping files\n\n**`path_patterns`** ***(list)*** - A list of glob patterns to check against the debug and code file paths of debug files. Only files that match one of these patterns will be requested from the source. If this is left empty, no path-based filtering takes place.\n\n**`requires_checksum`** ***(boolean)*** - Whether this source requires a debug checksum to be sent with each request. Defaults to `false`.\n\n```json\n{\n    "filters": {\n        "filetypes": ["pe", "pdb", "portablepdb"],\n        "path_patterns": ["*ffmpeg*"]\n    }\n}\n```',
            },
          ),
        ),
        url: Type.Optional(
          Type.String({
            description: "The source's URL. Optional for HTTP sources, invalid for all others.",
          }),
        ),
        username: Type.Optional(
          Type.String({
            description:
              'The user name for accessing the source. Optional for HTTP sources, invalid for all others.',
          }),
        ),
        password: Type.Optional(
          Type.String({
            description:
              'The password for accessing the source. Optional for HTTP sources, invalid for all others.',
          }),
        ),
        bucket: Type.Optional(
          Type.String({
            description:
              'The GCS or S3 bucket where the source resides. Required for GCS and S3 source, invalid for HTTP sources.',
          }),
        ),
        region: Type.Optional(
          Type.Union(
            [
              Type.Literal('us-east-2'),
              Type.Literal('us-east-1'),
              Type.Literal('us-west-1'),
              Type.Literal('us-west-2'),
              Type.Literal('ap-east-1'),
              Type.Literal('ap-south-1'),
              Type.Literal('ap-northeast-2'),
              Type.Literal('ap-southeast-1'),
              Type.Literal('ap-southeast-2'),
              Type.Literal('ap-northeast-1'),
              Type.Literal('ca-central-1'),
              Type.Literal('cn-north-1'),
              Type.Literal('cn-northwest-1'),
              Type.Literal('eu-central-1'),
              Type.Literal('eu-west-1'),
              Type.Literal('eu-west-2'),
              Type.Literal('eu-west-3'),
              Type.Literal('eu-north-1'),
              Type.Literal('sa-east-1'),
              Type.Literal('us-gov-east-1'),
              Type.Literal('us-gov-west-1'),
            ],
            {
              description:
                "The source's [S3 region](https://docs.aws.amazon.com/general/latest/gr/s3.html). Required for S3 sources, invalid for all others.\n\n* `us-east-2` - US East (Ohio)\n* `us-east-1` - US East (N. Virginia)\n* `us-west-1` - US West (N. California)\n* `us-west-2` - US West (Oregon)\n* `ap-east-1` - Asia Pacific (Hong Kong)\n* `ap-south-1` - Asia Pacific (Mumbai)\n* `ap-northeast-2` - Asia Pacific (Seoul)\n* `ap-southeast-1` - Asia Pacific (Singapore)\n* `ap-southeast-2` - Asia Pacific (Sydney)\n* `ap-northeast-1` - Asia Pacific (Tokyo)\n* `ca-central-1` - Canada (Central)\n* `cn-north-1` - China (Beijing)\n* `cn-northwest-1` - China (Ningxia)\n* `eu-central-1` - EU (Frankfurt)\n* `eu-west-1` - EU (Ireland)\n* `eu-west-2` - EU (London)\n* `eu-west-3` - EU (Paris)\n* `eu-north-1` - EU (Stockholm)\n* `sa-east-1` - South America (São Paulo)\n* `us-gov-east-1` - AWS GovCloud (US-East)\n* `us-gov-west-1` - AWS GovCloud (US)",
            },
          ),
        ),
        access_key: Type.Optional(
          Type.String({
            description:
              'The [AWS Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
          }),
        ),
        secret_key: Type.Optional(
          Type.String({
            description:
              'The [AWS Secret Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
          }),
        ),
        prefix: Type.Optional(
          Type.String({
            description:
              'The GCS, Azure or [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html) prefix. Optional for GCS, Azure and S3 sources, invalid for HTTP.',
          }),
        ),
        client_email: Type.Optional(
          Type.String({
            description:
              'The GCS email address for authentication. Required for GCS sources, invalid for all others.',
          }),
        ),
        private_key: Type.Optional(
          Type.String({
            description:
              'The GCS private key. Required for GCS sources if not using impersonated tokens. Invalid for all others.',
          }),
        ),
        account: Type.Optional(
          Type.String({
            description:
              'The Azure storage account name. Required for Azure sources, invalid for all others.',
          }),
        ),
        container: Type.Optional(
          Type.String({
            description:
              'The Azure blob container name. Required for Azure sources, invalid for all others.',
          }),
        ),
        tenant_id: Type.Optional(
          Type.String({
            description:
              'The Microsoft Entra tenant ID. Required for Azure sources, invalid for all others.',
          }),
        ),
        client_id: Type.Optional(
          Type.String({
            description:
              'The Microsoft Entra application (client) ID. Required for Azure sources, invalid for all others.',
          }),
        ),
        client_secret: Type.Optional(
          Type.String({
            description:
              'The Microsoft Entra client secret. Required for Azure sources, invalid for all others.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator('query', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/teams/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator('query', Type.Object({ cursor: Type.Optional(Type.String({ minLength: 1 })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/teams/:team_id_or_slug/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        team_id_or_slug: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/teams/:team_id_or_slug/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        team_id_or_slug: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/trace-items/:item_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        item_id: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        trace_id: Type.String(),
        item_type: Type.Union([
          Type.Literal('attachments'),
          Type.Literal('logs'),
          Type.Literal('occurrences'),
          Type.Literal('preprod'),
          Type.Literal('processing_errors'),
          Type.Literal('profile_functions'),
          Type.Literal('spans'),
          Type.Literal('tracemetrics'),
          Type.Literal('uptime_results'),
        ]),
        routing_hint: Type.Optional(Type.String()),
        timestamp: Type.Optional(Type.String({ format: 'date-time' })),
        statsPeriod: Type.Optional(Type.String()),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/user-feedback/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator('query', Type.Object({ cursor: Type.Optional(Type.String({ minLength: 1 })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/user-feedback/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ maxLength: 128, description: "User's name." }),
        email: Type.String({
          format: 'email',
          maxLength: 75,
          description: "User's email address.",
        }),
        comments: Type.String({ maxLength: 4096, description: 'Comments supplied by user.' }),
        event_id: Type.String({
          maxLength: 32,
          description:
            'The event ID. This can be retrieved from the [beforeSend callback](https://docs.sentry.io/platforms/javascript/configuration/filtering/#using-beforesend).',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/users/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/tags/:key/values/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        key: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ cursor: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator('query', Type.Object({ cursor: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        url: Type.String({ description: 'The URL for the webhook.' }),
        events: Type.Array(Type.String(), { description: 'The events to subscribe to.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/:hook_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        hook_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/:hook_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        hook_id: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        url: Type.String({ description: 'The URL for the webhook.' }),
        events: Type.Array(Type.String(), { description: 'The events to subscribe to.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/:hook_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        project_id_or_slug: Type.String(),
        hook_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/issues/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        statsPeriod: Type.Optional(Type.String()),
        shortIdLookup: Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('0')])),
        query: Type.Optional(Type.String()),
        hashes: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('date'),
              Type.Literal('new'),
              Type.Literal('trends'),
              Type.Literal('freq'),
              Type.Literal('user'),
              Type.Literal('recommended'),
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
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/issues/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(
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
    tbValidator(
      'json',
      Type.Object({
        status: Type.Optional(
          Type.String({
            description:
              'The new status for the issues. Valid values are `"resolved"`, `"resolvedInNextRelease"`, `"unresolved"`, and `"ignored"`.',
          }),
        ),
        statusDetails: Type.Optional(
          Type.Object(
            {
              inRelease: Type.Optional(Type.String()),
              inNextRelease: Type.Optional(Type.Boolean()),
              inCommit: Type.Optional(Type.String()),
              ignoreDuration: Type.Optional(Type.Integer()),
              ignoreCount: Type.Optional(Type.Integer()),
              ignoreWindow: Type.Optional(Type.Integer()),
              ignoreUserCount: Type.Optional(Type.Integer()),
              ignoreUserWindow: Type.Optional(Type.Integer()),
            },
            {
              description:
                'Additional details about the resolution. Valid values are `"inRelease"`, `"inNextRelease"`, `"inCommit"`, `"ignoreDuration"`, `"ignoreCount"`, `"ignoreWindow"`, `"ignoreUserCount"`, and `"ignoreUserWindow"`.',
            },
          ),
        ),
        ignoreDuration: Type.Optional(
          Type.Integer({ description: 'The number of minutes to ignore this issue.' }),
        ),
        isPublic: Type.Optional(
          Type.Boolean({ description: 'Sets the issue to public or private.' }),
        ),
        merge: Type.Optional(
          Type.Boolean({ description: 'Allows to merge or unmerge different issues.' }),
        ),
        assignedTo: Type.Optional(
          Type.String({
            description:
              'The actor ID (or username) of the user or team that should be assigned to this issue.',
          }),
        ),
        hasSeen: Type.Optional(
          Type.Boolean({
            description:
              'In case this API call is invoked with a user context this allows changing of the flag that indicates if the user has seen the event.',
          }),
        ),
        isBookmarked: Type.Optional(
          Type.Boolean({
            description:
              'In case this API call is invoked with a user context this allows changing of the bookmark flag.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/issues/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), project_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(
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
