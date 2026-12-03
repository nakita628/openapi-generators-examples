import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const projectsHandler = new Hono()
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        digestsMinDelay: type('number.integer >= 60 & number.integer <= 3600').describe(
          'Minimum time in seconds to wait before sending an issue digest email.',
        ),
        digestsMaxDelay: type('number.integer >= 60 & number.integer <= 3600').describe(
          'Maximum time in seconds to wait before sending an issue digest email.',
        ),
        securityToken: type('string')
          .and(/^[-a-zA-Z0-9+\/=\s]+$/)
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'Token sent with security reports (CSP, Expect-CT, HPKP) so Sentry can verify their origin.',
          ),
        securityTokenHeader: type('string')
          .and(/^[a-zA-Z0-9_\-]+$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Name of the header carrying the security token on inbound security reports.'),
        'isBookmarked?': type('boolean').describe(
          'Enables starring the project within the projects tab. Can be updated with **`project:read`** permission.',
        ),
        'autofixAutomationTuning?': type(
          "'off' | 'super_low' | 'low' | 'medium' | 'high' | 'always'",
        ).describe(
          'How aggressively Seer runs Autofix on new issues. Can be updated with **`project:read`** permission.\n\n* `off`\n* `super_low`\n* `low`\n* `medium`\n* `high`\n* `always`',
        ),
        'seerScannerAutomation?': type('boolean').describe(
          'Let Seer scan new issues automatically. Can be updated with **`project:read`** permission.',
        ),
        'preprodSizeStatusChecksEnabled?': type('boolean').describe(
          'Enable preprod size status checks. Can be updated with **`project:read`** permission.',
        ),
        'preprodSizeStatusChecksRules?': type({ '[string]': 'unknown' }).describe(
          'Rules controlling when preprod size status checks fail. Can be updated with **`project:read`** permission.',
        ),
        'preprodSizePrCommentsEnabled?': type('boolean').describe(
          'Enable preprod size PR comments. Can be updated with **`project:read`** permission.',
        ),
        'preprodSizePrCommentsRules?': type({ '[string]': 'unknown' }).describe(
          'Rules controlling which preprod size changes are posted as PR comments. Can be updated with **`project:read`** permission.',
        ),
        'preprodSnapshotStatusChecksEnabled?': type('boolean').describe(
          'Enable preprod snapshot status checks.',
        ),
        'preprodSnapshotStatusChecksFailOnAdded?': type('boolean').describe(
          'Fail the preprod snapshot status check when snapshots are added.',
        ),
        'preprodSnapshotStatusChecksFailOnRemoved?': type('boolean').describe(
          'Fail the preprod snapshot status check when snapshots are removed.',
        ),
        'preprodSnapshotStatusChecksFailOnChanged?': type('boolean').describe(
          'Fail the preprod snapshot status check when snapshots change.',
        ),
        'preprodSnapshotStatusChecksFailOnRenamed?': type('boolean').describe(
          'Fail the preprod snapshot status check when snapshots are renamed.',
        ),
        'preprodSizeEnabledByCustomer?': type('boolean | null').describe(
          'Enable preprod size analysis. Can be updated with **`project:read`** permission.',
        ),
        'preprodDistributionEnabledByCustomer?': type('boolean | null').describe(
          'Enable preprod build distribution. Can be updated with **`project:read`** permission.',
        ),
        'preprodDistributionPrCommentsEnabledByCustomer?': type('boolean | null').describe(
          'Post preprod distribution updates as PR comments. Can be updated with **`project:read`** permission.',
        ),
        'preprodSnapshotPrCommentsEnabled?': type('boolean | null').describe(
          'Post preprod snapshot changes as PR comments.',
        ),
        'preprodSnapshotPrCommentsPostOnAdded?': type('boolean | null').describe(
          'Include added snapshots in preprod snapshot PR comments.',
        ),
        'preprodSnapshotPrCommentsPostOnRemoved?': type('boolean | null').describe(
          'Include removed snapshots in preprod snapshot PR comments.',
        ),
        'preprodSnapshotPrCommentsPostOnChanged?': type('boolean | null').describe(
          'Include changed snapshots in preprod snapshot PR comments.',
        ),
        'preprodSnapshotPrCommentsPostOnRenamed?': type('boolean | null').describe(
          'Include renamed snapshots in preprod snapshot PR comments.',
        ),
        'preprodSizeEnabledQuery?': type('string | null').describe(
          'Query selecting which preprod builds are size-analyzed. Can be updated with **`project:read`** permission.',
        ),
        'preprodDistributionEnabledQuery?': type('string | null').describe(
          'Query selecting which preprod builds are distributed. Can be updated with **`project:read`** permission.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('The name for the project'),
        'slug?': type('string')
          .and(/^(?![0-9]+$)[a-z0-9_\-]+$/)
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Uniquely identifies a project and is used for the interface.'),
        'platform?': type('string | null').describe('The platform for the project'),
        'subjectPrefix?': type('string')
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('Custom prefix for emails from this project.'),
        'subjectTemplate?': type('string')
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe(
            'The email subject to use (excluding the prefix) for individual alerts. Here are the list of variables you can use:\n- `$title`\n- `$shortID`\n- `$projectID`\n- `$orgID`\n- `${tag:key}` - such as `${tag:environment}` or `${tag:release}`.',
          ),
        'resolveAge?': type('number.integer | null').describe(
          "Automatically resolve an issue if it hasn't been seen for this many hours. Set to `0` to disable auto-resolve.",
        ),
        'highlightContext?': type({ '[string]': 'unknown' }).describe(
          "A JSON mapping of context types to lists of strings for their keys.\nE.g. `{'user': ['id', 'email']}`",
        ),
        'highlightTags?': type('string[]').describe(
          "A list of strings with tag keys to highlight on this project's issues.\nE.g. `['release', 'environment']`",
        ),
        'verifySSL?': type('boolean').describe(
          'Verify SSL certificates when delivering outbound webhooks and service hooks.',
        ),
        'defaultEnvironment?': type('string | null').describe(
          'Environment selected by default when viewing this project.',
        ),
        'dataScrubber?': type('boolean').describe(
          'Remove known sensitive values from events before storing them.',
        ),
        'dataScrubberDefaults?': type('boolean').describe(
          "Also scrub Sentry's built-in list of sensitive field names.",
        ),
        'sensitiveFields?': type('string[]').describe(
          'Additional field names to scrub from events, beyond the defaults.',
        ),
        'safeFields?': type('string[]').describe(
          'Field names to exempt from scrubbing, including the built-in defaults.',
        ),
        'storeCrashReports?': type('number.integer >= -1 & number.integer <= 100 | null').describe(
          'Number of native crash report files to store per issue. Use `-1` for unlimited or `0` to store none.',
        ),
        'relayPiiConfig?': type('string | null').describe(
          'Advanced data scrubbing rules, as a JSON string, applied before events are stored.',
        ),
        'builtinSymbolSources?': type('string[]').describe(
          'Identifiers of Sentry-hosted symbol sources to use when symbolicating events.',
        ),
        'symbolSources?': type('string | null').describe(
          'Custom symbol sources, as a JSON string, to use when symbolicating events.',
        ),
        'enableNativeSourceServerMapping?': type('boolean').describe(
          'Apply source server (srcsrv) information from native debug files to symbolicated frames.',
        ),
        'scrubIPAddresses?': type('boolean').describe(
          'Discard client IP addresses rather than storing them on events.',
        ),
        'groupingConfig?': type('string | null').describe(
          'Identifier of the grouping algorithm used to assign events to issues.',
        ),
        'groupingEnhancements?': type('string | null').describe(
          'Grouping enhancement rules, as a newline-delimited config string, adjusting which stack frames contribute to an issue.',
        ),
        'fingerprintingRules?': type('string | null').describe(
          'Fingerprinting rules, as a newline-delimited config string, controlling how events are grouped into issues.',
        ),
        'secondaryGroupingConfig?': type('string | null').describe(
          'Grouping algorithm run alongside the primary one during a grouping migration.',
        ),
        'secondaryGroupingExpiry?': type('number.integer >= 1 | null').describe(
          'Unix timestamp after which the secondary grouping algorithm stops running.',
        ),
        'scrapeJavaScript?': type('boolean').describe(
          'Allow Sentry to fetch source files and source maps from your servers.',
        ),
        'enableAutoReleaseCreation?': type('boolean').describe(
          'Automatically create releases from ingested events. When disabled, releases must be created manually (e.g. via the Sentry CLI).',
        ),
        'allowedDomains?': type('string[]').describe(
          'Origins permitted to send events to this project. Use `*` to allow any.',
        ),
        'copy_from_project?': type('number.integer').describe(
          'ID of a project whose settings, teams, and keys should be copied into this one.',
        ),
        'dynamicSamplingBiases?': type(
          type({
            id: type(
              "'boostEnvironments' | 'boostKeyTransactions' | 'boostLatestRelease' | 'boostLowVolumeTransactions' | 'boostReplayId' | 'ignoreHealthChecks' | 'minimumSampleRate' | 'recalibrationRule'",
            ).describe(
              '* `boostEnvironments`\n* `boostKeyTransactions`\n* `boostLatestRelease`\n* `boostLowVolumeTransactions`\n* `boostReplayId`\n* `ignoreHealthChecks`\n* `minimumSampleRate`\n* `recalibrationRule`',
            ),
            'active?': 'boolean',
          }),
        )
          .array()
          .describe(
            'Per-bias toggles adjusting which transactions dynamic sampling favors retaining.',
          ),
        'tempestFetchScreenshots?': type('boolean').describe(
          'Fetch screenshots attached to console crash reports. Requires the Tempest feature.',
        ),
        'scmSourceContextEnabled?': type('boolean').describe(
          'Enable on-demand source context fetching from SCM integrations for stack traces.',
        ),
        'debugFilesRole?': type("'member' | 'admin' | 'manager' | 'owner' | null").describe(
          'The role required to download debug information files, ProGuard mappings and source maps. If not set, inherits from organization setting.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/code-mapping-prefixes/stack/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'codeMapping' | 'ownershipSyntax'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        raw: type('string').describe('The raw contents of the CODEOWNERS file.'),
        codeMappingId: type('string').describe(
          'The ID of the code mapping used to translate repository paths to stack trace paths.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/:codeowners_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        codeowners_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/:codeowners_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        codeowners_id: 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'raw?': type('string').describe('The raw contents of the CODEOWNERS file.'),
        'codeMappingId?': type('string').describe(
          'The ID of the code mapping used to translate repository paths to stack trace paths.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/:codeowners_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        codeowners_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        id: type('string').describe('The ID of the filter.'),
        dataType: type("'all' | 'error' | 'log' | 'metric' | 'span'").describe(
          'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
        ),
        conditions: type(
          type({
            type: type(
              "'error_type' | 'error_message' | 'log_message' | 'metric_name' | 'release' | 'environment' | 'ip_address' | 'geo_country_code'",
            ).describe(
              'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
            ),
            'operator?': type(
              "'glob' | 'equals' | 'starts_with' | 'contains' | 'ends_with' | 'does_not_start_with' | 'does_not_contain' | 'does_not_end_with' | 'cidr' | 'not_cidr' | 'gt' | 'gte' | 'lt' | 'lte'",
            ).describe(
              'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
            ),
            value: type('string[]').describe(
              'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
            ),
          }),
        )
          .array()
          .describe(
            "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          ),
        dateCreated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the filter was created.'),
        dateUpdated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the filter was last changed.'),
        legacyFilter: type('string | null').describe(
          'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
        ),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe('A human-readable label for the filter.'),
        'active?': type('boolean').describe(
          'Whether the filter drops matching data. An inactive filter is kept but ignored.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/:filter_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        filter_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/:filter_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        filter_id: 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        id: type('string').describe('The ID of the filter.'),
        dataType: type("'all' | 'error' | 'log' | 'metric' | 'span'").describe(
          'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
        ),
        conditions: type(
          type({
            type: type(
              "'error_type' | 'error_message' | 'log_message' | 'metric_name' | 'release' | 'environment' | 'ip_address' | 'geo_country_code'",
            ).describe(
              'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
            ),
            'operator?': type(
              "'glob' | 'equals' | 'starts_with' | 'contains' | 'ends_with' | 'does_not_start_with' | 'does_not_contain' | 'does_not_end_with' | 'cidr' | 'not_cidr' | 'gt' | 'gte' | 'lt' | 'lte'",
            ).describe(
              'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
            ),
            value: type('string[]').describe(
              'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
            ),
          }),
        )
          .array()
          .describe(
            "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          ),
        dateCreated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the filter was created.'),
        dateUpdated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the filter was last changed.'),
        legacyFilter: type('string | null').describe(
          'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
        ),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe('A human-readable label for the filter.'),
        'active?': type('boolean').describe(
          'Whether the filter drops matching data. An inactive filter is kept but ignored.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/:filter_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        filter_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator('query', type({ 'visibility?': "'all' | 'hidden' | 'visible'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        environmentNames: type('string[]')
          .and(type('unknown[] <= 1000'))
          .describe('List of environment names to update. Maximum 1000.'),
        isHidden: type('boolean').describe(
          'Specify `true` to hide or `false` to show the specified environments.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments/:environment/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        environment: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments/:environment/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        environment: 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        isHidden: type('boolean').describe(
          'Specify `true` to make the environment visible or `false` to make the environment hidden.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'statsPeriod?': 'string',
        'statsPeriodStart?': 'string',
        'statsPeriodEnd?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sample?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        event_id: type('string').and(/^[0-9a-f]{32}$/),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id/attachments/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        event_id: type('string').and(/^[0-9a-f]{32}$/),
      }),
    ),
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
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id/attachments/:attachment_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        event_id: type('string').and(/^[0-9a-f]{32}$/),
        attachment_id: 'string',
      }),
    ),
    sValidator('query', type({ 'download?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id/source-map-debug/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        event_id: type('string').and(/^[0-9a-f]{32}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/files/difs/assemble/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        '[string]': type({
          name: type('string').describe(
            'The file name. A ProGuard mapping without `debug_id` can carry it in the name, as in `/proguard/mapping-<uuid>.txt`.',
          ),
          chunks: type(type('string').and(/^[0-9a-f]{40}$/))
            .array()
            .describe(
              "The SHA-1 checksums of the file's chunks, in order. Upload missing chunks with the chunk upload endpoint. Send an empty list to poll the file's state.",
            ),
          'debug_id?': type('string')
            .and(/^[A-Fa-f0-9-]+$/)
            .describe(
              'The debug ID to store the file under, overriding the one read from the file.',
            ),
          '+': 'delete',
        }),
      }).describe('The files to assemble, keyed by the SHA-1 checksum of each whole file.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/files/dsyms/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'query?': 'string',
        'debug_id?': 'string',
        'code_id?': 'string',
        'file_formats?': type('unknown')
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/files/preprodartifacts/assemble/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        checksum: type('string')
          .and(/^[0-9a-f]{40}$/)
          .describe('SHA-1 checksum of the whole build file.'),
        chunks: type(type('string').and(/^[0-9a-f]{40}$/))
          .array()
          .describe(
            "SHA-1 checksums of the file's chunks, in order. Upload missing chunks with the chunk upload endpoint first.",
          ),
        'build_configuration?': type('string').describe(
          'Name of the build configuration, such as `Release` or `Debug`.',
        ),
        'release_notes?': type('string').describe('Release notes to show with the build.'),
        'install_groups?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 16'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Install groups that can install the build.'),
        'head_sha?': type('string')
          .and(/^(|[0-9a-f]{40})$/)
          .describe('SHA of the commit the build was made from.'),
        'base_sha?': type('string')
          .and(/^(|[0-9a-f]{40})$/)
          .describe(
            'SHA of the commit to compare against, such as the merge base of a pull request. Requires `head_sha`.',
          ),
        'provider?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('VCS provider of the repository, such as `github`.'),
        'head_repo_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Name of the repository the build was made from, such as `owner/repo`.'),
        'base_repo_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Name of the repository of the base commit, such as `owner/repo`.'),
        'head_ref?': type('string')
          .and(
            /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
          )
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Branch or ref the build was made from, such as `feature/xyz`.'),
        'base_ref?': type('string')
          .and(
            /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
          )
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Branch or ref of the base commit, such as `main`.'),
        'pr_number?': type('number.integer >= 1').describe(
          'Number of the pull request the build belongs to.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/filters/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/filters/:filter_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        filter_id: 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'active?': type('boolean').describe(
          'Toggle the browser-extensions, localhost, filtered-transaction, or web-crawlers filter on or off.',
        ),
        'subfilters?': type(
          type
            .enumerated(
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
            )
            .describe(
              '* `ie`\n* `edge`\n* `safari`\n* `firefox`\n* `chrome`\n* `opera`\n* `android`\n* `opera_mini`\n* `ie_pre_9`\n* `ie9`\n* `ie10`\n* `ie11`\n* `opera_pre_15`\n* `android_pre_4`\n* `safari_pre_6`\n* `opera_mini_pre_8`\n* `edge_pre_79`',
            ),
        )
          .array()
          .describe(
            '\nSpecifies which legacy browser filters should be active. Anything excluded from the list will be\ndisabled. The options are:\n- `ie` - Internet Explorer Version 11 and lower\n- `edge` - Edge Version 110 and lower\n- `safari` - Safari Version 15 and lower\n- `firefox` - Firefox Version 110 and lower\n- `chrome` - Chrome Version 110 and lower\n- `opera` - Opera Version 99 and lower\n- `android` - Android Version 3 and lower\n- `opera_mini` - Opera Mini Version 34 and lower\n\nDeprecated options:\n- `ie_pre_9` - Internet Explorer Version 8 and lower\n- `ie9` - Internet Explorer Version 9\n- `ie10` - Internet Explorer Version 10\n- `ie11` - Internet Explorer Version 11\n- `safari_pre_6` - Safari Version 5 and lower\n- `opera_pre_15` - Opera Version 14 and lower\n- `opera_mini_pre_8` - Opera Mini Version 8 and lower\n- `android_pre_4` - Android Version 3 and lower\n- `edge_pre_79` - Edge Version 18 and lower (non Chromium based)\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'status?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
          ),
        )
          .or('null')
          .describe(
            'The optional name of the key. If not provided it will be automatically generated.',
          ),
        'rateLimit?': type({
          'count?': 'number.integer >= 0 | null',
          'window?': 'number.integer >= 0 & number.integer <= 86400 | null',
        }).describe(
          'Applies a rate limit to cap the number of errors accepted during a given time window. To\ndisable entirely set `rateLimit` to null.\n```json\n{\n    "rateLimit": {\n        "window": 7200, // time in seconds\n        "count": 1000 // error cap\n    }\n}\n```',
        ),
        'useCase?': type("'user' | 'profiling' | 'tempest' | 'demo'").describe(
          '* `user`\n* `profiling`\n* `tempest`\n* `demo`',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/:key_id/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', project_id_or_slug: 'string', key_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/:key_id/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', project_id_or_slug: 'string', key_id: 'string' }),
    ),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name for the client key'),
        'isActive?': type('boolean').describe('Activate or deactivate the client key.'),
        'rateLimit?': type({
          'count?': 'number.integer >= 0 | null',
          'window?': 'number.integer >= 0 & number.integer <= 86400 | null',
        }).describe(
          'Applies a rate limit to cap the number of errors accepted during a given time window. To\ndisable entirely set `rateLimit` to null.\n```json\n{\n    "rateLimit": {\n        "window": 7200, // time in seconds\n        "count": 1000 // error cap\n    }\n}\n```',
        ),
        'browserSdkVersion?': type("'latest' | '7.x'").describe(
          'The Sentry Javascript SDK version to use. The currently supported options are:\n\n* `latest` - Most recent version\n* `7.x` - Version 7 releases',
        ),
        'dynamicSdkLoaderOptions?': type({
          'hasReplay?': 'boolean',
          'hasPerformance?': 'boolean',
          'hasDebug?': 'boolean',
          'hasFeedback?': 'boolean',
          'hasLogsAndMetrics?': 'boolean',
        }).describe(
          'Configures multiple options for the Javascript Loader Script.\n- `Performance Monitoring`\n- `Debug Bundles & Logging`\n- `Session Replay` - Note that the loader will load the ES6 bundle instead of the ES5 bundle.\n- `User Feedback` - Note that the loader will load the ES6 bundle instead of the ES5 bundle.\n- `Logs and Metrics` - Note that the loader will load the ES6 bundle instead of the ES5 bundle. Requires SDK >= 10.0.0.\n```json\n{\n    "dynamicSdkLoaderOptions": {\n        "hasReplay": true,\n        "hasPerformance": true,\n        "hasDebug": true,\n        "hasFeedback": true,\n        "hasLogsAndMetrics": true\n    }\n}\n```',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/:key_id/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', project_id_or_slug: 'string', key_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/members/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        monitor_id_or_slug: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        monitor_id_or_slug: 'string',
      }),
    ),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        monitor_id_or_slug: 'string',
      }),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug/checkins/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        monitor_id_or_slug: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/ownership/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/ownership/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        'raw?': type('string').describe(
          'Raw input for ownership configuration. See the [Ownership Rules Documentation](/product/issues/ownership-rules/) to learn more.',
        ),
        'fallthrough?': type('boolean').describe(
          'A boolean determining who to assign ownership to when an ownership rule has no match. If set to `True`, all project members are made owners. Otherwise, no owners are set.',
        ),
        'autoAssignment?': type('string').describe(
          'Auto-assignment settings. The available options are:\n- Auto Assign to Issue Owner\n- Auto Assign to Suspect Commits\n- Turn off Auto-Assignment',
        ),
        'codeownersAutoSync?': type('boolean').describe(
          'Set to `True` to sync issue owners with CODEOWNERS updates in a release.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/size-analysis/status-check-rules/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/size-analysis/status-checks/skip/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        sha: type('string')
          .and(/^[0-9a-f]{40}$/)
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe('The full 40-character lowercase commit SHA.'),
        repository: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The repository name in `owner/name` format.'),
        provider: type("'github' | 'github_enterprise'").describe(
          'The repository integration provider.\n\n* `github`\n* `github_enterprise`',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/snapshots/status-check-rules/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/snapshots/status-checks/skip/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        sha: type('string')
          .and(/^[0-9a-f]{40}$/)
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe('The full 40-character lowercase commit SHA.'),
        repository: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The repository name in `owner/name` format.'),
        provider: type("'github' | 'github_enterprise'").describe(
          'The repository integration provider.\n\n* `github`\n* `github_enterprise`',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprodartifacts/build-distribution/latest/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        appId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        platform: "'apple' | 'android'",
        'buildVersion?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'buildNumber?': type('unknown').pipe((data, ctx) => {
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
        'mainBinaryIdentifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'buildConfiguration?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'codesigningType?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'installGroups?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprodartifacts/snapshots/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        app_id: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('ID of the app the snapshot belongs to, such as `com.example.app`.'),
        images: type({
          '[string]': type({
            content_hash: type('string').describe(
              'Hash of the uploaded image file, which identifies the image.',
            ),
            'display_name?': type('string | null').describe('Name to show for the image.'),
            'group?': type('string | null').describe(
              'Group to show the image in, such as a device name.',
            ),
            width: type('number.integer >= 0').describe('Width in pixels.'),
            height: type('number.integer >= 0').describe('Height in pixels.'),
            'diff_threshold?': type('number >= 0 & number < 1 | null').describe(
              "Overrides the snapshot's `diff_threshold` for this image.",
            ),
            'description?': type('string | null').describe('Description of the image.'),
            'tags?': type(type(type({ '[string]': 'string' })).or('string[]'))
              .or('null')
              .describe('Tags of the image, as an object of names to values or a list of names.'),
            'canvas_theme?': type("'light' | 'dark' | null").describe(
              'Theme the image was rendered in. Other values count as not set.',
            ),
            '+': 'delete',
          }),
        }).describe("Metadata of the snapshot's images, keyed by image file name."),
        'diff_threshold?': type('number >= 0 & number < 1').describe(
          'Fraction of changed pixels, from 0 up to but not including 1, above which an image counts as changed. Images can override it.',
        ),
        'selective?': type('boolean').describe(
          "Whether the snapshot holds only some of the app's images. Requires `base_sha`.",
        ),
        'all_image_file_names?': type('string[]')
          .and(type('unknown[] <= 100000'))
          .describe(
            "File names of all the app's images, including the ones a selective snapshot leaves out. Requires `selective`, and must include every key of `images`.",
          ),
        'head_sha?': type('string')
          .and(/^(|[0-9a-f]{40})$/)
          .describe('SHA of the commit the build was made from.'),
        'base_sha?': type('string')
          .and(/^(|[0-9a-f]{40})$/)
          .describe(
            'SHA of the commit to compare against, such as the merge base of a pull request. Requires `head_sha`.',
          ),
        'provider?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('VCS provider of the repository, such as `github`.'),
        'head_repo_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Name of the repository the build was made from, such as `owner/repo`.'),
        'base_repo_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Name of the repository of the base commit, such as `owner/repo`.'),
        'head_ref?': type('string')
          .and(
            /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
          )
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Branch or ref the build was made from, such as `feature/xyz`.'),
        'base_ref?': type('string')
          .and(
            /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
          )
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Branch or ref of the base commit, such as `main`.'),
        'pr_number?': type('number.integer >= 1').describe(
          'Number of the pull request the build belongs to.',
        ),
        '+': 'delete',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/profiling/profiles/:profile_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        profile_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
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
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/commits/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', project_id_or_slug: 'string', version: 'string' }),
    ),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', project_id_or_slug: 'string', version: 'string' }),
    ),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', project_id_or_slug: 'string', version: 'string' }),
    ),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/:file_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        version: 'string',
        file_id: 'string',
      }),
    ),
    sValidator('query', type({ 'download?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/:file_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        version: 'string',
        file_id: 'string',
      }),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/:file_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        version: 'string',
        file_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/completion/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        replay_id: type('string').and(/^[0-9a-f]{32}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/clicks/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        replay_id: type('string').and(/^[0-9a-f]{32}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/recording-segments/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        replay_id: type('string').and(/^[0-9a-f]{32}$/),
      }),
    ),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/recording-segments/:segment_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        replay_id: type('string').and(/^[0-9a-f]{32}$/),
        segment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/viewed-by/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        replay_id: type('string').and(/^[0-9a-f]{32}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/jobs/delete/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/jobs/delete/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        data: type({
          rangeStart: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          rangeEnd: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          environments: 'string[]',
          query: 'string | null',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/jobs/delete/:job_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        job_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/repo/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator('query', type({ 'includeMappingCount?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/repo/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({ repositoryId: type('number.integer').describe('The ID of the repository to link.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/seer/repos/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'query?': 'string',
        'sortBy?': "'-name' | '-provider' | 'name' | 'provider'",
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
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/seer/repos/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        repos: type(
          type({
            repository_id: type('number.integer').describe(
              'The ID of an active, supported repository in the organization.',
            ),
            'branch_name?': type('string | null').describe(
              "The branch Seer works from in this repository. Leave empty to use the repository's default branch.",
            ),
            'instructions?': type('string | null').describe(
              'Extra context Seer should use when working with this repository.',
            ),
            'branch_overrides?': type(
              type({
                tag_name: type('string').describe('Event tag key to match.'),
                tag_value: type('string').describe('Event tag value to match.'),
                branch_name: type('string').describe(
                  'The repository branch Seer uses for issues whose events have this tag value.',
                ),
              }).describe(
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              ),
            )
              .array()
              .describe('Deprecated. Branch overrides selected by matching tags.'),
          }).describe(
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          ),
        )
          .array()
          .describe('Repositories to link and configure for Seer in this project.'),
      }).describe(
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/seer/repos/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        repos: type(
          type({
            repository_id: type('number.integer').describe(
              'The ID of an active, supported repository in the organization.',
            ),
            'branch_name?': type('string | null').describe(
              "The branch Seer works from in this repository. Leave empty to use the repository's default branch.",
            ),
            'instructions?': type('string | null').describe(
              'Extra context Seer should use when working with this repository.',
            ),
            'branch_overrides?': type(
              type({
                tag_name: type('string').describe('Event tag key to match.'),
                tag_value: type('string').describe('Event tag value to match.'),
                branch_name: type('string').describe(
                  'The repository branch Seer uses for issues whose events have this tag value.',
                ),
              }).describe(
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              ),
            )
              .array()
              .describe('Deprecated. Branch overrides selected by matching tags.'),
          }).describe(
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          ),
        )
          .array()
          .describe('Repositories to link and configure for Seer in this project.'),
      }).describe(
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/stacktrace-link/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        file: 'string',
        'platform?': 'string',
        'absPath?': 'string',
        'commitId?': 'string',
        'sdkName?': 'string',
        'module?': 'string',
        'package?': 'string',
        'lineNo?': 'string',
        'groupId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/stats/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'stat?': "'blacklisted' | 'generated' | 'received' | 'rejected'",
        'since?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'until?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'resolution?': "'10s' | '1d' | '1h'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator('query', type({ 'id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator('query', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        type: type("'http' | 'gcs' | 's3' | 'azure'").describe(
          'The type of the source.\n\n* `http` - SymbolServer (HTTP)\n* `gcs` - Google Cloud Storage\n* `s3` - Amazon S3\n* `azure` - Azure Blob Storage',
        ),
        name: type('string').describe('The human-readable name of the source.'),
        'id?': type('string').describe(
          "The internal ID of the source. Must be distinct from all other source IDs and cannot start with '`sentry:`'. If this is not provided, a new UUID will be generated.",
        ),
        'layout?': type({
          type: type(
            "'native' | 'symstore' | 'symstore_index2' | 'ssqp' | 'unified' | 'debuginfod' | 'slashsymbols' | 'nnsymstore'",
          ).describe(
            "The source's layout type.\n\n* `native`\n* `symstore`\n* `symstore_index2`\n* `ssqp`\n* `unified`\n* `debuginfod`\n* `slashsymbols`\n* `nnsymstore`",
          ),
          casing: type("'lowercase' | 'uppercase' | 'default'").describe(
            "The source's casing rules.\n\n* `lowercase`\n* `uppercase`\n* `default`",
          ),
        }).describe(
          'Layout settings for the source. This is required for HTTP, GCS, and S3 sources.\n\n**`type`** ***(string)*** - The layout of the folder structure. The options are:\n- `native` - Platform-Specific (SymStore / GDB / LLVM)\n- `symstore` - Microsoft SymStore\n- `symstore_index2` - Microsoft SymStore (with index2.txt)\n- `ssqp` - Microsoft SSQP\n- `unified` - Unified Symbol Server Layout\n- `debuginfod` - debuginfod\n- `nnsymstore` - Nintendo Symbol Store\n\n**`casing`** ***(string)*** - The layout of the folder structure. The options are:\n- `default` - Default (mixed case)\n- `uppercase` - Uppercase\n- `lowercase` - Lowercase\n\n```json\n{\n    "layout": {\n        "type": "native"\n        "casing": "default"\n    }\n}\n```',
        ),
        'filters?': type({
          'filetypes?': type(
            type(
              "'pe' | 'pdb' | 'portablepdb' | 'mach_debug' | 'mach_code' | 'elf_debug' | 'elf_code' | 'wasm_debug' | 'wasm_code' | 'breakpad' | 'sourcebundle' | 'uuidmap' | 'bcsymbolmap' | 'il2cpp' | 'proguard' | 'dartsymbolmap'",
            ).describe(
              '* `pe`\n* `pdb`\n* `portablepdb`\n* `mach_debug`\n* `mach_code`\n* `elf_debug`\n* `elf_code`\n* `wasm_debug`\n* `wasm_code`\n* `breakpad`\n* `sourcebundle`\n* `uuidmap`\n* `bcsymbolmap`\n* `il2cpp`\n* `proguard`\n* `dartsymbolmap`',
            ),
          )
            .array()
            .describe('The file types enabled for the source.'),
          'path_patterns?': type('string[]').describe(
            'The debug and code file paths enabled for the source.',
          ),
          'requires_checksum?': type('boolean').describe(
            'Whether the source requires debug checksums.',
          ),
        }).describe(
          'Filter settings for the source. This is optional for all sources.\n\n**`filetypes`** ***(list)*** - A list of file types that can be found on this source. If this is left empty, all file types will be enabled. The options are:\n- `pe` - Windows executable files\n- `pdb` - Windows debug files\n- `portablepdb` - .NET portable debug files\n- `mach_code` - MacOS executable files\n- `mach_debug` - MacOS debug files\n- `elf_code` - ELF executable files\n- `elf_debug` - ELF debug files\n- `wasm_code` - WASM executable files\n- `wasm_debug` - WASM debug files\n- `breakpad` - Breakpad symbol files\n- `sourcebundle` - Source code bundles\n- `uuidmap` - Apple UUID mapping files\n- `bcsymbolmap` - Apple bitcode symbol maps\n- `il2cpp` - Unity IL2CPP mapping files\n- `proguard` - ProGuard mapping files\n\n**`path_patterns`** ***(list)*** - A list of glob patterns to check against the debug and code file paths of debug files. Only files that match one of these patterns will be requested from the source. If this is left empty, no path-based filtering takes place.\n\n**`requires_checksum`** ***(boolean)*** - Whether this source requires a debug checksum to be sent with each request. Defaults to `false`.\n\n```json\n{\n    "filters": {\n        "filetypes": ["pe", "pdb", "portablepdb"],\n        "path_patterns": ["*ffmpeg*"]\n    }\n}\n```',
        ),
        'url?': type('string').describe(
          "The source's URL. Optional for HTTP sources, invalid for all others.",
        ),
        'username?': type('string').describe(
          'The user name for accessing the source. Optional for HTTP sources, invalid for all others.',
        ),
        'password?': type('string').describe(
          'The password for accessing the source. Optional for HTTP sources, invalid for all others.',
        ),
        'bucket?': type('string').describe(
          'The GCS or S3 bucket where the source resides. Required for GCS and S3 source, invalid for HTTP sources.',
        ),
        'region?': type
          .enumerated(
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
          )
          .describe(
            "The source's [S3 region](https://docs.aws.amazon.com/general/latest/gr/s3.html). Required for S3 sources, invalid for all others.\n\n* `us-east-2` - US East (Ohio)\n* `us-east-1` - US East (N. Virginia)\n* `us-west-1` - US West (N. California)\n* `us-west-2` - US West (Oregon)\n* `ap-east-1` - Asia Pacific (Hong Kong)\n* `ap-south-1` - Asia Pacific (Mumbai)\n* `ap-northeast-2` - Asia Pacific (Seoul)\n* `ap-southeast-1` - Asia Pacific (Singapore)\n* `ap-southeast-2` - Asia Pacific (Sydney)\n* `ap-northeast-1` - Asia Pacific (Tokyo)\n* `ca-central-1` - Canada (Central)\n* `cn-north-1` - China (Beijing)\n* `cn-northwest-1` - China (Ningxia)\n* `eu-central-1` - EU (Frankfurt)\n* `eu-west-1` - EU (Ireland)\n* `eu-west-2` - EU (London)\n* `eu-west-3` - EU (Paris)\n* `eu-north-1` - EU (Stockholm)\n* `sa-east-1` - South America (São Paulo)\n* `us-gov-east-1` - AWS GovCloud (US-East)\n* `us-gov-west-1` - AWS GovCloud (US)",
          ),
        'access_key?': type('string').describe(
          'The [AWS Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
        ),
        'secret_key?': type('string').describe(
          'The [AWS Secret Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
        ),
        'prefix?': type('string').describe(
          'The GCS, Azure or [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html) prefix. Optional for GCS, Azure and S3 sources, invalid for HTTP.',
        ),
        'client_email?': type('string').describe(
          'The GCS email address for authentication. Required for GCS sources, invalid for all others.',
        ),
        'private_key?': type('string').describe(
          'The GCS private key. Required for GCS sources if not using impersonated tokens. Invalid for all others.',
        ),
        'account?': type('string').describe(
          'The Azure storage account name. Required for Azure sources, invalid for all others.',
        ),
        'container?': type('string').describe(
          'The Azure blob container name. Required for Azure sources, invalid for all others.',
        ),
        'tenant_id?': type('string').describe(
          'The Microsoft Entra tenant ID. Required for Azure sources, invalid for all others.',
        ),
        'client_id?': type('string').describe(
          'The Microsoft Entra application (client) ID. Required for Azure sources, invalid for all others.',
        ),
        'client_secret?': type('string').describe(
          'The Microsoft Entra client secret. Required for Azure sources, invalid for all others.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        type: type("'http' | 'gcs' | 's3' | 'azure'").describe(
          'The type of the source.\n\n* `http` - SymbolServer (HTTP)\n* `gcs` - Google Cloud Storage\n* `s3` - Amazon S3\n* `azure` - Azure Blob Storage',
        ),
        name: type('string').describe('The human-readable name of the source.'),
        'id?': type('string').describe(
          "The internal ID of the source. Must be distinct from all other source IDs and cannot start with '`sentry:`'. If this is not provided, a new UUID will be generated.",
        ),
        'layout?': type({
          type: type(
            "'native' | 'symstore' | 'symstore_index2' | 'ssqp' | 'unified' | 'debuginfod' | 'slashsymbols' | 'nnsymstore'",
          ).describe(
            "The source's layout type.\n\n* `native`\n* `symstore`\n* `symstore_index2`\n* `ssqp`\n* `unified`\n* `debuginfod`\n* `slashsymbols`\n* `nnsymstore`",
          ),
          casing: type("'lowercase' | 'uppercase' | 'default'").describe(
            "The source's casing rules.\n\n* `lowercase`\n* `uppercase`\n* `default`",
          ),
        }).describe(
          'Layout settings for the source. This is required for HTTP, GCS, and S3 sources.\n\n**`type`** ***(string)*** - The layout of the folder structure. The options are:\n- `native` - Platform-Specific (SymStore / GDB / LLVM)\n- `symstore` - Microsoft SymStore\n- `symstore_index2` - Microsoft SymStore (with index2.txt)\n- `ssqp` - Microsoft SSQP\n- `unified` - Unified Symbol Server Layout\n- `debuginfod` - debuginfod\n- `nnsymstore` - Nintendo Symbol Store\n\n**`casing`** ***(string)*** - The layout of the folder structure. The options are:\n- `default` - Default (mixed case)\n- `uppercase` - Uppercase\n- `lowercase` - Lowercase\n\n```json\n{\n    "layout": {\n        "type": "native"\n        "casing": "default"\n    }\n}\n```',
        ),
        'filters?': type({
          'filetypes?': type(
            type(
              "'pe' | 'pdb' | 'portablepdb' | 'mach_debug' | 'mach_code' | 'elf_debug' | 'elf_code' | 'wasm_debug' | 'wasm_code' | 'breakpad' | 'sourcebundle' | 'uuidmap' | 'bcsymbolmap' | 'il2cpp' | 'proguard' | 'dartsymbolmap'",
            ).describe(
              '* `pe`\n* `pdb`\n* `portablepdb`\n* `mach_debug`\n* `mach_code`\n* `elf_debug`\n* `elf_code`\n* `wasm_debug`\n* `wasm_code`\n* `breakpad`\n* `sourcebundle`\n* `uuidmap`\n* `bcsymbolmap`\n* `il2cpp`\n* `proguard`\n* `dartsymbolmap`',
            ),
          )
            .array()
            .describe('The file types enabled for the source.'),
          'path_patterns?': type('string[]').describe(
            'The debug and code file paths enabled for the source.',
          ),
          'requires_checksum?': type('boolean').describe(
            'Whether the source requires debug checksums.',
          ),
        }).describe(
          'Filter settings for the source. This is optional for all sources.\n\n**`filetypes`** ***(list)*** - A list of file types that can be found on this source. If this is left empty, all file types will be enabled. The options are:\n- `pe` - Windows executable files\n- `pdb` - Windows debug files\n- `portablepdb` - .NET portable debug files\n- `mach_code` - MacOS executable files\n- `mach_debug` - MacOS debug files\n- `elf_code` - ELF executable files\n- `elf_debug` - ELF debug files\n- `wasm_code` - WASM executable files\n- `wasm_debug` - WASM debug files\n- `breakpad` - Breakpad symbol files\n- `sourcebundle` - Source code bundles\n- `uuidmap` - Apple UUID mapping files\n- `bcsymbolmap` - Apple bitcode symbol maps\n- `il2cpp` - Unity IL2CPP mapping files\n- `proguard` - ProGuard mapping files\n\n**`path_patterns`** ***(list)*** - A list of glob patterns to check against the debug and code file paths of debug files. Only files that match one of these patterns will be requested from the source. If this is left empty, no path-based filtering takes place.\n\n**`requires_checksum`** ***(boolean)*** - Whether this source requires a debug checksum to be sent with each request. Defaults to `false`.\n\n```json\n{\n    "filters": {\n        "filetypes": ["pe", "pdb", "portablepdb"],\n        "path_patterns": ["*ffmpeg*"]\n    }\n}\n```',
        ),
        'url?': type('string').describe(
          "The source's URL. Optional for HTTP sources, invalid for all others.",
        ),
        'username?': type('string').describe(
          'The user name for accessing the source. Optional for HTTP sources, invalid for all others.',
        ),
        'password?': type('string').describe(
          'The password for accessing the source. Optional for HTTP sources, invalid for all others.',
        ),
        'bucket?': type('string').describe(
          'The GCS or S3 bucket where the source resides. Required for GCS and S3 source, invalid for HTTP sources.',
        ),
        'region?': type
          .enumerated(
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
          )
          .describe(
            "The source's [S3 region](https://docs.aws.amazon.com/general/latest/gr/s3.html). Required for S3 sources, invalid for all others.\n\n* `us-east-2` - US East (Ohio)\n* `us-east-1` - US East (N. Virginia)\n* `us-west-1` - US West (N. California)\n* `us-west-2` - US West (Oregon)\n* `ap-east-1` - Asia Pacific (Hong Kong)\n* `ap-south-1` - Asia Pacific (Mumbai)\n* `ap-northeast-2` - Asia Pacific (Seoul)\n* `ap-southeast-1` - Asia Pacific (Singapore)\n* `ap-southeast-2` - Asia Pacific (Sydney)\n* `ap-northeast-1` - Asia Pacific (Tokyo)\n* `ca-central-1` - Canada (Central)\n* `cn-north-1` - China (Beijing)\n* `cn-northwest-1` - China (Ningxia)\n* `eu-central-1` - EU (Frankfurt)\n* `eu-west-1` - EU (Ireland)\n* `eu-west-2` - EU (London)\n* `eu-west-3` - EU (Paris)\n* `eu-north-1` - EU (Stockholm)\n* `sa-east-1` - South America (São Paulo)\n* `us-gov-east-1` - AWS GovCloud (US-East)\n* `us-gov-west-1` - AWS GovCloud (US)",
          ),
        'access_key?': type('string').describe(
          'The [AWS Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
        ),
        'secret_key?': type('string').describe(
          'The [AWS Secret Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
        ),
        'prefix?': type('string').describe(
          'The GCS, Azure or [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html) prefix. Optional for GCS, Azure and S3 sources, invalid for HTTP.',
        ),
        'client_email?': type('string').describe(
          'The GCS email address for authentication. Required for GCS sources, invalid for all others.',
        ),
        'private_key?': type('string').describe(
          'The GCS private key. Required for GCS sources if not using impersonated tokens. Invalid for all others.',
        ),
        'account?': type('string').describe(
          'The Azure storage account name. Required for Azure sources, invalid for all others.',
        ),
        'container?': type('string').describe(
          'The Azure blob container name. Required for Azure sources, invalid for all others.',
        ),
        'tenant_id?': type('string').describe(
          'The Microsoft Entra tenant ID. Required for Azure sources, invalid for all others.',
        ),
        'client_id?': type('string').describe(
          'The Microsoft Entra application (client) ID. Required for Azure sources, invalid for all others.',
        ),
        'client_secret?': type('string').describe(
          'The Microsoft Entra client secret. Required for Azure sources, invalid for all others.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator('query', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/teams/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/teams/:team_id_or_slug/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        team_id_or_slug: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/teams/:team_id_or_slug/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        project_id_or_slug: 'string',
        team_id_or_slug: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/trace-items/:item_id/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', project_id_or_slug: 'string', item_id: 'string' }),
    ),
    sValidator(
      'query',
      type({
        trace_id: 'string',
        item_type:
          "'attachments' | 'logs' | 'occurrences' | 'preprod' | 'processing_errors' | 'profile_functions' | 'spans' | 'tracemetrics' | 'uptime_results'",
        'routing_hint?': 'string',
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/user-feedback/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/user-feedback/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe("User's name."),
        email: type('string.email')
          .narrow((data, ctx) => [...data].length <= 75 || ctx.mustBe('at most 75 characters'))
          .describe("User's email address."),
        comments: type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Comments supplied by user.'),
        event_id: type('string')
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe(
            'The event ID. This can be retrieved from the [beforeSend callback](https://docs.sentry.io/platforms/javascript/configuration/filtering/#using-beforesend).',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/users/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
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
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/tags/:key/values/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', project_id_or_slug: 'string', key: 'string' }),
    ),
    sValidator('query', type({ 'cursor?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator('query', type({ 'cursor?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        url: type('string').describe('The URL for the webhook.'),
        events: type('string[]').describe('The events to subscribe to.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/:hook_id/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', project_id_or_slug: 'string', hook_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/:hook_id/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', project_id_or_slug: 'string', hook_id: 'string' }),
    ),
    sValidator(
      'json',
      type({
        url: type('string').describe('The URL for the webhook.'),
        events: type('string[]').describe('The events to subscribe to.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/:hook_id/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', project_id_or_slug: 'string', hook_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/issues/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'statsPeriod?': 'string',
        'shortIdLookup?': "'1' | '0'",
        'query?': 'string',
        'hashes?': 'string',
        'sort?': "'date' | 'new' | 'trends' | 'freq' | 'user' | 'recommended'",
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/issues/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'query?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'status?': type('string').describe(
          'The new status for the issues. Valid values are `"resolved"`, `"resolvedInNextRelease"`, `"unresolved"`, and `"ignored"`.',
        ),
        'statusDetails?': type({
          'inRelease?': 'string',
          'inNextRelease?': 'boolean',
          'inCommit?': 'string',
          'ignoreDuration?': 'number.integer',
          'ignoreCount?': 'number.integer',
          'ignoreWindow?': 'number.integer',
          'ignoreUserCount?': 'number.integer',
          'ignoreUserWindow?': 'number.integer',
        }).describe(
          'Additional details about the resolution. Valid values are `"inRelease"`, `"inNextRelease"`, `"inCommit"`, `"ignoreDuration"`, `"ignoreCount"`, `"ignoreWindow"`, `"ignoreUserCount"`, and `"ignoreUserWindow"`.',
        ),
        'ignoreDuration?': type('number.integer').describe(
          'The number of minutes to ignore this issue.',
        ),
        'isPublic?': type('boolean').describe('Sets the issue to public or private.'),
        'merge?': type('boolean').describe('Allows to merge or unmerge different issues.'),
        'assignedTo?': type('string').describe(
          'The actor ID (or username) of the user or team that should be assigned to this issue.',
        ),
        'hasSeen?': type('boolean').describe(
          'In case this API call is invoked with a user context this allows changing of the flag that indicates if the user has seen the event.',
        ),
        'isBookmarked?': type('boolean').describe(
          'In case this API call is invoked with a user context this allows changing of the bookmark flag.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/issues/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'query?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
