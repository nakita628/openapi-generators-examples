import { t } from 'elysia'

export const GoogleTypeMoneySchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({ description: 'The three-letter currency code defined in ISO 4217.' }),
    ),
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      }),
    ),
    units: t.Optional(
      t.String({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      }),
    ),
  },
  { description: 'Represents an amount of money with its currency type.' },
)

export const GoogleCloudRecommenderV1beta1CostProjectionSchema = t.Object(
  {
    cost: t.Optional(GoogleTypeMoneySchema),
    duration: t.Optional(t.String({ description: 'Duration for which this cost applies.' })),
  },
  { description: 'Contains metadata about how much money a recommendation can save or incur.' },
)

export const GoogleCloudRecommenderV1beta1ReliabilityProjectionSchema = t.Object(
  {
    details: t.Optional(
      t.Record(t.String(), t.Unknown(), { description: 'Per-recommender projection.' }),
    ),
    risks: t.Optional(
      t.Array(
        t.UnionEnum(['RISK_TYPE_UNSPECIFIED', 'SERVICE_DISRUPTION', 'DATA_LOSS', 'ACCESS_DENY'], {
          default: undefined,
        }),
        { description: 'Reliability risks mitigated by this recommendation.' },
      ),
    ),
  },
  { description: 'Contains information on the impact of a reliability recommendation.' },
)

export const GoogleCloudRecommenderV1beta1SecurityProjectionSchema = t.Object(
  {
    details: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'This field can be used by the recommender to define details specific to security impact.',
      }),
    ),
  },
  { description: 'Contains various ways of describing the impact on Security.' },
)

export const GoogleCloudRecommenderV1beta1SustainabilityProjectionSchema = t.Object(
  {
    duration: t.Optional(
      t.String({ description: 'Duration for which this sustanability applies.' }),
    ),
    kgCO2e: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Carbon Footprint generated in kg of CO2 equivalent. Chose kg_c_o2e so that the name renders correctly in camelCase (kgCO2e).',
      }),
    ),
  },
  {
    description:
      'Contains metadata about how much sustainability a recommendation can save or incur.',
  },
)

export const GoogleCloudRecommenderV1beta1ImpactSchema = t.Object(
  {
    category: t.Optional(
      t.UnionEnum(
        [
          'CATEGORY_UNSPECIFIED',
          'COST',
          'SECURITY',
          'PERFORMANCE',
          'MANAGEABILITY',
          'SUSTAINABILITY',
          'RELIABILITY',
        ],
        { description: 'Category that is being targeted.', default: undefined },
      ),
    ),
    costProjection: t.Optional(GoogleCloudRecommenderV1beta1CostProjectionSchema),
    reliabilityProjection: t.Optional(GoogleCloudRecommenderV1beta1ReliabilityProjectionSchema),
    securityProjection: t.Optional(GoogleCloudRecommenderV1beta1SecurityProjectionSchema),
    sustainabilityProjection: t.Optional(
      GoogleCloudRecommenderV1beta1SustainabilityProjectionSchema,
    ),
  },
  { description: 'Contains the impact a recommendation can have for a given category.' },
)

export const GoogleCloudRecommenderV1beta1InsightRecommendationReferenceSchema = t.Object(
  {
    recommendation: t.Optional(
      t.String({
        description:
          'Recommendation resource name, e.g. projects/[PROJECT_NUMBER]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]/recommendations/[RECOMMENDATION_ID]',
      }),
    ),
  },
  { description: 'Reference to an associated recommendation.' },
)

export const GoogleCloudRecommenderV1beta1InsightStateInfoSchema = t.Object(
  {
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'ACCEPTED', 'DISMISSED'], {
        description: 'Insight state.',
        default: undefined,
      }),
    ),
    stateMetadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'A map of metadata for the state, provided by user or automations systems.',
      }),
    ),
  },
  { description: 'Information related to insight state.' },
)

export const GoogleCloudRecommenderV1beta1InsightSchema = t.Object(
  {
    associatedRecommendations: t.Optional(
      t.Array(GoogleCloudRecommenderV1beta1InsightRecommendationReferenceSchema, {
        description: 'Recommendations derived from this insight.',
      }),
    ),
    category: t.Optional(
      t.UnionEnum(
        [
          'CATEGORY_UNSPECIFIED',
          'COST',
          'SECURITY',
          'PERFORMANCE',
          'MANAGEABILITY',
          'SUSTAINABILITY',
          'RELIABILITY',
        ],
        { description: 'Category being targeted by the insight.', default: undefined },
      ),
    ),
    content: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'A struct of custom fields to explain the insight. Example: "grantedPermissionsCount": "1000"',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Free-form human readable summary in English. The maximum length is 500 characters.',
      }),
    ),
    etag: t.Optional(
      t.String({
        description:
          'Fingerprint of the Insight. Provides optimistic locking when updating states.',
      }),
    ),
    insightSubtype: t.Optional(
      t.String({
        description: 'Insight subtype. Insight content schema will be stable for a given subtype.',
      }),
    ),
    lastRefreshTime: t.Optional(
      t.String({ description: 'Timestamp of the latest data used to generate the insight.' }),
    ),
    name: t.Optional(t.String({ description: 'Name of the insight.' })),
    observationPeriod: t.Optional(
      t.String({
        description:
          'Observation period that led to the insight. The source data used to generate the insight ends at last_refresh_time and begins at (last_refresh_time - observation_period).',
      }),
    ),
    severity: t.Optional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], {
        description: "Insight's severity.",
        default: undefined,
      }),
    ),
    stateInfo: t.Optional(GoogleCloudRecommenderV1beta1InsightStateInfoSchema),
    targetResources: t.Optional(
      t.Array(t.String(), {
        description: 'Fully qualified resource names that this insight is targeting.',
      }),
    ),
  },
  {
    description:
      'An insight along with the information used to derive the insight. The insight may have associated recommendations as well.',
  },
)

export const GoogleCloudRecommenderV1beta1InsightTypeGenerationConfigSchema = t.Object(
  {
    params: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Parameters for this InsightTypeGenerationConfig. These configs can be used by or are applied to all subtypes.',
      }),
    ),
  },
  {
    description:
      'A configuration to customize the generation of insights. Eg, customizing the lookback period considered when generating a insight.',
  },
)

export const GoogleCloudRecommenderV1beta1InsightTypeConfigSchema = t.Object(
  {
    annotations: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Allows clients to store small amounts of arbitrary data. Annotations must follow the Kubernetes syntax. The total size of all keys and values combined is limited to 256k. Key can have 2 segments: prefix (optional) and name (required), separated by a slash (/). Prefix must be a DNS subdomain. Name must be 63 characters or less, begin and end with alphanumerics, with dashes (-), underscores (_), dots (.), and alphanumerics between.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'A user-settable field to provide a human-readable name to be used in user interfaces.',
      }),
    ),
    etag: t.Optional(
      t.String({
        description:
          'Fingerprint of the InsightTypeConfig. Provides optimistic locking when updating.',
      }),
    ),
    insightTypeGenerationConfig: t.Optional(
      GoogleCloudRecommenderV1beta1InsightTypeGenerationConfigSchema,
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of insight type config. Eg, projects/[PROJECT_NUMBER]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]/config',
      }),
    ),
    revisionId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. The revision ID of the config. A new revision is committed whenever the config is changed in any way. The format is an 8-character hexadecimal string.',
        readOnly: true,
      }),
    ),
    updateTime: t.Optional(t.String({ description: 'Last time when the config was updated.' })),
  },
  { description: 'Configuration for an InsightType.' },
)

export const GoogleCloudRecommenderV1beta1ListInsightsResponseSchema = t.Object(
  {
    insights: t.Optional(
      t.Array(GoogleCloudRecommenderV1beta1InsightSchema, {
        description: 'The set of insights for the `parent` resource.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token that can be used to request the next page of results. This field is empty if there are no additional results.',
      }),
    ),
  },
  { description: 'Response to the `ListInsights` method.' },
)

export const GoogleCloudRecommenderV1beta1RecommendationInsightReferenceSchema = t.Object(
  {
    insight: t.Optional(
      t.String({
        description:
          'Insight resource name, e.g. projects/[PROJECT_NUMBER]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]/insights/[INSIGHT_ID]',
      }),
    ),
  },
  { description: 'Reference to an associated insight.' },
)

export const GoogleCloudRecommenderV1beta1ValueMatcherSchema = t.Object(
  {
    matchesPattern: t.Optional(
      t.String({
        description:
          'To be used for full regex matching. The regular expression is using the Google RE2 syntax (https://github.com/google/re2/wiki/Syntax), so to be used with RE2::FullMatch',
      }),
    ),
  },
  { description: 'Contains various matching options for values for a GCP resource field.' },
)

export const GoogleCloudRecommenderV1beta1OperationSchema = t.Object(
  {
    action: t.Optional(
      t.String({
        description:
          "Type of this operation. Contains one of 'add', 'remove', 'replace', 'move', 'copy', 'test' and 'custom' operations. This field is case-insensitive and always populated.",
      }),
    ),
    path: t.Optional(
      t.String({
        description:
          'Path to the target field being operated on. If the operation is at the resource level, then path should be "/". This field is always populated.',
      }),
    ),
    pathFilters: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Set of filters to apply if `path` refers to array elements or nested array elements in order to narrow down to a single unique element that is being tested/modified. This is intended to be an exact match per filter. To perform advanced matching, use path_value_matchers. * Example: ``` { "/versions/*/name" : "it-123" "/versions/*/targetSize/percent": 20 } ``` * Example: ``` { "/bindings/*/role": "roles/owner" "/bindings/*/condition" : null } ``` * Example: ``` { "/bindings/*/role": "roles/owner" "/bindings/*/members/*" : ["x@example.com", "y@example.com"] } ``` When both path_filters and path_value_matchers are set, an implicit AND must be performed.',
      }),
    ),
    pathValueMatchers: t.Optional(
      t.Record(t.String(), GoogleCloudRecommenderV1beta1ValueMatcherSchema, {
        description:
          'Similar to path_filters, this contains set of filters to apply if `path` field refers to array elements. This is meant to support value matching beyond exact match. To perform exact match, use path_filters. When both path_filters and path_value_matchers are set, an implicit AND must be performed.',
      }),
    ),
    resource: t.Optional(
      t.String({
        description:
          'Contains the fully qualified resource name. This field is always populated. ex: //cloudresourcemanager.googleapis.com/projects/foo.',
      }),
    ),
    resourceType: t.Optional(
      t.String({
        description:
          'Type of GCP resource being modified/tested. This field is always populated. Example: cloudresourcemanager.googleapis.com/Project, compute.googleapis.com/Instance',
      }),
    ),
    sourcePath: t.Optional(
      t.String({
        description:
          "Can be set with action 'copy' or 'move' to indicate the source field within resource or source_resource, ignored if provided for other operation types.",
      }),
    ),
    sourceResource: t.Optional(
      t.String({
        description:
          'Can be set with action \'copy\' to copy resource configuration across different resources of the same type. Example: A resource clone can be done via action = \'copy\', path = "/", from = "/", source_resource = and resource_name = . This field is empty for all other values of `action`.',
      }),
    ),
    value: t.Optional(t.Unknown()),
    valueMatcher: t.Optional(GoogleCloudRecommenderV1beta1ValueMatcherSchema),
  },
  {
    description:
      'Contains an operation for a resource loosely based on the JSON-PATCH format with support for: * Custom filters for describing partial array patch. * Extended path values for describing nested arrays. * Custom fields for describing the resource for which the operation is being described. * Allows extension to custom operations not natively supported by RFC6902. See https://tools.ietf.org/html/rfc6902 for details on the original RFC.',
  },
)

export const GoogleCloudRecommenderV1beta1OperationGroupSchema = t.Object(
  {
    operations: t.Optional(
      t.Array(GoogleCloudRecommenderV1beta1OperationSchema, {
        description:
          'List of operations across one or more resources that belong to this group. Loosely based on RFC6902 and should be performed in the order they appear.',
      }),
    ),
  },
  { description: 'Group of operations that need to be performed atomically.' },
)

export const GoogleCloudRecommenderV1beta1RecommendationContentSchema = t.Object(
  {
    operationGroups: t.Optional(
      t.Array(GoogleCloudRecommenderV1beta1OperationGroupSchema, {
        description:
          'Operations to one or more Google Cloud resources grouped in such a way that, all operations within one group are expected to be performed atomically and in an order.',
      }),
    ),
    overview: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Condensed overview information about the recommendation.',
      }),
    ),
  },
  { description: 'Contains what resources are changing and how they are changing.' },
)

export const GoogleCloudRecommenderV1beta1RecommendationStateInfoSchema = t.Object(
  {
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'CLAIMED', 'SUCCEEDED', 'FAILED', 'DISMISSED'], {
        description: 'The state of the recommendation, Eg ACTIVE, SUCCEEDED, FAILED.',
        default: undefined,
      }),
    ),
    stateMetadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'A map of metadata for the state, provided by user or automations systems.',
      }),
    ),
  },
  { description: 'Information for state. Contains state and metadata.' },
)

export const GoogleCloudRecommenderV1beta1RecommendationSchema = t.Object(
  {
    additionalImpact: t.Optional(
      t.Array(GoogleCloudRecommenderV1beta1ImpactSchema, {
        description:
          'Optional set of additional impact that this recommendation may have when trying to optimize for the primary category. These may be positive or negative.',
      }),
    ),
    associatedInsights: t.Optional(
      t.Array(GoogleCloudRecommenderV1beta1RecommendationInsightReferenceSchema, {
        description: 'Insights that led to this recommendation.',
      }),
    ),
    content: t.Optional(GoogleCloudRecommenderV1beta1RecommendationContentSchema),
    description: t.Optional(
      t.String({
        description:
          'Free-form human readable summary in English. The maximum length is 500 characters.',
      }),
    ),
    etag: t.Optional(
      t.String({
        description:
          'Fingerprint of the Recommendation. Provides optimistic locking when updating states.',
      }),
    ),
    lastRefreshTime: t.Optional(
      t.String({
        description:
          'Last time this recommendation was refreshed by the system that created it in the first place.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of recommendation.' })),
    primaryImpact: t.Optional(GoogleCloudRecommenderV1beta1ImpactSchema),
    priority: t.Optional(
      t.UnionEnum(['PRIORITY_UNSPECIFIED', 'P4', 'P3', 'P2', 'P1'], {
        description: "Recommendation's priority.",
        default: undefined,
      }),
    ),
    recommenderSubtype: t.Optional(
      t.String({
        description:
          'Contains an identifier for a subtype of recommendations produced for the same recommender. Subtype is a function of content and impact, meaning a new subtype might be added when significant changes to `content` or `primary_impact.category` are introduced. See the Recommenders section to see a list of subtypes for a given Recommender. Examples: For recommender = "google.iam.policy.Recommender", recommender_subtype can be one of "REMOVE_ROLE"/"REPLACE_ROLE"',
      }),
    ),
    stateInfo: t.Optional(GoogleCloudRecommenderV1beta1RecommendationStateInfoSchema),
    xorGroupId: t.Optional(
      t.String({
        description:
          'Corresponds to a mutually exclusive group ID within a recommender. A non-empty ID indicates that the recommendation belongs to a mutually exclusive group. This means that only one recommendation within the group is suggested to be applied.',
      }),
    ),
  },
  {
    description:
      'A recommendation along with a suggested action. E.g., a rightsizing recommendation for an underutilized VM, IAM role recommendations, etc',
  },
)

export const GoogleCloudRecommenderV1beta1ListRecommendationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token that can be used to request the next page of results. This field is empty if there are no additional results.',
      }),
    ),
    recommendations: t.Optional(
      t.Array(GoogleCloudRecommenderV1beta1RecommendationSchema, {
        description: 'The set of recommendations for the `parent` resource.',
      }),
    ),
  },
  { description: 'Response to the `ListRecommendations` method.' },
)

export const GoogleCloudRecommenderV1beta1MarkInsightAcceptedRequestSchema = t.Object(
  {
    etag: t.Optional(
      t.String({
        description: 'Required. Fingerprint of the Insight. Provides optimistic locking.',
      }),
    ),
    stateMetadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. State properties user wish to include with this state. Full replace of the current state_metadata.',
      }),
    ),
  },
  { description: 'Request for the `MarkInsightAccepted` method.' },
)

export const GoogleCloudRecommenderV1beta1MarkRecommendationClaimedRequestSchema = t.Object(
  {
    etag: t.Optional(
      t.String({
        description: 'Required. Fingerprint of the Recommendation. Provides optimistic locking.',
      }),
    ),
    stateMetadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'State properties to include with this state. Overwrites any existing `state_metadata`. Keys must match the regex `/^a-z0-9{0,62}$/`. Values must match the regex `/^[a-zA-Z0-9_./-]{0,255}$/`.',
      }),
    ),
  },
  { description: 'Request for the `MarkRecommendationClaimed` Method.' },
)

export const GoogleCloudRecommenderV1beta1MarkRecommendationDismissedRequestSchema = t.Object(
  {
    etag: t.Optional(
      t.String({ description: 'Fingerprint of the Recommendation. Provides optimistic locking.' }),
    ),
  },
  { description: 'Request for the `MarkRecommendationDismissed` Method.' },
)

export const GoogleCloudRecommenderV1beta1MarkRecommendationFailedRequestSchema = t.Object(
  {
    etag: t.Optional(
      t.String({
        description: 'Required. Fingerprint of the Recommendation. Provides optimistic locking.',
      }),
    ),
    stateMetadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'State properties to include with this state. Overwrites any existing `state_metadata`. Keys must match the regex `/^a-z0-9{0,62}$/`. Values must match the regex `/^[a-zA-Z0-9_./-]{0,255}$/`.',
      }),
    ),
  },
  { description: 'Request for the `MarkRecommendationFailed` Method.' },
)

export const GoogleCloudRecommenderV1beta1MarkRecommendationSucceededRequestSchema = t.Object(
  {
    etag: t.Optional(
      t.String({
        description: 'Required. Fingerprint of the Recommendation. Provides optimistic locking.',
      }),
    ),
    stateMetadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'State properties to include with this state. Overwrites any existing `state_metadata`. Keys must match the regex `/^a-z0-9{0,62}$/`. Values must match the regex `/^[a-zA-Z0-9_./-]{0,255}$/`.',
      }),
    ),
  },
  { description: 'Request for the `MarkRecommendationSucceeded` Method.' },
)

export const GoogleCloudRecommenderV1beta1RecommenderGenerationConfigSchema = t.Object(
  {
    params: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Parameters for this RecommenderGenerationConfig. These configs can be used by or are applied to all subtypes.',
      }),
    ),
  },
  {
    description:
      'A Configuration to customize the generation of recommendations. Eg, customizing the lookback period considered when generating a recommendation.',
  },
)

export const GoogleCloudRecommenderV1beta1RecommenderConfigSchema = t.Object(
  {
    annotations: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Allows clients to store small amounts of arbitrary data. Annotations must follow the Kubernetes syntax. The total size of all keys and values combined is limited to 256k. Key can have 2 segments: prefix (optional) and name (required), separated by a slash (/). Prefix must be a DNS subdomain. Name must be 63 characters or less, begin and end with alphanumerics, with dashes (-), underscores (_), dots (.), and alphanumerics between.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'A user-settable field to provide a human-readable name to be used in user interfaces.',
      }),
    ),
    etag: t.Optional(
      t.String({
        description:
          'Fingerprint of the RecommenderConfig. Provides optimistic locking when updating.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of recommender config. Eg, projects/[PROJECT_NUMBER]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]/config',
      }),
    ),
    recommenderGenerationConfig: t.Optional(
      GoogleCloudRecommenderV1beta1RecommenderGenerationConfigSchema,
    ),
    revisionId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. The revision ID of the config. A new revision is committed whenever the config is changed in any way. The format is an 8-character hexadecimal string.',
        readOnly: true,
      }),
    ),
    updateTime: t.Optional(t.String({ description: 'Last time when the config was updated.' })),
  },
  { description: 'Configuration for a Recommender.' },
)
