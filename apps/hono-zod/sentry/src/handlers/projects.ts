import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const projectsHandler = new Hono()
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        digestsMinDelay: z
          .int()
          .min(60)
          .max(3600)
          .meta({
            description: 'Minimum time in seconds to wait before sending an issue digest email.',
          }),
        digestsMaxDelay: z
          .int()
          .min(60)
          .max(3600)
          .meta({
            description: 'Maximum time in seconds to wait before sending an issue digest email.',
          }),
        securityToken: z
          .string()
          .regex(/^[-a-zA-Z0-9+\/=\s]+$/)
          .max(255)
          .meta({
            description:
              'Token sent with security reports (CSP, Expect-CT, HPKP) so Sentry can verify their origin.',
          }),
        securityTokenHeader: z
          .string()
          .regex(/^[a-zA-Z0-9_\-]+$/)
          .max(64)
          .meta({
            description:
              'Name of the header carrying the security token on inbound security reports.',
          }),
        isBookmarked: z
          .boolean()
          .meta({
            description:
              'Enables starring the project within the projects tab. Can be updated with **`project:read`** permission.',
          })
          .exactOptional(),
        autofixAutomationTuning: z
          .enum(['off', 'super_low', 'low', 'medium', 'high', 'always'])
          .meta({
            description:
              'How aggressively Seer runs Autofix on new issues. Can be updated with **`project:read`** permission.\n\n* `off`\n* `super_low`\n* `low`\n* `medium`\n* `high`\n* `always`',
          })
          .exactOptional(),
        seerScannerAutomation: z
          .boolean()
          .meta({
            description:
              'Let Seer scan new issues automatically. Can be updated with **`project:read`** permission.',
          })
          .exactOptional(),
        preprodSizeStatusChecksEnabled: z
          .boolean()
          .meta({
            description:
              'Enable preprod size status checks. Can be updated with **`project:read`** permission.',
          })
          .exactOptional(),
        preprodSizeStatusChecksRules: z
          .record(z.string(), z.any())
          .meta({
            description:
              'Rules controlling when preprod size status checks fail. Can be updated with **`project:read`** permission.',
          })
          .exactOptional(),
        preprodSizePrCommentsEnabled: z
          .boolean()
          .meta({
            description:
              'Enable preprod size PR comments. Can be updated with **`project:read`** permission.',
          })
          .exactOptional(),
        preprodSizePrCommentsRules: z
          .record(z.string(), z.any())
          .meta({
            description:
              'Rules controlling which preprod size changes are posted as PR comments. Can be updated with **`project:read`** permission.',
          })
          .exactOptional(),
        preprodSnapshotStatusChecksEnabled: z
          .boolean()
          .meta({ description: 'Enable preprod snapshot status checks.' })
          .exactOptional(),
        preprodSnapshotStatusChecksFailOnAdded: z
          .boolean()
          .meta({ description: 'Fail the preprod snapshot status check when snapshots are added.' })
          .exactOptional(),
        preprodSnapshotStatusChecksFailOnRemoved: z
          .boolean()
          .meta({
            description: 'Fail the preprod snapshot status check when snapshots are removed.',
          })
          .exactOptional(),
        preprodSnapshotStatusChecksFailOnChanged: z
          .boolean()
          .meta({ description: 'Fail the preprod snapshot status check when snapshots change.' })
          .exactOptional(),
        preprodSnapshotStatusChecksFailOnRenamed: z
          .boolean()
          .meta({
            description: 'Fail the preprod snapshot status check when snapshots are renamed.',
          })
          .exactOptional(),
        preprodSizeEnabledByCustomer: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Enable preprod size analysis. Can be updated with **`project:read`** permission.',
          })
          .exactOptional(),
        preprodDistributionEnabledByCustomer: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Enable preprod build distribution. Can be updated with **`project:read`** permission.',
          })
          .exactOptional(),
        preprodDistributionPrCommentsEnabledByCustomer: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Post preprod distribution updates as PR comments. Can be updated with **`project:read`** permission.',
          })
          .exactOptional(),
        preprodSnapshotPrCommentsEnabled: z
          .boolean()
          .nullable()
          .meta({ description: 'Post preprod snapshot changes as PR comments.' })
          .exactOptional(),
        preprodSnapshotPrCommentsPostOnAdded: z
          .boolean()
          .nullable()
          .meta({ description: 'Include added snapshots in preprod snapshot PR comments.' })
          .exactOptional(),
        preprodSnapshotPrCommentsPostOnRemoved: z
          .boolean()
          .nullable()
          .meta({ description: 'Include removed snapshots in preprod snapshot PR comments.' })
          .exactOptional(),
        preprodSnapshotPrCommentsPostOnChanged: z
          .boolean()
          .nullable()
          .meta({ description: 'Include changed snapshots in preprod snapshot PR comments.' })
          .exactOptional(),
        preprodSnapshotPrCommentsPostOnRenamed: z
          .boolean()
          .nullable()
          .meta({ description: 'Include renamed snapshots in preprod snapshot PR comments.' })
          .exactOptional(),
        preprodSizeEnabledQuery: z
          .string()
          .nullable()
          .meta({
            description:
              'Query selecting which preprod builds are size-analyzed. Can be updated with **`project:read`** permission.',
          })
          .exactOptional(),
        preprodDistributionEnabledQuery: z
          .string()
          .nullable()
          .meta({
            description:
              'Query selecting which preprod builds are distributed. Can be updated with **`project:read`** permission.',
          })
          .exactOptional(),
        name: z.string().max(200).meta({ description: 'The name for the project' }).exactOptional(),
        slug: z
          .string()
          .regex(/^(?![0-9]+$)[a-z0-9_\-]+$/)
          .max(100)
          .meta({ description: 'Uniquely identifies a project and is used for the interface.' })
          .exactOptional(),
        platform: z
          .string()
          .nullable()
          .meta({ description: 'The platform for the project' })
          .exactOptional(),
        subjectPrefix: z
          .string()
          .max(200)
          .meta({ description: 'Custom prefix for emails from this project.' })
          .exactOptional(),
        subjectTemplate: z
          .string()
          .max(200)
          .meta({
            description:
              'The email subject to use (excluding the prefix) for individual alerts. Here are the list of variables you can use:\n- `$title`\n- `$shortID`\n- `$projectID`\n- `$orgID`\n- `${tag:key}` - such as `${tag:environment}` or `${tag:release}`.',
          })
          .exactOptional(),
        resolveAge: z
          .int()
          .nullable()
          .meta({
            description:
              "Automatically resolve an issue if it hasn't been seen for this many hours. Set to `0` to disable auto-resolve.",
          })
          .exactOptional(),
        highlightContext: z
          .record(z.string(), z.any())
          .meta({
            description:
              "A JSON mapping of context types to lists of strings for their keys.\nE.g. `{'user': ['id', 'email']}`",
          })
          .exactOptional(),
        highlightTags: z
          .array(z.string())
          .meta({
            description:
              "A list of strings with tag keys to highlight on this project's issues.\nE.g. `['release', 'environment']`",
          })
          .exactOptional(),
        verifySSL: z
          .boolean()
          .meta({
            description:
              'Verify SSL certificates when delivering outbound webhooks and service hooks.',
          })
          .exactOptional(),
        defaultEnvironment: z
          .string()
          .nullable()
          .meta({ description: 'Environment selected by default when viewing this project.' })
          .exactOptional(),
        dataScrubber: z
          .boolean()
          .meta({ description: 'Remove known sensitive values from events before storing them.' })
          .exactOptional(),
        dataScrubberDefaults: z
          .boolean()
          .meta({ description: "Also scrub Sentry's built-in list of sensitive field names." })
          .exactOptional(),
        sensitiveFields: z
          .array(z.string())
          .meta({
            description: 'Additional field names to scrub from events, beyond the defaults.',
          })
          .exactOptional(),
        safeFields: z
          .array(z.string())
          .meta({
            description: 'Field names to exempt from scrubbing, including the built-in defaults.',
          })
          .exactOptional(),
        storeCrashReports: z
          .int()
          .min(-1)
          .max(100)
          .nullable()
          .meta({
            description:
              'Number of native crash report files to store per issue. Use `-1` for unlimited or `0` to store none.',
          })
          .exactOptional(),
        relayPiiConfig: z
          .string()
          .nullable()
          .meta({
            description:
              'Advanced data scrubbing rules, as a JSON string, applied before events are stored.',
          })
          .exactOptional(),
        builtinSymbolSources: z
          .array(z.string())
          .meta({
            description:
              'Identifiers of Sentry-hosted symbol sources to use when symbolicating events.',
          })
          .exactOptional(),
        symbolSources: z
          .string()
          .nullable()
          .meta({
            description:
              'Custom symbol sources, as a JSON string, to use when symbolicating events.',
          })
          .exactOptional(),
        enableNativeSourceServerMapping: z
          .boolean()
          .meta({
            description:
              'Apply source server (srcsrv) information from native debug files to symbolicated frames.',
          })
          .exactOptional(),
        scrubIPAddresses: z
          .boolean()
          .meta({ description: 'Discard client IP addresses rather than storing them on events.' })
          .exactOptional(),
        groupingConfig: z
          .string()
          .nullable()
          .meta({
            description: 'Identifier of the grouping algorithm used to assign events to issues.',
          })
          .exactOptional(),
        groupingEnhancements: z
          .string()
          .nullable()
          .meta({
            description:
              'Grouping enhancement rules, as a newline-delimited config string, adjusting which stack frames contribute to an issue.',
          })
          .exactOptional(),
        fingerprintingRules: z
          .string()
          .nullable()
          .meta({
            description:
              'Fingerprinting rules, as a newline-delimited config string, controlling how events are grouped into issues.',
          })
          .exactOptional(),
        secondaryGroupingConfig: z
          .string()
          .nullable()
          .meta({
            description:
              'Grouping algorithm run alongside the primary one during a grouping migration.',
          })
          .exactOptional(),
        secondaryGroupingExpiry: z
          .int()
          .min(1)
          .nullable()
          .meta({
            description:
              'Unix timestamp after which the secondary grouping algorithm stops running.',
          })
          .exactOptional(),
        scrapeJavaScript: z
          .boolean()
          .meta({
            description: 'Allow Sentry to fetch source files and source maps from your servers.',
          })
          .exactOptional(),
        enableAutoReleaseCreation: z
          .boolean()
          .meta({
            description:
              'Automatically create releases from ingested events. When disabled, releases must be created manually (e.g. via the Sentry CLI).',
          })
          .exactOptional(),
        allowedDomains: z
          .array(z.string())
          .meta({
            description: 'Origins permitted to send events to this project. Use `*` to allow any.',
          })
          .exactOptional(),
        copy_from_project: z
          .int()
          .meta({
            description:
              'ID of a project whose settings, teams, and keys should be copied into this one.',
          })
          .exactOptional(),
        dynamicSamplingBiases: z
          .array(
            z.object({
              id: z
                .enum([
                  'boostEnvironments',
                  'boostKeyTransactions',
                  'boostLatestRelease',
                  'boostLowVolumeTransactions',
                  'boostReplayId',
                  'ignoreHealthChecks',
                  'minimumSampleRate',
                  'recalibrationRule',
                ])
                .meta({
                  description:
                    '* `boostEnvironments`\n* `boostKeyTransactions`\n* `boostLatestRelease`\n* `boostLowVolumeTransactions`\n* `boostReplayId`\n* `ignoreHealthChecks`\n* `minimumSampleRate`\n* `recalibrationRule`',
                }),
              active: z.boolean().default(false).exactOptional(),
            }),
          )
          .meta({
            description:
              'Per-bias toggles adjusting which transactions dynamic sampling favors retaining.',
          })
          .exactOptional(),
        tempestFetchScreenshots: z
          .boolean()
          .meta({
            description:
              'Fetch screenshots attached to console crash reports. Requires the Tempest feature.',
          })
          .exactOptional(),
        scmSourceContextEnabled: z
          .boolean()
          .meta({
            description:
              'Enable on-demand source context fetching from SCM integrations for stack traces.',
          })
          .exactOptional(),
        debugFilesRole: z
          .enum(['member', 'admin', 'manager', 'owner'])
          .nullable()
          .meta({
            description:
              'The role required to download debug information files, ProGuard mappings and source maps. If not set, inherits from organization setting.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/code-mapping-prefixes/stack/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['codeMapping', 'ownershipSyntax'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        raw: z.string().meta({ description: 'The raw contents of the CODEOWNERS file.' }),
        codeMappingId: z
          .string()
          .meta({
            description:
              'The ID of the code mapping used to translate repository paths to stack trace paths.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/:codeowners_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        codeowners_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/:codeowners_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        codeowners_id: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        raw: z
          .string()
          .meta({ description: 'The raw contents of the CODEOWNERS file.' })
          .exactOptional(),
        codeMappingId: z
          .string()
          .meta({
            description:
              'The ID of the code mapping used to translate repository paths to stack trace paths.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/:codeowners_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        codeowners_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        id: z.string().meta({ description: 'The ID of the filter.', readOnly: true }),
        dataType: z
          .enum(['all', 'error', 'log', 'metric', 'span'])
          .meta({
            description:
              'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
          }),
        conditions: z
          .array(
            z.object({
              type: z
                .enum([
                  'error_type',
                  'error_message',
                  'log_message',
                  'metric_name',
                  'release',
                  'environment',
                  'ip_address',
                  'geo_country_code',
                ])
                .meta({
                  description:
                    'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
                }),
              operator: z
                .enum([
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
                ])
                .meta({
                  description:
                    'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                })
                .exactOptional(),
              value: z
                .array(z.string())
                .meta({
                  description:
                    'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
                }),
            }),
          )
          .meta({
            description:
              "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          }),
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the filter was created.', readOnly: true }),
        dateUpdated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the filter was last changed.', readOnly: true }),
        legacyFilter: z
          .string()
          .nullable()
          .meta({
            description:
              'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
            readOnly: true,
          }),
        name: z
          .string()
          .max(256)
          .nullable()
          .meta({ description: 'A human-readable label for the filter.' })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description:
              'Whether the filter drops matching data. An inactive filter is kept but ignored.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/:filter_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        filter_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/:filter_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        filter_id: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        id: z.string().meta({ description: 'The ID of the filter.', readOnly: true }),
        dataType: z
          .enum(['all', 'error', 'log', 'metric', 'span'])
          .meta({
            description:
              'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
          }),
        conditions: z
          .array(
            z.object({
              type: z
                .enum([
                  'error_type',
                  'error_message',
                  'log_message',
                  'metric_name',
                  'release',
                  'environment',
                  'ip_address',
                  'geo_country_code',
                ])
                .meta({
                  description:
                    'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
                }),
              operator: z
                .enum([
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
                ])
                .meta({
                  description:
                    'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                })
                .exactOptional(),
              value: z
                .array(z.string())
                .meta({
                  description:
                    'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
                }),
            }),
          )
          .meta({
            description:
              "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          }),
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the filter was created.', readOnly: true }),
        dateUpdated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the filter was last changed.', readOnly: true }),
        legacyFilter: z
          .string()
          .nullable()
          .meta({
            description:
              'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
            readOnly: true,
          }),
        name: z
          .string()
          .max(256)
          .nullable()
          .meta({ description: 'A human-readable label for the filter.' })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description:
              'Whether the filter drops matching data. An inactive filter is kept but ignored.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/:filter_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        filter_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        visibility: z.enum(['all', 'hidden', 'visible']).default('visible').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        environmentNames: z
          .array(z.string())
          .max(1000)
          .meta({ description: 'List of environment names to update. Maximum 1000.' }),
        isHidden: z
          .boolean()
          .meta({
            description: 'Specify `true` to hide or `false` to show the specified environments.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments/:environment/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        environment: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments/:environment/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        environment: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        isHidden: z
          .boolean()
          .meta({
            description:
              'Specify `true` to make the environment visible or `false` to make the environment hidden.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        statsPeriod: z.string().exactOptional(),
        statsPeriodStart: z.string().exactOptional(),
        statsPeriodEnd: z.string().exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        cursor: z.string().min(1).exactOptional(),
        full: z.stringbool().default(false).exactOptional(),
        sample: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        event_id: z.string().regex(/^[0-9a-f]{32}$/),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id/attachments/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        event_id: z.string().regex(/^[0-9a-f]{32}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({ query: z.string().exactOptional(), cursor: z.string().min(1).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id/attachments/:attachment_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        event_id: z.string().regex(/^[0-9a-f]{32}$/),
        attachment_id: z.string(),
      }),
    ),
    sValidator('query', z.object({ download: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id/source-map-debug/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        event_id: z.string().regex(/^[0-9a-f]{32}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/files/difs/assemble/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z
        .record(
          z.string(),
          z.looseObject({
            name: z
              .string()
              .meta({
                description:
                  'The file name. A ProGuard mapping without `debug_id` can carry it in the name, as in `/proguard/mapping-<uuid>.txt`.',
              }),
            chunks: z
              .array(z.string().regex(/^[0-9a-f]{40}$/))
              .meta({
                description:
                  "The SHA-1 checksums of the file's chunks, in order. Upload missing chunks with the chunk upload endpoint. Send an empty list to poll the file's state.",
              }),
            debug_id: z
              .string()
              .regex(/^[A-Fa-f0-9-]+$/)
              .meta({
                description:
                  'The debug ID to store the file under, overriding the one read from the file.',
              })
              .exactOptional(),
          }),
        )
        .meta({
          description: 'The files to assemble, keyed by the SHA-1 checksum of each whole file.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/files/dsyms/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        debug_id: z.string().exactOptional(),
        code_id: z.string().exactOptional(),
        file_formats: z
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/files/preprodartifacts/assemble/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z.strictObject({
        checksum: z
          .string()
          .regex(/^[0-9a-f]{40}$/)
          .meta({ description: 'SHA-1 checksum of the whole build file.' }),
        chunks: z
          .array(z.string().regex(/^[0-9a-f]{40}$/))
          .meta({
            description:
              "SHA-1 checksums of the file's chunks, in order. Upload missing chunks with the chunk upload endpoint first.",
          }),
        build_configuration: z
          .string()
          .meta({ description: 'Name of the build configuration, such as `Release` or `Debug`.' })
          .exactOptional(),
        release_notes: z
          .string()
          .meta({ description: 'Release notes to show with the build.' })
          .exactOptional(),
        install_groups: z
          .array(z.string().min(1).max(255))
          .min(1)
          .max(16)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Install groups that can install the build.' })
          .exactOptional(),
        head_sha: z
          .string()
          .regex(/^(|[0-9a-f]{40})$/)
          .meta({ description: 'SHA of the commit the build was made from.' })
          .exactOptional(),
        base_sha: z
          .string()
          .regex(/^(|[0-9a-f]{40})$/)
          .meta({
            description:
              'SHA of the commit to compare against, such as the merge base of a pull request. Requires `head_sha`.',
          })
          .exactOptional(),
        provider: z
          .string()
          .max(255)
          .meta({ description: 'VCS provider of the repository, such as `github`.' })
          .exactOptional(),
        head_repo_name: z
          .string()
          .max(255)
          .meta({
            description: 'Name of the repository the build was made from, such as `owner/repo`.',
          })
          .exactOptional(),
        base_repo_name: z
          .string()
          .max(255)
          .meta({ description: 'Name of the repository of the base commit, such as `owner/repo`.' })
          .exactOptional(),
        head_ref: z
          .string()
          .regex(
            /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
          )
          .max(255)
          .meta({ description: 'Branch or ref the build was made from, such as `feature/xyz`.' })
          .exactOptional(),
        base_ref: z
          .string()
          .regex(
            /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
          )
          .max(255)
          .meta({ description: 'Branch or ref of the base commit, such as `main`.' })
          .exactOptional(),
        pr_number: z
          .int()
          .min(1)
          .meta({ description: 'Number of the pull request the build belongs to.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/filters/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/filters/:filter_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        filter_id: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        active: z
          .boolean()
          .meta({
            description:
              'Toggle the browser-extensions, localhost, filtered-transaction, or web-crawlers filter on or off.',
          })
          .exactOptional(),
        subfilters: z
          .array(
            z
              .enum([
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
              ])
              .meta({
                description:
                  '* `ie`\n* `edge`\n* `safari`\n* `firefox`\n* `chrome`\n* `opera`\n* `android`\n* `opera_mini`\n* `ie_pre_9`\n* `ie9`\n* `ie10`\n* `ie11`\n* `opera_pre_15`\n* `android_pre_4`\n* `safari_pre_6`\n* `opera_mini_pre_8`\n* `edge_pre_79`',
              }),
          )
          .meta({
            description:
              '\nSpecifies which legacy browser filters should be active. Anything excluded from the list will be\ndisabled. The options are:\n- `ie` - Internet Explorer Version 11 and lower\n- `edge` - Edge Version 110 and lower\n- `safari` - Safari Version 15 and lower\n- `firefox` - Firefox Version 110 and lower\n- `chrome` - Chrome Version 110 and lower\n- `opera` - Opera Version 99 and lower\n- `android` - Android Version 3 and lower\n- `opera_mini` - Opera Mini Version 34 and lower\n\nDeprecated options:\n- `ie_pre_9` - Internet Explorer Version 8 and lower\n- `ie9` - Internet Explorer Version 9\n- `ie10` - Internet Explorer Version 10\n- `ie11` - Internet Explorer Version 11\n- `safari_pre_6` - Safari Version 5 and lower\n- `opera_pre_15` - Opera Version 14 and lower\n- `opera_mini_pre_8` - Opera Mini Version 8 and lower\n- `android_pre_4` - Android Version 3 and lower\n- `edge_pre_79` - Edge Version 18 and lower (non Chromium based)\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({ cursor: z.string().min(1).exactOptional(), status: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .max(64)
          .nullable()
          .meta({
            description:
              'The optional name of the key. If not provided it will be automatically generated.',
          })
          .exactOptional(),
        rateLimit: z
          .object({
            count: z.int().min(0).nullable().exactOptional(),
            window: z.int().min(0).max(86400).nullable().exactOptional(),
          })
          .meta({
            description:
              'Applies a rate limit to cap the number of errors accepted during a given time window. To\ndisable entirely set `rateLimit` to null.\n```json\n{\n    "rateLimit": {\n        "window": 7200, // time in seconds\n        "count": 1000 // error cap\n    }\n}\n```',
          })
          .exactOptional(),
        useCase: z
          .enum(['user', 'profiling', 'tempest', 'demo'])
          .default('user')
          .meta({ description: '* `user`\n* `profiling`\n* `tempest`\n* `demo`' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/:key_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        key_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/:key_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        key_id: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'The name for the client key' }).exactOptional(),
        isActive: z
          .boolean()
          .meta({ description: 'Activate or deactivate the client key.' })
          .exactOptional(),
        rateLimit: z
          .object({
            count: z.int().min(0).nullable().exactOptional(),
            window: z.int().min(0).max(86400).nullable().exactOptional(),
          })
          .meta({
            description:
              'Applies a rate limit to cap the number of errors accepted during a given time window. To\ndisable entirely set `rateLimit` to null.\n```json\n{\n    "rateLimit": {\n        "window": 7200, // time in seconds\n        "count": 1000 // error cap\n    }\n}\n```',
          })
          .exactOptional(),
        browserSdkVersion: z
          .enum(['latest', '7.x'])
          .meta({
            description:
              'The Sentry Javascript SDK version to use. The currently supported options are:\n\n* `latest` - Most recent version\n* `7.x` - Version 7 releases',
          })
          .exactOptional(),
        dynamicSdkLoaderOptions: z
          .object({
            hasReplay: z.boolean().exactOptional(),
            hasPerformance: z.boolean().exactOptional(),
            hasDebug: z.boolean().exactOptional(),
            hasFeedback: z.boolean().exactOptional(),
            hasLogsAndMetrics: z.boolean().exactOptional(),
          })
          .meta({
            description:
              'Configures multiple options for the Javascript Loader Script.\n- `Performance Monitoring`\n- `Debug Bundles & Logging`\n- `Session Replay` - Note that the loader will load the ES6 bundle instead of the ES5 bundle.\n- `User Feedback` - Note that the loader will load the ES6 bundle instead of the ES5 bundle.\n- `Logs and Metrics` - Note that the loader will load the ES6 bundle instead of the ES5 bundle. Requires SDK >= 10.0.0.\n```json\n{\n    "dynamicSdkLoaderOptions": {\n        "hasReplay": true,\n        "hasPerformance": true,\n        "hasDebug": true,\n        "hasFeedback": true,\n        "hasLogsAndMetrics": true\n    }\n}\n```',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/:key_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        key_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/members/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        monitor_id_or_slug: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        monitor_id_or_slug: z.string(),
      }),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        monitor_id_or_slug: z.string(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug/checkins/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        monitor_id_or_slug: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/ownership/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/ownership/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        raw: z
          .string()
          .meta({
            description:
              'Raw input for ownership configuration. See the [Ownership Rules Documentation](/product/issues/ownership-rules/) to learn more.',
          })
          .exactOptional(),
        fallthrough: z
          .boolean()
          .meta({
            description:
              'A boolean determining who to assign ownership to when an ownership rule has no match. If set to `True`, all project members are made owners. Otherwise, no owners are set.',
          })
          .exactOptional(),
        autoAssignment: z
          .string()
          .meta({
            description:
              'Auto-assignment settings. The available options are:\n- Auto Assign to Issue Owner\n- Auto Assign to Suspect Commits\n- Turn off Auto-Assignment',
          })
          .exactOptional(),
        codeownersAutoSync: z
          .boolean()
          .default(true)
          .meta({
            description: 'Set to `True` to sync issue owners with CODEOWNERS updates in a release.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/size-analysis/status-check-rules/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/size-analysis/status-checks/skip/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        sha: z
          .string()
          .regex(/^[0-9a-f]{40}$/)
          .max(40)
          .meta({ description: 'The full 40-character lowercase commit SHA.' }),
        repository: z
          .string()
          .max(255)
          .meta({ description: 'The repository name in `owner/name` format.' }),
        provider: z
          .enum(['github', 'github_enterprise'])
          .meta({
            description:
              'The repository integration provider.\n\n* `github`\n* `github_enterprise`',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/snapshots/status-check-rules/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/snapshots/status-checks/skip/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        sha: z
          .string()
          .regex(/^[0-9a-f]{40}$/)
          .max(40)
          .meta({ description: 'The full 40-character lowercase commit SHA.' }),
        repository: z
          .string()
          .max(255)
          .meta({ description: 'The repository name in `owner/name` format.' }),
        provider: z
          .enum(['github', 'github_enterprise'])
          .meta({
            description:
              'The repository integration provider.\n\n* `github`\n* `github_enterprise`',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprodartifacts/build-distribution/latest/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        appId: z.string().min(1),
        platform: z.enum(['apple', 'android']),
        buildVersion: z.string().min(1).exactOptional(),
        buildNumber: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.string(),
          ])
          .exactOptional(),
        mainBinaryIdentifier: z.string().min(1).exactOptional(),
        buildConfiguration: z.string().min(1).exactOptional(),
        codesigningType: z.string().min(1).exactOptional(),
        installGroups: z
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprodartifacts/snapshots/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z.looseObject({
        app_id: z
          .string()
          .max(255)
          .meta({
            description: 'ID of the app the snapshot belongs to, such as `com.example.app`.',
          }),
        images: z
          .record(
            z.string(),
            z.looseObject({
              content_hash: z
                .string()
                .meta({
                  description: 'Hash of the uploaded image file, which identifies the image.',
                }),
              display_name: z
                .string()
                .nullable()
                .meta({ description: 'Name to show for the image.' })
                .exactOptional(),
              group: z
                .string()
                .nullable()
                .meta({ description: 'Group to show the image in, such as a device name.' })
                .exactOptional(),
              width: z.int().min(0).meta({ description: 'Width in pixels.' }),
              height: z.int().min(0).meta({ description: 'Height in pixels.' }),
              diff_threshold: z
                .number()
                .min(0)
                .lt(1)
                .nullable()
                .meta({ description: "Overrides the snapshot's `diff_threshold` for this image." })
                .exactOptional(),
              description: z
                .string()
                .nullable()
                .meta({ description: 'Description of the image.' })
                .exactOptional(),
              tags: z
                .xor([z.record(z.string(), z.string()), z.array(z.string())])
                .nullable()
                .meta({
                  description:
                    'Tags of the image, as an object of names to values or a list of names.',
                })
                .exactOptional(),
              canvas_theme: z
                .enum(['light', 'dark'])
                .nullable()
                .meta({
                  description: 'Theme the image was rendered in. Other values count as not set.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: "Metadata of the snapshot's images, keyed by image file name." }),
        diff_threshold: z
          .number()
          .min(0)
          .lt(1)
          .meta({
            description:
              'Fraction of changed pixels, from 0 up to but not including 1, above which an image counts as changed. Images can override it.',
          })
          .exactOptional(),
        selective: z
          .boolean()
          .meta({
            description:
              "Whether the snapshot holds only some of the app's images. Requires `base_sha`.",
          })
          .exactOptional(),
        all_image_file_names: z
          .array(z.string())
          .max(100000)
          .meta({
            description:
              "File names of all the app's images, including the ones a selective snapshot leaves out. Requires `selective`, and must include every key of `images`.",
          })
          .exactOptional(),
        head_sha: z
          .string()
          .regex(/^(|[0-9a-f]{40})$/)
          .meta({ description: 'SHA of the commit the build was made from.' })
          .exactOptional(),
        base_sha: z
          .string()
          .regex(/^(|[0-9a-f]{40})$/)
          .meta({
            description:
              'SHA of the commit to compare against, such as the merge base of a pull request. Requires `head_sha`.',
          })
          .exactOptional(),
        provider: z
          .string()
          .max(255)
          .meta({ description: 'VCS provider of the repository, such as `github`.' })
          .exactOptional(),
        head_repo_name: z
          .string()
          .max(255)
          .meta({
            description: 'Name of the repository the build was made from, such as `owner/repo`.',
          })
          .exactOptional(),
        base_repo_name: z
          .string()
          .max(255)
          .meta({ description: 'Name of the repository of the base commit, such as `owner/repo`.' })
          .exactOptional(),
        head_ref: z
          .string()
          .regex(
            /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
          )
          .max(255)
          .meta({ description: 'Branch or ref the build was made from, such as `feature/xyz`.' })
          .exactOptional(),
        base_ref: z
          .string()
          .regex(
            /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
          )
          .max(255)
          .meta({ description: 'Branch or ref of the base commit, such as `main`.' })
          .exactOptional(),
        pr_number: z
          .int()
          .min(1)
          .meta({ description: 'Number of the pull request the build belongs to.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/profiling/profiles/:profile_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        profile_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/commits/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        version: z.string(),
      }),
    ),
    sValidator('query', z.object({ cursor: z.string().min(1).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        version: z.string(),
      }),
    ),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        version: z.string(),
      }),
    ),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/:file_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        version: z.string(),
        file_id: z.string(),
      }),
    ),
    sValidator('query', z.object({ download: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/:file_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        version: z.string(),
        file_id: z.string(),
      }),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/:file_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        version: z.string(),
        file_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/completion/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        replay_id: z.string().regex(/^[0-9a-f]{32}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/clicks/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        replay_id: z.string().regex(/^[0-9a-f]{32}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        cursor: z.string().min(1).exactOptional(),
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/recording-segments/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        replay_id: z.string().regex(/^[0-9a-f]{32}$/),
      }),
    ),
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
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/recording-segments/:segment_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        replay_id: z.string().regex(/^[0-9a-f]{32}$/),
        segment_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/viewed-by/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        replay_id: z.string().regex(/^[0-9a-f]{32}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/jobs/delete/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/jobs/delete/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        data: z.object({
          rangeStart: z.iso.datetime({ offset: true }),
          rangeEnd: z.iso.datetime({ offset: true }),
          environments: z.array(z.string()),
          query: z.string().nullable(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/jobs/delete/:job_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        job_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/repo/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator('query', z.object({ includeMappingCount: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/repo/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        repositoryId: z.int().meta({ description: 'The ID of the repository to link.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/seer/repos/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        sortBy: z.enum(['-name', '-provider', 'name', 'provider']).exactOptional(),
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
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/seer/repos/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z
        .object({
          repos: z
            .array(
              z
                .object({
                  repository_id: z
                    .int()
                    .meta({
                      description: 'The ID of an active, supported repository in the organization.',
                    }),
                  branch_name: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        "The branch Seer works from in this repository. Leave empty to use the repository's default branch.",
                    })
                    .exactOptional(),
                  instructions: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Extra context Seer should use when working with this repository.',
                    })
                    .exactOptional(),
                  branch_overrides: z
                    .array(
                      z
                        .object({
                          tag_name: z.string().meta({ description: 'Event tag key to match.' }),
                          tag_value: z.string().meta({ description: 'Event tag value to match.' }),
                          branch_name: z
                            .string()
                            .meta({
                              description:
                                'The repository branch Seer uses for issues whose events have this tag value.',
                            }),
                        })
                        .meta({
                          description:
                            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                        }),
                    )
                    .meta({
                      description: 'Deprecated. Branch overrides selected by matching tags.',
                      deprecated: true,
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                }),
            )
            .meta({ description: 'Repositories to link and configure for Seer in this project.' }),
        })
        .meta({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/seer/repos/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z
        .object({
          repos: z
            .array(
              z
                .object({
                  repository_id: z
                    .int()
                    .meta({
                      description: 'The ID of an active, supported repository in the organization.',
                    }),
                  branch_name: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        "The branch Seer works from in this repository. Leave empty to use the repository's default branch.",
                    })
                    .exactOptional(),
                  instructions: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Extra context Seer should use when working with this repository.',
                    })
                    .exactOptional(),
                  branch_overrides: z
                    .array(
                      z
                        .object({
                          tag_name: z.string().meta({ description: 'Event tag key to match.' }),
                          tag_value: z.string().meta({ description: 'Event tag value to match.' }),
                          branch_name: z
                            .string()
                            .meta({
                              description:
                                'The repository branch Seer uses for issues whose events have this tag value.',
                            }),
                        })
                        .meta({
                          description:
                            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                        }),
                    )
                    .meta({
                      description: 'Deprecated. Branch overrides selected by matching tags.',
                      deprecated: true,
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                }),
            )
            .meta({ description: 'Repositories to link and configure for Seer in this project.' }),
        })
        .meta({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/stacktrace-link/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        file: z.string(),
        platform: z.string().exactOptional(),
        absPath: z.string().exactOptional(),
        commitId: z.string().exactOptional(),
        sdkName: z.string().exactOptional(),
        module: z.string().exactOptional(),
        package: z.string().exactOptional(),
        lineNo: z.string().exactOptional(),
        groupId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/stats/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        stat: z.enum(['blacklisted', 'generated', 'received', 'rejected']).exactOptional(),
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        until: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        resolution: z.enum(['10s', '1d', '1h']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator('query', z.object({ id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator('query', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        type: z
          .enum(['http', 'gcs', 's3', 'azure'])
          .meta({
            description:
              'The type of the source.\n\n* `http` - SymbolServer (HTTP)\n* `gcs` - Google Cloud Storage\n* `s3` - Amazon S3\n* `azure` - Azure Blob Storage',
          }),
        name: z.string().meta({ description: 'The human-readable name of the source.' }),
        id: z
          .string()
          .meta({
            description:
              "The internal ID of the source. Must be distinct from all other source IDs and cannot start with '`sentry:`'. If this is not provided, a new UUID will be generated.",
          })
          .exactOptional(),
        layout: z
          .object({
            type: z
              .enum([
                'native',
                'symstore',
                'symstore_index2',
                'ssqp',
                'unified',
                'debuginfod',
                'slashsymbols',
                'nnsymstore',
              ])
              .meta({
                description:
                  "The source's layout type.\n\n* `native`\n* `symstore`\n* `symstore_index2`\n* `ssqp`\n* `unified`\n* `debuginfod`\n* `slashsymbols`\n* `nnsymstore`",
              }),
            casing: z
              .enum(['lowercase', 'uppercase', 'default'])
              .meta({
                description:
                  "The source's casing rules.\n\n* `lowercase`\n* `uppercase`\n* `default`",
              }),
          })
          .meta({
            description:
              'Layout settings for the source. This is required for HTTP, GCS, and S3 sources.\n\n**`type`** ***(string)*** - The layout of the folder structure. The options are:\n- `native` - Platform-Specific (SymStore / GDB / LLVM)\n- `symstore` - Microsoft SymStore\n- `symstore_index2` - Microsoft SymStore (with index2.txt)\n- `ssqp` - Microsoft SSQP\n- `unified` - Unified Symbol Server Layout\n- `debuginfod` - debuginfod\n- `nnsymstore` - Nintendo Symbol Store\n\n**`casing`** ***(string)*** - The layout of the folder structure. The options are:\n- `default` - Default (mixed case)\n- `uppercase` - Uppercase\n- `lowercase` - Lowercase\n\n```json\n{\n    "layout": {\n        "type": "native"\n        "casing": "default"\n    }\n}\n```',
          })
          .exactOptional(),
        filters: z
          .object({
            filetypes: z
              .array(
                z
                  .enum([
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
                  ])
                  .meta({
                    description:
                      '* `pe`\n* `pdb`\n* `portablepdb`\n* `mach_debug`\n* `mach_code`\n* `elf_debug`\n* `elf_code`\n* `wasm_debug`\n* `wasm_code`\n* `breakpad`\n* `sourcebundle`\n* `uuidmap`\n* `bcsymbolmap`\n* `il2cpp`\n* `proguard`\n* `dartsymbolmap`',
                  }),
              )
              .meta({ description: 'The file types enabled for the source.' })
              .exactOptional(),
            path_patterns: z
              .array(z.string())
              .meta({ description: 'The debug and code file paths enabled for the source.' })
              .exactOptional(),
            requires_checksum: z
              .boolean()
              .meta({ description: 'Whether the source requires debug checksums.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Filter settings for the source. This is optional for all sources.\n\n**`filetypes`** ***(list)*** - A list of file types that can be found on this source. If this is left empty, all file types will be enabled. The options are:\n- `pe` - Windows executable files\n- `pdb` - Windows debug files\n- `portablepdb` - .NET portable debug files\n- `mach_code` - MacOS executable files\n- `mach_debug` - MacOS debug files\n- `elf_code` - ELF executable files\n- `elf_debug` - ELF debug files\n- `wasm_code` - WASM executable files\n- `wasm_debug` - WASM debug files\n- `breakpad` - Breakpad symbol files\n- `sourcebundle` - Source code bundles\n- `uuidmap` - Apple UUID mapping files\n- `bcsymbolmap` - Apple bitcode symbol maps\n- `il2cpp` - Unity IL2CPP mapping files\n- `proguard` - ProGuard mapping files\n\n**`path_patterns`** ***(list)*** - A list of glob patterns to check against the debug and code file paths of debug files. Only files that match one of these patterns will be requested from the source. If this is left empty, no path-based filtering takes place.\n\n**`requires_checksum`** ***(boolean)*** - Whether this source requires a debug checksum to be sent with each request. Defaults to `false`.\n\n```json\n{\n    "filters": {\n        "filetypes": ["pe", "pdb", "portablepdb"],\n        "path_patterns": ["*ffmpeg*"]\n    }\n}\n```',
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: "The source's URL. Optional for HTTP sources, invalid for all others.",
          })
          .exactOptional(),
        username: z
          .string()
          .meta({
            description:
              'The user name for accessing the source. Optional for HTTP sources, invalid for all others.',
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'The password for accessing the source. Optional for HTTP sources, invalid for all others.',
          })
          .exactOptional(),
        bucket: z
          .string()
          .meta({
            description:
              'The GCS or S3 bucket where the source resides. Required for GCS and S3 source, invalid for HTTP sources.',
          })
          .exactOptional(),
        region: z
          .enum([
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
          ])
          .meta({
            description:
              "The source's [S3 region](https://docs.aws.amazon.com/general/latest/gr/s3.html). Required for S3 sources, invalid for all others.\n\n* `us-east-2` - US East (Ohio)\n* `us-east-1` - US East (N. Virginia)\n* `us-west-1` - US West (N. California)\n* `us-west-2` - US West (Oregon)\n* `ap-east-1` - Asia Pacific (Hong Kong)\n* `ap-south-1` - Asia Pacific (Mumbai)\n* `ap-northeast-2` - Asia Pacific (Seoul)\n* `ap-southeast-1` - Asia Pacific (Singapore)\n* `ap-southeast-2` - Asia Pacific (Sydney)\n* `ap-northeast-1` - Asia Pacific (Tokyo)\n* `ca-central-1` - Canada (Central)\n* `cn-north-1` - China (Beijing)\n* `cn-northwest-1` - China (Ningxia)\n* `eu-central-1` - EU (Frankfurt)\n* `eu-west-1` - EU (Ireland)\n* `eu-west-2` - EU (London)\n* `eu-west-3` - EU (Paris)\n* `eu-north-1` - EU (Stockholm)\n* `sa-east-1` - South America (São Paulo)\n* `us-gov-east-1` - AWS GovCloud (US-East)\n* `us-gov-west-1` - AWS GovCloud (US)",
          })
          .exactOptional(),
        access_key: z
          .string()
          .meta({
            description:
              'The [AWS Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
          })
          .exactOptional(),
        secret_key: z
          .string()
          .meta({
            description:
              'The [AWS Secret Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
          })
          .exactOptional(),
        prefix: z
          .string()
          .meta({
            description:
              'The GCS, Azure or [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html) prefix. Optional for GCS, Azure and S3 sources, invalid for HTTP.',
          })
          .exactOptional(),
        client_email: z
          .string()
          .meta({
            description:
              'The GCS email address for authentication. Required for GCS sources, invalid for all others.',
          })
          .exactOptional(),
        private_key: z
          .string()
          .meta({
            description:
              'The GCS private key. Required for GCS sources if not using impersonated tokens. Invalid for all others.',
          })
          .exactOptional(),
        account: z
          .string()
          .meta({
            description:
              'The Azure storage account name. Required for Azure sources, invalid for all others.',
          })
          .exactOptional(),
        container: z
          .string()
          .meta({
            description:
              'The Azure blob container name. Required for Azure sources, invalid for all others.',
          })
          .exactOptional(),
        tenant_id: z
          .string()
          .meta({
            description:
              'The Microsoft Entra tenant ID. Required for Azure sources, invalid for all others.',
          })
          .exactOptional(),
        client_id: z
          .string()
          .meta({
            description:
              'The Microsoft Entra application (client) ID. Required for Azure sources, invalid for all others.',
          })
          .exactOptional(),
        client_secret: z
          .string()
          .meta({
            description:
              'The Microsoft Entra client secret. Required for Azure sources, invalid for all others.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        type: z
          .enum(['http', 'gcs', 's3', 'azure'])
          .meta({
            description:
              'The type of the source.\n\n* `http` - SymbolServer (HTTP)\n* `gcs` - Google Cloud Storage\n* `s3` - Amazon S3\n* `azure` - Azure Blob Storage',
          }),
        name: z.string().meta({ description: 'The human-readable name of the source.' }),
        id: z
          .string()
          .meta({
            description:
              "The internal ID of the source. Must be distinct from all other source IDs and cannot start with '`sentry:`'. If this is not provided, a new UUID will be generated.",
          })
          .exactOptional(),
        layout: z
          .object({
            type: z
              .enum([
                'native',
                'symstore',
                'symstore_index2',
                'ssqp',
                'unified',
                'debuginfod',
                'slashsymbols',
                'nnsymstore',
              ])
              .meta({
                description:
                  "The source's layout type.\n\n* `native`\n* `symstore`\n* `symstore_index2`\n* `ssqp`\n* `unified`\n* `debuginfod`\n* `slashsymbols`\n* `nnsymstore`",
              }),
            casing: z
              .enum(['lowercase', 'uppercase', 'default'])
              .meta({
                description:
                  "The source's casing rules.\n\n* `lowercase`\n* `uppercase`\n* `default`",
              }),
          })
          .meta({
            description:
              'Layout settings for the source. This is required for HTTP, GCS, and S3 sources.\n\n**`type`** ***(string)*** - The layout of the folder structure. The options are:\n- `native` - Platform-Specific (SymStore / GDB / LLVM)\n- `symstore` - Microsoft SymStore\n- `symstore_index2` - Microsoft SymStore (with index2.txt)\n- `ssqp` - Microsoft SSQP\n- `unified` - Unified Symbol Server Layout\n- `debuginfod` - debuginfod\n- `nnsymstore` - Nintendo Symbol Store\n\n**`casing`** ***(string)*** - The layout of the folder structure. The options are:\n- `default` - Default (mixed case)\n- `uppercase` - Uppercase\n- `lowercase` - Lowercase\n\n```json\n{\n    "layout": {\n        "type": "native"\n        "casing": "default"\n    }\n}\n```',
          })
          .exactOptional(),
        filters: z
          .object({
            filetypes: z
              .array(
                z
                  .enum([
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
                  ])
                  .meta({
                    description:
                      '* `pe`\n* `pdb`\n* `portablepdb`\n* `mach_debug`\n* `mach_code`\n* `elf_debug`\n* `elf_code`\n* `wasm_debug`\n* `wasm_code`\n* `breakpad`\n* `sourcebundle`\n* `uuidmap`\n* `bcsymbolmap`\n* `il2cpp`\n* `proguard`\n* `dartsymbolmap`',
                  }),
              )
              .meta({ description: 'The file types enabled for the source.' })
              .exactOptional(),
            path_patterns: z
              .array(z.string())
              .meta({ description: 'The debug and code file paths enabled for the source.' })
              .exactOptional(),
            requires_checksum: z
              .boolean()
              .meta({ description: 'Whether the source requires debug checksums.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Filter settings for the source. This is optional for all sources.\n\n**`filetypes`** ***(list)*** - A list of file types that can be found on this source. If this is left empty, all file types will be enabled. The options are:\n- `pe` - Windows executable files\n- `pdb` - Windows debug files\n- `portablepdb` - .NET portable debug files\n- `mach_code` - MacOS executable files\n- `mach_debug` - MacOS debug files\n- `elf_code` - ELF executable files\n- `elf_debug` - ELF debug files\n- `wasm_code` - WASM executable files\n- `wasm_debug` - WASM debug files\n- `breakpad` - Breakpad symbol files\n- `sourcebundle` - Source code bundles\n- `uuidmap` - Apple UUID mapping files\n- `bcsymbolmap` - Apple bitcode symbol maps\n- `il2cpp` - Unity IL2CPP mapping files\n- `proguard` - ProGuard mapping files\n\n**`path_patterns`** ***(list)*** - A list of glob patterns to check against the debug and code file paths of debug files. Only files that match one of these patterns will be requested from the source. If this is left empty, no path-based filtering takes place.\n\n**`requires_checksum`** ***(boolean)*** - Whether this source requires a debug checksum to be sent with each request. Defaults to `false`.\n\n```json\n{\n    "filters": {\n        "filetypes": ["pe", "pdb", "portablepdb"],\n        "path_patterns": ["*ffmpeg*"]\n    }\n}\n```',
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: "The source's URL. Optional for HTTP sources, invalid for all others.",
          })
          .exactOptional(),
        username: z
          .string()
          .meta({
            description:
              'The user name for accessing the source. Optional for HTTP sources, invalid for all others.',
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'The password for accessing the source. Optional for HTTP sources, invalid for all others.',
          })
          .exactOptional(),
        bucket: z
          .string()
          .meta({
            description:
              'The GCS or S3 bucket where the source resides. Required for GCS and S3 source, invalid for HTTP sources.',
          })
          .exactOptional(),
        region: z
          .enum([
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
          ])
          .meta({
            description:
              "The source's [S3 region](https://docs.aws.amazon.com/general/latest/gr/s3.html). Required for S3 sources, invalid for all others.\n\n* `us-east-2` - US East (Ohio)\n* `us-east-1` - US East (N. Virginia)\n* `us-west-1` - US West (N. California)\n* `us-west-2` - US West (Oregon)\n* `ap-east-1` - Asia Pacific (Hong Kong)\n* `ap-south-1` - Asia Pacific (Mumbai)\n* `ap-northeast-2` - Asia Pacific (Seoul)\n* `ap-southeast-1` - Asia Pacific (Singapore)\n* `ap-southeast-2` - Asia Pacific (Sydney)\n* `ap-northeast-1` - Asia Pacific (Tokyo)\n* `ca-central-1` - Canada (Central)\n* `cn-north-1` - China (Beijing)\n* `cn-northwest-1` - China (Ningxia)\n* `eu-central-1` - EU (Frankfurt)\n* `eu-west-1` - EU (Ireland)\n* `eu-west-2` - EU (London)\n* `eu-west-3` - EU (Paris)\n* `eu-north-1` - EU (Stockholm)\n* `sa-east-1` - South America (São Paulo)\n* `us-gov-east-1` - AWS GovCloud (US-East)\n* `us-gov-west-1` - AWS GovCloud (US)",
          })
          .exactOptional(),
        access_key: z
          .string()
          .meta({
            description:
              'The [AWS Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
          })
          .exactOptional(),
        secret_key: z
          .string()
          .meta({
            description:
              'The [AWS Secret Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
          })
          .exactOptional(),
        prefix: z
          .string()
          .meta({
            description:
              'The GCS, Azure or [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html) prefix. Optional for GCS, Azure and S3 sources, invalid for HTTP.',
          })
          .exactOptional(),
        client_email: z
          .string()
          .meta({
            description:
              'The GCS email address for authentication. Required for GCS sources, invalid for all others.',
          })
          .exactOptional(),
        private_key: z
          .string()
          .meta({
            description:
              'The GCS private key. Required for GCS sources if not using impersonated tokens. Invalid for all others.',
          })
          .exactOptional(),
        account: z
          .string()
          .meta({
            description:
              'The Azure storage account name. Required for Azure sources, invalid for all others.',
          })
          .exactOptional(),
        container: z
          .string()
          .meta({
            description:
              'The Azure blob container name. Required for Azure sources, invalid for all others.',
          })
          .exactOptional(),
        tenant_id: z
          .string()
          .meta({
            description:
              'The Microsoft Entra tenant ID. Required for Azure sources, invalid for all others.',
          })
          .exactOptional(),
        client_id: z
          .string()
          .meta({
            description:
              'The Microsoft Entra application (client) ID. Required for Azure sources, invalid for all others.',
          })
          .exactOptional(),
        client_secret: z
          .string()
          .meta({
            description:
              'The Microsoft Entra client secret. Required for Azure sources, invalid for all others.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator('query', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/teams/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator('query', z.object({ cursor: z.string().min(1).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/teams/:team_id_or_slug/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        team_id_or_slug: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/teams/:team_id_or_slug/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        team_id_or_slug: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/trace-items/:item_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        item_id: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        trace_id: z.string(),
        item_type: z.enum([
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
        routing_hint: z.string().exactOptional(),
        timestamp: z.iso.datetime({ offset: true }).exactOptional(),
        statsPeriod: z.string().exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/user-feedback/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator('query', z.object({ cursor: z.string().min(1).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/user-feedback/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        name: z.string().max(128).meta({ description: "User's name." }),
        email: z.email().max(75).meta({ description: "User's email address." }),
        comments: z.string().max(4096).meta({ description: 'Comments supplied by user.' }),
        event_id: z
          .string()
          .max(32)
          .meta({
            description:
              'The event ID. This can be retrieved from the [beforeSend callback](https://docs.sentry.io/platforms/javascript/configuration/filtering/#using-beforesend).',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/users/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({ query: z.string().exactOptional(), cursor: z.string().min(1).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/tags/:key/values/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        key: z.string(),
      }),
    ),
    sValidator('query', z.object({ cursor: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator('query', z.object({ cursor: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        url: z.string().meta({ description: 'The URL for the webhook.' }),
        events: z.array(z.string()).meta({ description: 'The events to subscribe to.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/:hook_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        hook_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/:hook_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        hook_id: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        url: z.string().meta({ description: 'The URL for the webhook.' }),
        events: z.array(z.string()).meta({ description: 'The events to subscribe to.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/:hook_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        hook_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/issues/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        statsPeriod: z.string().exactOptional(),
        shortIdLookup: z.enum(['1', '0']).exactOptional(),
        query: z.string().exactOptional(),
        hashes: z.string().exactOptional(),
        sort: z
          .enum(['date', 'new', 'trends', 'freq', 'user', 'recommended'])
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
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/issues/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        status: z
          .string()
          .meta({
            description:
              'The new status for the issues. Valid values are `"resolved"`, `"resolvedInNextRelease"`, `"unresolved"`, and `"ignored"`.',
          })
          .exactOptional(),
        statusDetails: z
          .object({
            inRelease: z.string().exactOptional(),
            inNextRelease: z.boolean().exactOptional(),
            inCommit: z.string().exactOptional(),
            ignoreDuration: z.int().exactOptional(),
            ignoreCount: z.int().exactOptional(),
            ignoreWindow: z.int().exactOptional(),
            ignoreUserCount: z.int().exactOptional(),
            ignoreUserWindow: z.int().exactOptional(),
          })
          .meta({
            description:
              'Additional details about the resolution. Valid values are `"inRelease"`, `"inNextRelease"`, `"inCommit"`, `"ignoreDuration"`, `"ignoreCount"`, `"ignoreWindow"`, `"ignoreUserCount"`, and `"ignoreUserWindow"`.',
          })
          .exactOptional(),
        ignoreDuration: z
          .int()
          .meta({ description: 'The number of minutes to ignore this issue.' })
          .exactOptional(),
        isPublic: z
          .boolean()
          .meta({ description: 'Sets the issue to public or private.' })
          .exactOptional(),
        merge: z
          .boolean()
          .meta({ description: 'Allows to merge or unmerge different issues.' })
          .exactOptional(),
        assignedTo: z
          .string()
          .meta({
            description:
              'The actor ID (or username) of the user or team that should be assigned to this issue.',
          })
          .exactOptional(),
        hasSeen: z
          .boolean()
          .meta({
            description:
              'In case this API call is invoked with a user context this allows changing of the flag that indicates if the user has seen the event.',
          })
          .exactOptional(),
        isBookmarked: z
          .boolean()
          .meta({
            description:
              'In case this API call is invoked with a user context this allows changing of the bookmark flag.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/issues/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        id: z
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
