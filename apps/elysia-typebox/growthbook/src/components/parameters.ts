import { t } from 'elysia'

export const LimitParamsSchema = t.Integer({
  minimum: 1,
  maximum: 100,
  description: 'The number of items to return',
  default: 10,
})

export const OffsetParamsSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  description: 'How many items to skip (use in conjunction with limit for pagination)',
  default: 0,
})

export const ProjectIdParamsSchema = t.String({ description: 'Filter by project id' })

export const ClientKeyParamsSchema = t.String({
  description: "Filter by a SDK connection's client key",
})

export const SkipPaginationParamsSchema = t.Boolean({
  description:
    'If true, return all matching items and ignore limit/offset.\nSelf-hosted only. Has no effect unless API_ALLOW_SKIP_PAGINATION is set to true or 1.',
  default: false,
})

export const IdParamsSchema = t.String({ description: 'The id of the requested resource' })

export const WithRevisionsParamsSchema = t.UnionEnum(['all', 'drafts', 'published', 'none'], {
  description: 'Also return feature revisions (all, draft, or published statuses)',
  default: undefined,
})

export const IdsParamsSchema = t.String({
  description:
    'Comma-separated list of feature IDs (URL-encoded if needed). Example: `my_feature,another_feature`\n',
})

export const FeatureIdParamsSchema = t.String()

export const StatusParamsSchema = t.Union([t.String(), t.Array(t.String())], {
  description:
    'Filter by revision status. Single value, comma-separated list, repeated params (?status=draft&status=approved), or `all-drafts` shorthand for all active-draft statuses (draft, pending-review, approved, changes-requested).',
})

export const AuthorParamsSchema = t.String()

export const MineParamsSchema = t.Boolean({
  description:
    "If true, return only revisions authored by or contributed to by the calling user. Needs a personal access token, or an organization API key that assumes a named member's role. Mutually exclusive with `author`.",
})

export const VersionParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const OverrideDraftLimitParamsSchema = t.Boolean({
  description:
    'If the organization caps concurrent drafts per feature (`maxConcurrentDrafts` setting), requests at or over the cap are rejected with a 409. Pass `true` to create the draft anyway. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
})

export const RuleIdParamsSchema = t.String()

export const ArchivedParamsSchema = t.Boolean({
  description:
    'Whether to include archived features. Defaults to `false` (non-archived only). Pass `true` to include archived features alongside non-archived ones.',
})

export const SkipSchemaValidationParamsSchema = t.Boolean({
  description: 'Deprecated — pass `skipSchemaValidation` in the request body instead.',
  deprecated: true,
})

export const IgnoreWarningsParamsSchema = t.Boolean({
  description: 'Deprecated — pass `ignoreWarnings` in the request body instead.',
  deprecated: true,
})

export const FormatParamsSchema = t.UnionEnum(['minimal', 'full'], {
  description:
    '`minimal` (default) returns only what changed, with id-keyed arrays bucketed into added/removed/modified items. `full` returns the complete before/after content of the revision.',
  default: undefined,
})

export const BaseParamsSchema = t.Union(
  [t.Literal('baseVersion'), t.Literal('live'), t.Integer({ maximum: 9007199254740991 })],
  {
    description:
      "Compare against: `baseVersion` (default — the revision's own `baseVersion`, matches the in-app review view), `live` (the currently-live revision), or an integer version (an arbitrary historical revision).",
  },
)

export const LogIdParamsSchema = t.String()

export const DatasourceIdParamsSchema = t.String({ description: 'Filter by Data Source' })

export const TrackingKeyParamsSchema = t.String({
  description: 'Filter by experiment tracking key',
})

export const ExperimentIdParamsSchema = t.String({
  description:
    'Filter the returned list by the experiment tracking key (not the internal experiment ID). Note, this was deprecated to help reduce confusion, consider using `trackingKey` instead, which is functionally identical. You cannot use both params at the same time.',
  deprecated: true,
})

export const QParamsSchema = t.String({
  description:
    "Raw experiment search/filter string (same syntax as the app's experiment list filters, e.g. `status:running tag:checkout`). Negation (`!`) and operators (`~`, `^`, `>`, `<`, `=`) are not supported and return a 400",
})

export const OwnerParamsSchema = t.String({
  description: 'Filter by comma-separated owner ids, names, or emails',
})

export const ResultParamsSchema = t.Array(
  t.UnionEnum(['dnf', 'won', 'lost', 'inconclusive'], { default: undefined }),
  {
    description:
      "Filter by comma-separated results (won, lost, inconclusive, dnf). Matches the experiment's recorded result — set when an experiment is stopped and retained if it's later restarted, so running experiments can match too",
  },
)

export const TagParamsSchema = t.String({ description: 'Filter by comma-separated tags' })

export const ImplementationTypeParamsSchema = t.Array(
  t.UnionEnum(['feature', 'visualChange', 'redirect'], { default: undefined }),
  {
    description:
      'Filter by comma-separated implementation types (feature, visualChange, redirect) — the kinds of changes linked to the experiment. To filter standard experiments vs bandits, use `bandits` instead',
  },
)

export const MetricIdParamsSchema = t.String({
  description:
    'Filter by comma-separated metric ids. Matches experiments that use a metric as a goal, secondary, or guardrail metric',
})

export const BanditsParamsSchema = t.Boolean({
  description: 'When true, return only multi-armed bandits; when false, exclude them',
})

export const SortByParamsSchema = t.UnionEnum(['dateCreated', 'dateUpdated', 'name'], {
  description: 'Field to sort the results by',
  default: 'dateCreated',
})

export const SortOrderParamsSchema = t.UnionEnum(['asc', 'desc'], {
  description: 'Sort direction (used with `sortBy`)',
  default: 'asc',
})

export const PhaseParamsSchema = t.String({
  description:
    'Phase index, defaulting to the latest phase. `experiment.enhancedStatus` describes the latest phase, so it is omitted for any other phase.',
})

export const DimensionParamsSchema = t.String()

export const LinkedChangesParamsSchema = t.UnionEnum(['materialize', 'remove'], {
  description:
    'Required while the experiment still serves through linked changes. "materialize" keeps a stopped experiment\'s released variation as a permanent force rule on each linked Feature Flag; "remove" acknowledges that the linked changes stop serving.',
  default: undefined,
})

export const VariationIdParamsSchema = t.String()

export const SnapshotIdParamsSchema = t.String({ description: 'The snapshot id' })

export const EventIdParamsSchema = t.String({ description: 'The event id' })

export const AutoPublishParamsSchema = t.Boolean({
  description: 'Publish the resulting revision immediately instead of leaving it as a draft.',
})

export const DraftVersionParamsSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    "Remove the rule from this existing draft revision instead of live. Required when the rule hasn't been published yet — omitting it targets the live revision, which has nothing to remove.",
})

export const IncludeArchivedParamsSchema = t.Boolean({
  description:
    'Whether to include archived metrics. Defaults to `true`. Pass `false` to return only non-archived metrics.',
})

export const TypeParamsSchema = t.String({
  description: 'Filter by comma-separated experiment types (feature, visualChange, redirect)',
})

export const StartDateParamsSchema = t.String({
  description: 'Only include experiments that have a phase which ended on or after this date',
})

export const EndDateParamsSchema = t.String({
  description: 'Only include experiments that have a phase which ended on or before this date',
})

export const PropertyParamsSchema = t.String({ description: 'The attribute property' })

export const WithProxyParamsSchema = t.String()

export const MultiOrgParamsSchema = t.String()

export const KeyParamsSchema = t.String({ description: 'The key of the requested sdkConnection' })

export const SdkConnectionIdParamsSchema = t.String({
  description: 'Restrict results to revisions of a single SDK Connection.',
})

export const WebhookIdParamsSchema = t.String({ description: "The webhook's id in this revision" })

export const DataSourceIdParamsSchema = t.String({ description: 'The id of the data source' })

export const IncludeExperimentParamsSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'Include the associated experiment in payload',
})

export const VisualChangeIdParamsSchema = t.String({
  description: 'Specify a specific visual change',
})

export const SavedGroupIdParamsSchema = t.String({
  description:
    'Restrict results to revisions for a single saved group. When omitted, returns revisions across every saved group the caller can read.',
})

export const EffectiveParamsSchema = t.Boolean({
  description:
    "When true, includes fields inherited across the lineage (the family's accumulated schema). When false (default), returns only this config's own fields.",
})

export const SourceParamsSchema = t.String({
  description:
    'Render using a previously-captured source projection (its named types). Only affects the typed-code formats (`typescript`/`protobuf`/`python`/`go`/`rust`); ignored if the source has no projection.',
})

export const SearchParamsSchema = t.String({
  description: 'Search string to search organization names, owner emails, and external ids by',
})

export const FactTableIdParamsSchema = t.String({ description: 'Specify a specific fact table' })

export const IdTypeParamsSchema = t.String({
  description:
    'Only return runs for this id type. When omitted, runs for all id types are returned.',
})

export const RunIdParamsSchema = t.String({
  description: 'The id of the aggregated table run (e.g. aftr_...)',
})

export const DeleteMissingParamsSchema = t.Boolean({
  description: 'Whether to delete code references that are no longer present in the submitted data',
  default: false,
})

export const UserNameParamsSchema = t.String({ description: 'Name of the user.' })

export const UserEmailParamsSchema = t.String({ description: 'Email address of the user.' })

export const GlobalRoleParamsSchema = t.String({ description: 'Name of the global role' })

export const WaitParamsSchema = t.Integer({
  minimum: 0,
  maximum: 30,
  description: 'Seconds to wait for a decision before responding, up to 30',
})

export const TableIdParamsSchema = t.String({
  description: 'The id of the information schema table',
})

export const EnvironmentParamsSchema = t.String()

export const ProjectParamsSchema = t.Array(t.String(), {
  description: 'Comma-separated Project ids. Matches ramps on Feature Flags in any of them.',
})

export const FeatureParamsSchema = t.Array(t.String(), {
  description: 'Comma-separated Feature Flag ids.',
})

export const CustomFieldsParamsSchema = t.Record(t.String(), t.Array(t.String()), {
  description:
    'Custom field values, as `customFields[<key>]=<value>`. Comma-separate several values for one key.',
})

export const ReasonParamsSchema = t.String({
  description: "Used when the body has no `reason`, for tools whose payload can't be changed.",
})

export const EntityTypeParamsSchema = t.UnionEnum(
  [
    'agreement',
    'approvalFlow',
    'revision',
    'aiPrompt',
    'aiCredential',
    'attribute',
    'experiment',
    'project',
    'environment',
    'feature',
    'featureRevisionLog',
    'urlRedirect',
    'experimentQaOverride',
    'metric',
    'metricAnalysis',
    'metricGroup',
    'populationData',
    'population',
    'datasource',
    'comment',
    'sdk-connection',
    'user',
    'organization',
    'apiKey',
    'oauthAuthCode',
    'oauthGrant',
    'oauthRefreshToken',
    'installation',
    'savedGroup',
    'constant',
    'config',
    'segment',
    'archetype',
    'team',
    'vercelNativeIntegration',
    'factTable',
    'customField',
    'autoRun',
    'experimentTemplate',
    'safeRollout',
    'decisionCriteria',
    'execReport',
    'holdout',
    'savedQuery',
    'dashboard',
    'dashboardTemplate',
    'incrementalRefresh',
    'vector',
    'customHook',
    'ssoConnection',
    'sqlResultChunk',
    'rampSchedule',
    'rampScheduleTemplate',
    'learning',
    'contextualBandit',
    'interleaving',
    'eventForwarderConfig',
  ],
  { default: undefined },
)

export const EntityIdParamsSchema = t.String({ description: 'Omit for every entity of this type' })

export const BeforeParamsSchema = t.String({
  description:
    "Only return entries older than this date-time. To page back, pass the previous page's `nextCursor` instead.",
})

export const EventsParamsSchema = t.String({
  description:
    'Comma-separated exact event names, e.g. "feature.updated". Wildcards like "feature.*" are not supported.',
})

export const AfterParamsSchema = t.Date({ description: 'Only events at or after this time' })

export const IndexParamsSchema = t.String()

export const DeleteMembersParamsSchema = t.String({
  description: "When 'true', enables deleting a team that contains members",
})

export const CacheParamsSchema = t.UnionEnum(['preferred', 'required', 'never'], {
  description:
    'Controls cache behavior for this exploration: `preferred` (default) returns a cached result if one exists, otherwise runs a new query; `never` always runs a new query, ignoring any cached results; `required` only returns a cached result, if none exists returns exploration: null with a message',
  default: undefined,
})

export const QueryParamsSchema = t.String({ maxLength: 200, default: '' })

export const SkipParamsSchema = t.Integer({ minimum: 0, maximum: 10000, default: 0 })

export const MetricIdsParamsSchema = t.Array(t.String({ minLength: 1, maxLength: 255 }), {
  minItems: 1,
  maxItems: 20,
})

export const StageParamsSchema = t.UnionEnum(['draft', 'running', 'analysis-period', 'stopped'], {
  default: undefined,
})
