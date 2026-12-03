import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const GoogleTypeMoneySchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({ description: 'The three-letter currency code defined in ISO 4217.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      }),
    ),
    units: Type.Optional(
      Type.String({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      }),
    ),
  },
  { ref: 'GoogleTypeMoney', description: 'Represents an amount of money with its currency type.' },
)

export type GoogleTypeMoney = Static<typeof GoogleTypeMoneySchema>

export const GoogleCloudRecommenderV1beta1CostProjectionSchema = Type.Object(
  {
    cost: Type.Optional(GoogleTypeMoneySchema),
    duration: Type.Optional(Type.String({ description: 'Duration for which this cost applies.' })),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1CostProjection',
    description: 'Contains metadata about how much money a recommendation can save or incur.',
  },
)

export type GoogleCloudRecommenderV1beta1CostProjection = Static<
  typeof GoogleCloudRecommenderV1beta1CostProjectionSchema
>

export const GoogleCloudRecommenderV1beta1ReliabilityProjectionSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'Per-recommender projection.',
      }),
    ),
    risks: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('RISK_TYPE_UNSPECIFIED'),
          Type.Literal('SERVICE_DISRUPTION'),
          Type.Literal('DATA_LOSS'),
          Type.Literal('ACCESS_DENY'),
        ]),
        { description: 'Reliability risks mitigated by this recommendation.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1ReliabilityProjection',
    description: 'Contains information on the impact of a reliability recommendation.',
  },
)

export type GoogleCloudRecommenderV1beta1ReliabilityProjection = Static<
  typeof GoogleCloudRecommenderV1beta1ReliabilityProjectionSchema
>

export const GoogleCloudRecommenderV1beta1SecurityProjectionSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'This field can be used by the recommender to define details specific to security impact.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1SecurityProjection',
    description: 'Contains various ways of describing the impact on Security.',
  },
)

export type GoogleCloudRecommenderV1beta1SecurityProjection = Static<
  typeof GoogleCloudRecommenderV1beta1SecurityProjectionSchema
>

export const GoogleCloudRecommenderV1beta1SustainabilityProjectionSchema = Type.Object(
  {
    duration: Type.Optional(
      Type.String({ description: 'Duration for which this sustanability applies.' }),
    ),
    kgCO2e: Type.Optional(
      Type.Number({
        description:
          'Carbon Footprint generated in kg of CO2 equivalent. Chose kg_c_o2e so that the name renders correctly in camelCase (kgCO2e).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1SustainabilityProjection',
    description:
      'Contains metadata about how much sustainability a recommendation can save or incur.',
  },
)

export type GoogleCloudRecommenderV1beta1SustainabilityProjection = Static<
  typeof GoogleCloudRecommenderV1beta1SustainabilityProjectionSchema
>

export const GoogleCloudRecommenderV1beta1ImpactSchema = Type.Object(
  {
    category: Type.Optional(
      Type.Union(
        [
          Type.Literal('CATEGORY_UNSPECIFIED'),
          Type.Literal('COST'),
          Type.Literal('SECURITY'),
          Type.Literal('PERFORMANCE'),
          Type.Literal('MANAGEABILITY'),
          Type.Literal('SUSTAINABILITY'),
          Type.Literal('RELIABILITY'),
        ],
        { description: 'Category that is being targeted.' },
      ),
    ),
    costProjection: Type.Optional(GoogleCloudRecommenderV1beta1CostProjectionSchema),
    reliabilityProjection: Type.Optional(GoogleCloudRecommenderV1beta1ReliabilityProjectionSchema),
    securityProjection: Type.Optional(GoogleCloudRecommenderV1beta1SecurityProjectionSchema),
    sustainabilityProjection: Type.Optional(
      GoogleCloudRecommenderV1beta1SustainabilityProjectionSchema,
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1Impact',
    description: 'Contains the impact a recommendation can have for a given category.',
  },
)

export type GoogleCloudRecommenderV1beta1Impact = Static<
  typeof GoogleCloudRecommenderV1beta1ImpactSchema
>

export const GoogleCloudRecommenderV1beta1InsightRecommendationReferenceSchema = Type.Object(
  {
    recommendation: Type.Optional(
      Type.String({
        description:
          'Recommendation resource name, e.g. projects/[PROJECT_NUMBER]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]/recommendations/[RECOMMENDATION_ID]',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1InsightRecommendationReference',
    description: 'Reference to an associated recommendation.',
  },
)

export type GoogleCloudRecommenderV1beta1InsightRecommendationReference = Static<
  typeof GoogleCloudRecommenderV1beta1InsightRecommendationReferenceSchema
>

export const GoogleCloudRecommenderV1beta1InsightStateInfoSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('ACCEPTED'),
          Type.Literal('DISMISSED'),
        ],
        { description: 'Insight state.' },
      ),
    ),
    stateMetadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'A map of metadata for the state, provided by user or automations systems.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1InsightStateInfo',
    description: 'Information related to insight state.',
  },
)

export type GoogleCloudRecommenderV1beta1InsightStateInfo = Static<
  typeof GoogleCloudRecommenderV1beta1InsightStateInfoSchema
>

export const GoogleCloudRecommenderV1beta1InsightSchema = Type.Object(
  {
    associatedRecommendations: Type.Optional(
      Type.Array(GoogleCloudRecommenderV1beta1InsightRecommendationReferenceSchema, {
        description: 'Recommendations derived from this insight.',
      }),
    ),
    category: Type.Optional(
      Type.Union(
        [
          Type.Literal('CATEGORY_UNSPECIFIED'),
          Type.Literal('COST'),
          Type.Literal('SECURITY'),
          Type.Literal('PERFORMANCE'),
          Type.Literal('MANAGEABILITY'),
          Type.Literal('SUSTAINABILITY'),
          Type.Literal('RELIABILITY'),
        ],
        { description: 'Category being targeted by the insight.' },
      ),
    ),
    content: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'A struct of custom fields to explain the insight. Example: "grantedPermissionsCount": "1000"',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Free-form human readable summary in English. The maximum length is 500 characters.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Fingerprint of the Insight. Provides optimistic locking when updating states.',
      }),
    ),
    insightSubtype: Type.Optional(
      Type.String({
        description: 'Insight subtype. Insight content schema will be stable for a given subtype.',
      }),
    ),
    lastRefreshTime: Type.Optional(
      Type.String({ description: 'Timestamp of the latest data used to generate the insight.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the insight.' })),
    observationPeriod: Type.Optional(
      Type.String({
        description:
          'Observation period that led to the insight. The source data used to generate the insight ends at last_refresh_time and begins at (last_refresh_time - observation_period).',
      }),
    ),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEVERITY_UNSPECIFIED'),
          Type.Literal('LOW'),
          Type.Literal('MEDIUM'),
          Type.Literal('HIGH'),
          Type.Literal('CRITICAL'),
        ],
        { description: "Insight's severity." },
      ),
    ),
    stateInfo: Type.Optional(GoogleCloudRecommenderV1beta1InsightStateInfoSchema),
    targetResources: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Fully qualified resource names that this insight is targeting.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1Insight',
    description:
      'An insight along with the information used to derive the insight. The insight may have associated recommendations as well.',
  },
)

export type GoogleCloudRecommenderV1beta1Insight = Static<
  typeof GoogleCloudRecommenderV1beta1InsightSchema
>

export const GoogleCloudRecommenderV1beta1InsightTypeGenerationConfigSchema = Type.Object(
  {
    params: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Parameters for this InsightTypeGenerationConfig. These configs can be used by or are applied to all subtypes.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1InsightTypeGenerationConfig',
    description:
      'A configuration to customize the generation of insights. Eg, customizing the lookback period considered when generating a insight.',
  },
)

export type GoogleCloudRecommenderV1beta1InsightTypeGenerationConfig = Static<
  typeof GoogleCloudRecommenderV1beta1InsightTypeGenerationConfigSchema
>

export const GoogleCloudRecommenderV1beta1InsightTypeConfigSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Allows clients to store small amounts of arbitrary data. Annotations must follow the Kubernetes syntax. The total size of all keys and values combined is limited to 256k. Key can have 2 segments: prefix (optional) and name (required), separated by a slash (/). Prefix must be a DNS subdomain. Name must be 63 characters or less, begin and end with alphanumerics, with dashes (-), underscores (_), dots (.), and alphanumerics between.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'A user-settable field to provide a human-readable name to be used in user interfaces.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Fingerprint of the InsightTypeConfig. Provides optimistic locking when updating.',
      }),
    ),
    insightTypeGenerationConfig: Type.Optional(
      GoogleCloudRecommenderV1beta1InsightTypeGenerationConfigSchema,
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of insight type config. Eg, projects/[PROJECT_NUMBER]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]/config',
      }),
    ),
    revisionId: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. The revision ID of the config. A new revision is committed whenever the config is changed in any way. The format is an 8-character hexadecimal string.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Last time when the config was updated.' }),
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1InsightTypeConfig',
    description: 'Configuration for an InsightType.',
  },
)

export type GoogleCloudRecommenderV1beta1InsightTypeConfig = Static<
  typeof GoogleCloudRecommenderV1beta1InsightTypeConfigSchema
>

export const GoogleCloudRecommenderV1beta1ListInsightsResponseSchema = Type.Object(
  {
    insights: Type.Optional(
      Type.Array(GoogleCloudRecommenderV1beta1InsightSchema, {
        description: 'The set of insights for the `parent` resource.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be used to request the next page of results. This field is empty if there are no additional results.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1ListInsightsResponse',
    description: 'Response to the `ListInsights` method.',
  },
)

export type GoogleCloudRecommenderV1beta1ListInsightsResponse = Static<
  typeof GoogleCloudRecommenderV1beta1ListInsightsResponseSchema
>

export const GoogleCloudRecommenderV1beta1RecommendationInsightReferenceSchema = Type.Object(
  {
    insight: Type.Optional(
      Type.String({
        description:
          'Insight resource name, e.g. projects/[PROJECT_NUMBER]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]/insights/[INSIGHT_ID]',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1RecommendationInsightReference',
    description: 'Reference to an associated insight.',
  },
)

export type GoogleCloudRecommenderV1beta1RecommendationInsightReference = Static<
  typeof GoogleCloudRecommenderV1beta1RecommendationInsightReferenceSchema
>

export const GoogleCloudRecommenderV1beta1ValueMatcherSchema = Type.Object(
  {
    matchesPattern: Type.Optional(
      Type.String({
        description:
          'To be used for full regex matching. The regular expression is using the Google RE2 syntax (https://github.com/google/re2/wiki/Syntax), so to be used with RE2::FullMatch',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1ValueMatcher',
    description: 'Contains various matching options for values for a GCP resource field.',
  },
)

export type GoogleCloudRecommenderV1beta1ValueMatcher = Static<
  typeof GoogleCloudRecommenderV1beta1ValueMatcherSchema
>

export const GoogleCloudRecommenderV1beta1OperationSchema = Type.Object(
  {
    action: Type.Optional(
      Type.String({
        description:
          "Type of this operation. Contains one of 'add', 'remove', 'replace', 'move', 'copy', 'test' and 'custom' operations. This field is case-insensitive and always populated.",
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          'Path to the target field being operated on. If the operation is at the resource level, then path should be "/". This field is always populated.',
      }),
    ),
    pathFilters: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'Set of filters to apply if `path` refers to array elements or nested array elements in order to narrow down to a single unique element that is being tested/modified. This is intended to be an exact match per filter. To perform advanced matching, use path_value_matchers. * Example: ``` { "/versions/*/name" : "it-123" "/versions/*/targetSize/percent": 20 } ``` * Example: ``` { "/bindings/*/role": "roles/owner" "/bindings/*/condition" : null } ``` * Example: ``` { "/bindings/*/role": "roles/owner" "/bindings/*/members/*" : ["x@example.com", "y@example.com"] } ``` When both path_filters and path_value_matchers are set, an implicit AND must be performed.',
      }),
    ),
    pathValueMatchers: Type.Optional(
      Type.Record(Type.String(), GoogleCloudRecommenderV1beta1ValueMatcherSchema, {
        description:
          'Similar to path_filters, this contains set of filters to apply if `path` field refers to array elements. This is meant to support value matching beyond exact match. To perform exact match, use path_filters. When both path_filters and path_value_matchers are set, an implicit AND must be performed.',
      }),
    ),
    resource: Type.Optional(
      Type.String({
        description:
          'Contains the fully qualified resource name. This field is always populated. ex: //cloudresourcemanager.googleapis.com/projects/foo.',
      }),
    ),
    resourceType: Type.Optional(
      Type.String({
        description:
          'Type of GCP resource being modified/tested. This field is always populated. Example: cloudresourcemanager.googleapis.com/Project, compute.googleapis.com/Instance',
      }),
    ),
    sourcePath: Type.Optional(
      Type.String({
        description:
          "Can be set with action 'copy' or 'move' to indicate the source field within resource or source_resource, ignored if provided for other operation types.",
      }),
    ),
    sourceResource: Type.Optional(
      Type.String({
        description:
          'Can be set with action \'copy\' to copy resource configuration across different resources of the same type. Example: A resource clone can be done via action = \'copy\', path = "/", from = "/", source_resource = and resource_name = . This field is empty for all other values of `action`.',
      }),
    ),
    value: Type.Optional(
      Type.Any({
        description:
          "Value for the `path` field. Will be set for actions:'add'/'replace'. Maybe set for action: 'test'. Either this or `value_matcher` will be set for 'test' operation. An exact match must be performed.",
      }),
    ),
    valueMatcher: Type.Optional(GoogleCloudRecommenderV1beta1ValueMatcherSchema),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1Operation',
    description:
      'Contains an operation for a resource loosely based on the JSON-PATCH format with support for: * Custom filters for describing partial array patch. * Extended path values for describing nested arrays. * Custom fields for describing the resource for which the operation is being described. * Allows extension to custom operations not natively supported by RFC6902. See https://tools.ietf.org/html/rfc6902 for details on the original RFC.',
  },
)

export type GoogleCloudRecommenderV1beta1Operation = Static<
  typeof GoogleCloudRecommenderV1beta1OperationSchema
>

export const GoogleCloudRecommenderV1beta1OperationGroupSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Array(GoogleCloudRecommenderV1beta1OperationSchema, {
        description:
          'List of operations across one or more resources that belong to this group. Loosely based on RFC6902 and should be performed in the order they appear.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1OperationGroup',
    description: 'Group of operations that need to be performed atomically.',
  },
)

export type GoogleCloudRecommenderV1beta1OperationGroup = Static<
  typeof GoogleCloudRecommenderV1beta1OperationGroupSchema
>

export const GoogleCloudRecommenderV1beta1RecommendationContentSchema = Type.Object(
  {
    operationGroups: Type.Optional(
      Type.Array(GoogleCloudRecommenderV1beta1OperationGroupSchema, {
        description:
          'Operations to one or more Google Cloud resources grouped in such a way that, all operations within one group are expected to be performed atomically and in an order.',
      }),
    ),
    overview: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'Condensed overview information about the recommendation.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1RecommendationContent',
    description: 'Contains what resources are changing and how they are changing.',
  },
)

export type GoogleCloudRecommenderV1beta1RecommendationContent = Static<
  typeof GoogleCloudRecommenderV1beta1RecommendationContentSchema
>

export const GoogleCloudRecommenderV1beta1RecommendationStateInfoSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('CLAIMED'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('DISMISSED'),
        ],
        { description: 'The state of the recommendation, Eg ACTIVE, SUCCEEDED, FAILED.' },
      ),
    ),
    stateMetadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'A map of metadata for the state, provided by user or automations systems.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1RecommendationStateInfo',
    description: 'Information for state. Contains state and metadata.',
  },
)

export type GoogleCloudRecommenderV1beta1RecommendationStateInfo = Static<
  typeof GoogleCloudRecommenderV1beta1RecommendationStateInfoSchema
>

export const GoogleCloudRecommenderV1beta1RecommendationSchema = Type.Object(
  {
    additionalImpact: Type.Optional(
      Type.Array(GoogleCloudRecommenderV1beta1ImpactSchema, {
        description:
          'Optional set of additional impact that this recommendation may have when trying to optimize for the primary category. These may be positive or negative.',
      }),
    ),
    associatedInsights: Type.Optional(
      Type.Array(GoogleCloudRecommenderV1beta1RecommendationInsightReferenceSchema, {
        description: 'Insights that led to this recommendation.',
      }),
    ),
    content: Type.Optional(GoogleCloudRecommenderV1beta1RecommendationContentSchema),
    description: Type.Optional(
      Type.String({
        description:
          'Free-form human readable summary in English. The maximum length is 500 characters.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Fingerprint of the Recommendation. Provides optimistic locking when updating states.',
      }),
    ),
    lastRefreshTime: Type.Optional(
      Type.String({
        description:
          'Last time this recommendation was refreshed by the system that created it in the first place.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of recommendation.' })),
    primaryImpact: Type.Optional(GoogleCloudRecommenderV1beta1ImpactSchema),
    priority: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRIORITY_UNSPECIFIED'),
          Type.Literal('P4'),
          Type.Literal('P3'),
          Type.Literal('P2'),
          Type.Literal('P1'),
        ],
        { description: "Recommendation's priority." },
      ),
    ),
    recommenderSubtype: Type.Optional(
      Type.String({
        description:
          'Contains an identifier for a subtype of recommendations produced for the same recommender. Subtype is a function of content and impact, meaning a new subtype might be added when significant changes to `content` or `primary_impact.category` are introduced. See the Recommenders section to see a list of subtypes for a given Recommender. Examples: For recommender = "google.iam.policy.Recommender", recommender_subtype can be one of "REMOVE_ROLE"/"REPLACE_ROLE"',
      }),
    ),
    stateInfo: Type.Optional(GoogleCloudRecommenderV1beta1RecommendationStateInfoSchema),
    xorGroupId: Type.Optional(
      Type.String({
        description:
          'Corresponds to a mutually exclusive group ID within a recommender. A non-empty ID indicates that the recommendation belongs to a mutually exclusive group. This means that only one recommendation within the group is suggested to be applied.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1Recommendation',
    description:
      'A recommendation along with a suggested action. E.g., a rightsizing recommendation for an underutilized VM, IAM role recommendations, etc',
  },
)

export type GoogleCloudRecommenderV1beta1Recommendation = Static<
  typeof GoogleCloudRecommenderV1beta1RecommendationSchema
>

export const GoogleCloudRecommenderV1beta1ListRecommendationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be used to request the next page of results. This field is empty if there are no additional results.',
      }),
    ),
    recommendations: Type.Optional(
      Type.Array(GoogleCloudRecommenderV1beta1RecommendationSchema, {
        description: 'The set of recommendations for the `parent` resource.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1ListRecommendationsResponse',
    description: 'Response to the `ListRecommendations` method.',
  },
)

export type GoogleCloudRecommenderV1beta1ListRecommendationsResponse = Static<
  typeof GoogleCloudRecommenderV1beta1ListRecommendationsResponseSchema
>

export const GoogleCloudRecommenderV1beta1MarkInsightAcceptedRequestSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({
        description: 'Required. Fingerprint of the Insight. Provides optimistic locking.',
      }),
    ),
    stateMetadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. State properties user wish to include with this state. Full replace of the current state_metadata.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1MarkInsightAcceptedRequest',
    description: 'Request for the `MarkInsightAccepted` method.',
  },
)

export type GoogleCloudRecommenderV1beta1MarkInsightAcceptedRequest = Static<
  typeof GoogleCloudRecommenderV1beta1MarkInsightAcceptedRequestSchema
>

export const GoogleCloudRecommenderV1beta1MarkRecommendationClaimedRequestSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({
        description: 'Required. Fingerprint of the Recommendation. Provides optimistic locking.',
      }),
    ),
    stateMetadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'State properties to include with this state. Overwrites any existing `state_metadata`. Keys must match the regex `/^a-z0-9{0,62}$/`. Values must match the regex `/^[a-zA-Z0-9_./-]{0,255}$/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1MarkRecommendationClaimedRequest',
    description: 'Request for the `MarkRecommendationClaimed` Method.',
  },
)

export type GoogleCloudRecommenderV1beta1MarkRecommendationClaimedRequest = Static<
  typeof GoogleCloudRecommenderV1beta1MarkRecommendationClaimedRequestSchema
>

export const GoogleCloudRecommenderV1beta1MarkRecommendationDismissedRequestSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({
        description: 'Fingerprint of the Recommendation. Provides optimistic locking.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1MarkRecommendationDismissedRequest',
    description: 'Request for the `MarkRecommendationDismissed` Method.',
  },
)

export type GoogleCloudRecommenderV1beta1MarkRecommendationDismissedRequest = Static<
  typeof GoogleCloudRecommenderV1beta1MarkRecommendationDismissedRequestSchema
>

export const GoogleCloudRecommenderV1beta1MarkRecommendationFailedRequestSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({
        description: 'Required. Fingerprint of the Recommendation. Provides optimistic locking.',
      }),
    ),
    stateMetadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'State properties to include with this state. Overwrites any existing `state_metadata`. Keys must match the regex `/^a-z0-9{0,62}$/`. Values must match the regex `/^[a-zA-Z0-9_./-]{0,255}$/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1MarkRecommendationFailedRequest',
    description: 'Request for the `MarkRecommendationFailed` Method.',
  },
)

export type GoogleCloudRecommenderV1beta1MarkRecommendationFailedRequest = Static<
  typeof GoogleCloudRecommenderV1beta1MarkRecommendationFailedRequestSchema
>

export const GoogleCloudRecommenderV1beta1MarkRecommendationSucceededRequestSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({
        description: 'Required. Fingerprint of the Recommendation. Provides optimistic locking.',
      }),
    ),
    stateMetadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'State properties to include with this state. Overwrites any existing `state_metadata`. Keys must match the regex `/^a-z0-9{0,62}$/`. Values must match the regex `/^[a-zA-Z0-9_./-]{0,255}$/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1MarkRecommendationSucceededRequest',
    description: 'Request for the `MarkRecommendationSucceeded` Method.',
  },
)

export type GoogleCloudRecommenderV1beta1MarkRecommendationSucceededRequest = Static<
  typeof GoogleCloudRecommenderV1beta1MarkRecommendationSucceededRequestSchema
>

export const GoogleCloudRecommenderV1beta1RecommenderGenerationConfigSchema = Type.Object(
  {
    params: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Parameters for this RecommenderGenerationConfig. These configs can be used by or are applied to all subtypes.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1RecommenderGenerationConfig',
    description:
      'A Configuration to customize the generation of recommendations. Eg, customizing the lookback period considered when generating a recommendation.',
  },
)

export type GoogleCloudRecommenderV1beta1RecommenderGenerationConfig = Static<
  typeof GoogleCloudRecommenderV1beta1RecommenderGenerationConfigSchema
>

export const GoogleCloudRecommenderV1beta1RecommenderConfigSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Allows clients to store small amounts of arbitrary data. Annotations must follow the Kubernetes syntax. The total size of all keys and values combined is limited to 256k. Key can have 2 segments: prefix (optional) and name (required), separated by a slash (/). Prefix must be a DNS subdomain. Name must be 63 characters or less, begin and end with alphanumerics, with dashes (-), underscores (_), dots (.), and alphanumerics between.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'A user-settable field to provide a human-readable name to be used in user interfaces.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Fingerprint of the RecommenderConfig. Provides optimistic locking when updating.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of recommender config. Eg, projects/[PROJECT_NUMBER]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]/config',
      }),
    ),
    recommenderGenerationConfig: Type.Optional(
      GoogleCloudRecommenderV1beta1RecommenderGenerationConfigSchema,
    ),
    revisionId: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. The revision ID of the config. A new revision is committed whenever the config is changed in any way. The format is an 8-character hexadecimal string.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Last time when the config was updated.' }),
    ),
  },
  {
    ref: 'GoogleCloudRecommenderV1beta1RecommenderConfig',
    description: 'Configuration for a Recommender.',
  },
)

export type GoogleCloudRecommenderV1beta1RecommenderConfig = Static<
  typeof GoogleCloudRecommenderV1beta1RecommenderConfigSchema
>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
