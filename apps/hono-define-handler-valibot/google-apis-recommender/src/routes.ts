import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleTypeMoneySchema = v.pipe(
  v.partial(
    v.object({
      currencyCode: v.pipe(
        v.string(),
        v.description('The three-letter currency code defined in ISO 4217.'),
      ),
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
        ),
      ),
      units: v.pipe(
        v.string(),
        v.description(
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
        ),
      ),
    }),
  ),
  v.description('Represents an amount of money with its currency type.'),
)

export type GoogleTypeMoney = v.InferOutput<typeof GoogleTypeMoneySchema>

export const GoogleCloudRecommenderV1beta1CostProjectionSchema = v.pipe(
  v.partial(
    v.object({
      cost: v.pipe(
        GoogleTypeMoneySchema,
        v.description(
          "An approximate projection on amount saved or amount incurred. Negative cost units indicate cost savings and positive cost units indicate increase. See google.type.Money documentation for positive/negative units. A user's permissions may affect whether the cost is computed using list prices or custom contract prices.",
        ),
      ),
      duration: v.pipe(v.string(), v.description('Duration for which this cost applies.')),
    }),
  ),
  v.description('Contains metadata about how much money a recommendation can save or incur.'),
)

export type GoogleCloudRecommenderV1beta1CostProjection = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1CostProjectionSchema
>

export const GoogleCloudRecommenderV1beta1ReliabilityProjectionSchema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('Per-recommender projection.'),
      ),
      risks: v.pipe(
        v.array(
          v.picklist(['RISK_TYPE_UNSPECIFIED', 'SERVICE_DISRUPTION', 'DATA_LOSS', 'ACCESS_DENY']),
        ),
        v.description('Reliability risks mitigated by this recommendation.'),
      ),
    }),
  ),
  v.description('Contains information on the impact of a reliability recommendation.'),
)

export type GoogleCloudRecommenderV1beta1ReliabilityProjection = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1ReliabilityProjectionSchema
>

export const GoogleCloudRecommenderV1beta1SecurityProjectionSchema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'This field can be used by the recommender to define details specific to security impact.',
        ),
      ),
    }),
  ),
  v.description('Contains various ways of describing the impact on Security.'),
)

export type GoogleCloudRecommenderV1beta1SecurityProjection = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1SecurityProjectionSchema
>

export const GoogleCloudRecommenderV1beta1SustainabilityProjectionSchema = v.pipe(
  v.partial(
    v.object({
      duration: v.pipe(v.string(), v.description('Duration for which this sustanability applies.')),
      kgCO2e: v.pipe(
        v.number(),
        v.description(
          'Carbon Footprint generated in kg of CO2 equivalent. Chose kg_c_o2e so that the name renders correctly in camelCase (kgCO2e).',
        ),
      ),
    }),
  ),
  v.description(
    'Contains metadata about how much sustainability a recommendation can save or incur.',
  ),
)

export type GoogleCloudRecommenderV1beta1SustainabilityProjection = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1SustainabilityProjectionSchema
>

export const GoogleCloudRecommenderV1beta1ImpactSchema = v.pipe(
  v.partial(
    v.object({
      category: v.pipe(
        v.picklist([
          'CATEGORY_UNSPECIFIED',
          'COST',
          'SECURITY',
          'PERFORMANCE',
          'MANAGEABILITY',
          'SUSTAINABILITY',
          'RELIABILITY',
        ]),
        v.description('Category that is being targeted.'),
      ),
      costProjection: v.pipe(
        GoogleCloudRecommenderV1beta1CostProjectionSchema,
        v.description('Use with CategoryType.COST'),
      ),
      reliabilityProjection: v.pipe(
        GoogleCloudRecommenderV1beta1ReliabilityProjectionSchema,
        v.description('Use with CategoryType.RELIABILITY'),
      ),
      securityProjection: v.pipe(
        GoogleCloudRecommenderV1beta1SecurityProjectionSchema,
        v.description('Use with CategoryType.SECURITY'),
      ),
      sustainabilityProjection: v.pipe(
        GoogleCloudRecommenderV1beta1SustainabilityProjectionSchema,
        v.description('Use with CategoryType.SUSTAINABILITY'),
      ),
    }),
  ),
  v.description('Contains the impact a recommendation can have for a given category.'),
)

export type GoogleCloudRecommenderV1beta1Impact = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1ImpactSchema
>

export const GoogleCloudRecommenderV1beta1InsightRecommendationReferenceSchema = v.pipe(
  v.partial(
    v.object({
      recommendation: v.pipe(
        v.string(),
        v.description(
          'Recommendation resource name, e.g. projects/[PROJECT_NUMBER]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]/recommendations/[RECOMMENDATION_ID]',
        ),
      ),
    }),
  ),
  v.description('Reference to an associated recommendation.'),
)

export type GoogleCloudRecommenderV1beta1InsightRecommendationReference = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1InsightRecommendationReferenceSchema
>

export const GoogleCloudRecommenderV1beta1InsightStateInfoSchema = v.pipe(
  v.partial(
    v.object({
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'ACCEPTED', 'DISMISSED']),
        v.description('Insight state.'),
      ),
      stateMetadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description('A map of metadata for the state, provided by user or automations systems.'),
      ),
    }),
  ),
  v.description('Information related to insight state.'),
)

export type GoogleCloudRecommenderV1beta1InsightStateInfo = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1InsightStateInfoSchema
>

export const GoogleCloudRecommenderV1beta1InsightSchema = v.pipe(
  v.partial(
    v.object({
      associatedRecommendations: v.pipe(
        v.array(GoogleCloudRecommenderV1beta1InsightRecommendationReferenceSchema),
        v.description('Recommendations derived from this insight.'),
      ),
      category: v.pipe(
        v.picklist([
          'CATEGORY_UNSPECIFIED',
          'COST',
          'SECURITY',
          'PERFORMANCE',
          'MANAGEABILITY',
          'SUSTAINABILITY',
          'RELIABILITY',
        ]),
        v.description('Category being targeted by the insight.'),
      ),
      content: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'A struct of custom fields to explain the insight. Example: "grantedPermissionsCount": "1000"',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Free-form human readable summary in English. The maximum length is 500 characters.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'Fingerprint of the Insight. Provides optimistic locking when updating states.',
        ),
      ),
      insightSubtype: v.pipe(
        v.string(),
        v.description(
          'Insight subtype. Insight content schema will be stable for a given subtype.',
        ),
      ),
      lastRefreshTime: v.pipe(
        v.string(),
        v.description('Timestamp of the latest data used to generate the insight.'),
      ),
      name: v.pipe(v.string(), v.description('Name of the insight.')),
      observationPeriod: v.pipe(
        v.string(),
        v.description(
          'Observation period that led to the insight. The source data used to generate the insight ends at last_refresh_time and begins at (last_refresh_time - observation_period).',
        ),
      ),
      severity: v.pipe(
        v.picklist(['SEVERITY_UNSPECIFIED', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
        v.description("Insight's severity."),
      ),
      stateInfo: v.pipe(
        GoogleCloudRecommenderV1beta1InsightStateInfoSchema,
        v.description('Information state and metadata.'),
      ),
      targetResources: v.pipe(
        v.array(v.string()),
        v.description('Fully qualified resource names that this insight is targeting.'),
      ),
    }),
  ),
  v.description(
    'An insight along with the information used to derive the insight. The insight may have associated recommendations as well.',
  ),
)

export type GoogleCloudRecommenderV1beta1Insight = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1InsightSchema
>

export const GoogleCloudRecommenderV1beta1InsightTypeGenerationConfigSchema = v.pipe(
  v.partial(
    v.object({
      params: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'Parameters for this InsightTypeGenerationConfig. These configs can be used by or are applied to all subtypes.',
        ),
      ),
    }),
  ),
  v.description(
    'A configuration to customize the generation of insights. Eg, customizing the lookback period considered when generating a insight.',
  ),
)

export type GoogleCloudRecommenderV1beta1InsightTypeGenerationConfig = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1InsightTypeGenerationConfigSchema
>

export const GoogleCloudRecommenderV1beta1InsightTypeConfigSchema = v.pipe(
  v.partial(
    v.object({
      annotations: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Allows clients to store small amounts of arbitrary data. Annotations must follow the Kubernetes syntax. The total size of all keys and values combined is limited to 256k. Key can have 2 segments: prefix (optional) and name (required), separated by a slash (/). Prefix must be a DNS subdomain. Name must be 63 characters or less, begin and end with alphanumerics, with dashes (-), underscores (_), dots (.), and alphanumerics between.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'A user-settable field to provide a human-readable name to be used in user interfaces.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'Fingerprint of the InsightTypeConfig. Provides optimistic locking when updating.',
        ),
      ),
      insightTypeGenerationConfig: v.pipe(
        GoogleCloudRecommenderV1beta1InsightTypeGenerationConfigSchema,
        v.description(
          'InsightTypeGenerationConfig which configures the generation of insights for this insight type.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of insight type config. Eg, projects/[PROJECT_NUMBER]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]/config',
        ),
      ),
      revisionId: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. The revision ID of the config. A new revision is committed whenever the config is changed in any way. The format is an 8-character hexadecimal string.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(v.string(), v.description('Last time when the config was updated.')),
    }),
  ),
  v.description('Configuration for an InsightType.'),
)

export type GoogleCloudRecommenderV1beta1InsightTypeConfig = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1InsightTypeConfigSchema
>

export const GoogleCloudRecommenderV1beta1ListInsightsResponseSchema = v.pipe(
  v.partial(
    v.object({
      insights: v.pipe(
        v.array(GoogleCloudRecommenderV1beta1InsightSchema),
        v.description('The set of insights for the `parent` resource.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be used to request the next page of results. This field is empty if there are no additional results.',
        ),
      ),
    }),
  ),
  v.description('Response to the `ListInsights` method.'),
)

export type GoogleCloudRecommenderV1beta1ListInsightsResponse = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1ListInsightsResponseSchema
>

export const GoogleCloudRecommenderV1beta1RecommendationInsightReferenceSchema = v.pipe(
  v.partial(
    v.object({
      insight: v.pipe(
        v.string(),
        v.description(
          'Insight resource name, e.g. projects/[PROJECT_NUMBER]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]/insights/[INSIGHT_ID]',
        ),
      ),
    }),
  ),
  v.description('Reference to an associated insight.'),
)

export type GoogleCloudRecommenderV1beta1RecommendationInsightReference = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1RecommendationInsightReferenceSchema
>

export const GoogleCloudRecommenderV1beta1ValueMatcherSchema = v.pipe(
  v.partial(
    v.object({
      matchesPattern: v.pipe(
        v.string(),
        v.description(
          'To be used for full regex matching. The regular expression is using the Google RE2 syntax (https://github.com/google/re2/wiki/Syntax), so to be used with RE2::FullMatch',
        ),
      ),
    }),
  ),
  v.description('Contains various matching options for values for a GCP resource field.'),
)

export type GoogleCloudRecommenderV1beta1ValueMatcher = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1ValueMatcherSchema
>

export const GoogleCloudRecommenderV1beta1OperationSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        v.string(),
        v.description(
          "Type of this operation. Contains one of 'add', 'remove', 'replace', 'move', 'copy', 'test' and 'custom' operations. This field is case-insensitive and always populated.",
        ),
      ),
      path: v.pipe(
        v.string(),
        v.description(
          'Path to the target field being operated on. If the operation is at the resource level, then path should be "/". This field is always populated.',
        ),
      ),
      pathFilters: v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          'Set of filters to apply if `path` refers to array elements or nested array elements in order to narrow down to a single unique element that is being tested/modified. This is intended to be an exact match per filter. To perform advanced matching, use path_value_matchers. * Example: ``` { "/versions/*/name" : "it-123" "/versions/*/targetSize/percent": 20 } ``` * Example: ``` { "/bindings/*/role": "roles/owner" "/bindings/*/condition" : null } ``` * Example: ``` { "/bindings/*/role": "roles/owner" "/bindings/*/members/*" : ["x@example.com", "y@example.com"] } ``` When both path_filters and path_value_matchers are set, an implicit AND must be performed.',
        ),
      ),
      pathValueMatchers: v.pipe(
        v.record(v.string(), GoogleCloudRecommenderV1beta1ValueMatcherSchema),
        v.description(
          'Similar to path_filters, this contains set of filters to apply if `path` field refers to array elements. This is meant to support value matching beyond exact match. To perform exact match, use path_filters. When both path_filters and path_value_matchers are set, an implicit AND must be performed.',
        ),
      ),
      resource: v.pipe(
        v.string(),
        v.description(
          'Contains the fully qualified resource name. This field is always populated. ex: //cloudresourcemanager.googleapis.com/projects/foo.',
        ),
      ),
      resourceType: v.pipe(
        v.string(),
        v.description(
          'Type of GCP resource being modified/tested. This field is always populated. Example: cloudresourcemanager.googleapis.com/Project, compute.googleapis.com/Instance',
        ),
      ),
      sourcePath: v.pipe(
        v.string(),
        v.description(
          "Can be set with action 'copy' or 'move' to indicate the source field within resource or source_resource, ignored if provided for other operation types.",
        ),
      ),
      sourceResource: v.pipe(
        v.string(),
        v.description(
          'Can be set with action \'copy\' to copy resource configuration across different resources of the same type. Example: A resource clone can be done via action = \'copy\', path = "/", from = "/", source_resource = and resource_name = . This field is empty for all other values of `action`.',
        ),
      ),
      value: v.pipe(
        v.any(),
        v.description(
          "Value for the `path` field. Will be set for actions:'add'/'replace'. Maybe set for action: 'test'. Either this or `value_matcher` will be set for 'test' operation. An exact match must be performed.",
        ),
      ),
      valueMatcher: v.pipe(
        GoogleCloudRecommenderV1beta1ValueMatcherSchema,
        v.description(
          "Can be set for action 'test' for advanced matching for the value of 'path' field. Either this or `value` will be set for 'test' operation.",
        ),
      ),
    }),
  ),
  v.description(
    'Contains an operation for a resource loosely based on the JSON-PATCH format with support for: * Custom filters for describing partial array patch. * Extended path values for describing nested arrays. * Custom fields for describing the resource for which the operation is being described. * Allows extension to custom operations not natively supported by RFC6902. See https://tools.ietf.org/html/rfc6902 for details on the original RFC.',
  ),
)

export type GoogleCloudRecommenderV1beta1Operation = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1OperationSchema
>

export const GoogleCloudRecommenderV1beta1OperationGroupSchema = v.pipe(
  v.partial(
    v.object({
      operations: v.pipe(
        v.array(GoogleCloudRecommenderV1beta1OperationSchema),
        v.description(
          'List of operations across one or more resources that belong to this group. Loosely based on RFC6902 and should be performed in the order they appear.',
        ),
      ),
    }),
  ),
  v.description('Group of operations that need to be performed atomically.'),
)

export type GoogleCloudRecommenderV1beta1OperationGroup = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1OperationGroupSchema
>

export const GoogleCloudRecommenderV1beta1RecommendationContentSchema = v.pipe(
  v.partial(
    v.object({
      operationGroups: v.pipe(
        v.array(GoogleCloudRecommenderV1beta1OperationGroupSchema),
        v.description(
          'Operations to one or more Google Cloud resources grouped in such a way that, all operations within one group are expected to be performed atomically and in an order.',
        ),
      ),
      overview: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('Condensed overview information about the recommendation.'),
      ),
    }),
  ),
  v.description('Contains what resources are changing and how they are changing.'),
)

export type GoogleCloudRecommenderV1beta1RecommendationContent = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1RecommendationContentSchema
>

export const GoogleCloudRecommenderV1beta1RecommendationStateInfoSchema = v.pipe(
  v.partial(
    v.object({
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'CLAIMED', 'SUCCEEDED', 'FAILED', 'DISMISSED']),
        v.description('The state of the recommendation, Eg ACTIVE, SUCCEEDED, FAILED.'),
      ),
      stateMetadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description('A map of metadata for the state, provided by user or automations systems.'),
      ),
    }),
  ),
  v.description('Information for state. Contains state and metadata.'),
)

export type GoogleCloudRecommenderV1beta1RecommendationStateInfo = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1RecommendationStateInfoSchema
>

export const GoogleCloudRecommenderV1beta1RecommendationSchema = v.pipe(
  v.partial(
    v.object({
      additionalImpact: v.pipe(
        v.array(GoogleCloudRecommenderV1beta1ImpactSchema),
        v.description(
          'Optional set of additional impact that this recommendation may have when trying to optimize for the primary category. These may be positive or negative.',
        ),
      ),
      associatedInsights: v.pipe(
        v.array(GoogleCloudRecommenderV1beta1RecommendationInsightReferenceSchema),
        v.description('Insights that led to this recommendation.'),
      ),
      content: v.pipe(
        GoogleCloudRecommenderV1beta1RecommendationContentSchema,
        v.description('Content of the recommendation describing recommended changes to resources.'),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Free-form human readable summary in English. The maximum length is 500 characters.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'Fingerprint of the Recommendation. Provides optimistic locking when updating states.',
        ),
      ),
      lastRefreshTime: v.pipe(
        v.string(),
        v.description(
          'Last time this recommendation was refreshed by the system that created it in the first place.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of recommendation.')),
      primaryImpact: v.pipe(
        GoogleCloudRecommenderV1beta1ImpactSchema,
        v.description(
          'The primary impact that this recommendation can have while trying to optimize for one category.',
        ),
      ),
      priority: v.pipe(
        v.picklist(['PRIORITY_UNSPECIFIED', 'P4', 'P3', 'P2', 'P1']),
        v.description("Recommendation's priority."),
      ),
      recommenderSubtype: v.pipe(
        v.string(),
        v.description(
          'Contains an identifier for a subtype of recommendations produced for the same recommender. Subtype is a function of content and impact, meaning a new subtype might be added when significant changes to `content` or `primary_impact.category` are introduced. See the Recommenders section to see a list of subtypes for a given Recommender. Examples: For recommender = "google.iam.policy.Recommender", recommender_subtype can be one of "REMOVE_ROLE"/"REPLACE_ROLE"',
        ),
      ),
      stateInfo: v.pipe(
        GoogleCloudRecommenderV1beta1RecommendationStateInfoSchema,
        v.description('Information for state. Contains state and metadata.'),
      ),
      xorGroupId: v.pipe(
        v.string(),
        v.description(
          'Corresponds to a mutually exclusive group ID within a recommender. A non-empty ID indicates that the recommendation belongs to a mutually exclusive group. This means that only one recommendation within the group is suggested to be applied.',
        ),
      ),
    }),
  ),
  v.description(
    'A recommendation along with a suggested action. E.g., a rightsizing recommendation for an underutilized VM, IAM role recommendations, etc',
  ),
)

export type GoogleCloudRecommenderV1beta1Recommendation = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1RecommendationSchema
>

export const GoogleCloudRecommenderV1beta1ListRecommendationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be used to request the next page of results. This field is empty if there are no additional results.',
        ),
      ),
      recommendations: v.pipe(
        v.array(GoogleCloudRecommenderV1beta1RecommendationSchema),
        v.description('The set of recommendations for the `parent` resource.'),
      ),
    }),
  ),
  v.description('Response to the `ListRecommendations` method.'),
)

export type GoogleCloudRecommenderV1beta1ListRecommendationsResponse = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1ListRecommendationsResponseSchema
>

export const GoogleCloudRecommenderV1beta1MarkInsightAcceptedRequestSchema = v.pipe(
  v.partial(
    v.object({
      etag: v.pipe(
        v.string(),
        v.description('Required. Fingerprint of the Insight. Provides optimistic locking.'),
      ),
      stateMetadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. State properties user wish to include with this state. Full replace of the current state_metadata.',
        ),
      ),
    }),
  ),
  v.description('Request for the `MarkInsightAccepted` method.'),
)

export type GoogleCloudRecommenderV1beta1MarkInsightAcceptedRequest = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1MarkInsightAcceptedRequestSchema
>

export const GoogleCloudRecommenderV1beta1MarkRecommendationClaimedRequestSchema = v.pipe(
  v.partial(
    v.object({
      etag: v.pipe(
        v.string(),
        v.description('Required. Fingerprint of the Recommendation. Provides optimistic locking.'),
      ),
      stateMetadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'State properties to include with this state. Overwrites any existing `state_metadata`. Keys must match the regex `/^a-z0-9{0,62}$/`. Values must match the regex `/^[a-zA-Z0-9_./-]{0,255}$/`.',
        ),
      ),
    }),
  ),
  v.description('Request for the `MarkRecommendationClaimed` Method.'),
)

export type GoogleCloudRecommenderV1beta1MarkRecommendationClaimedRequest = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1MarkRecommendationClaimedRequestSchema
>

export const GoogleCloudRecommenderV1beta1MarkRecommendationDismissedRequestSchema = v.pipe(
  v.partial(
    v.object({
      etag: v.pipe(
        v.string(),
        v.description('Fingerprint of the Recommendation. Provides optimistic locking.'),
      ),
    }),
  ),
  v.description('Request for the `MarkRecommendationDismissed` Method.'),
)

export type GoogleCloudRecommenderV1beta1MarkRecommendationDismissedRequest = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1MarkRecommendationDismissedRequestSchema
>

export const GoogleCloudRecommenderV1beta1MarkRecommendationFailedRequestSchema = v.pipe(
  v.partial(
    v.object({
      etag: v.pipe(
        v.string(),
        v.description('Required. Fingerprint of the Recommendation. Provides optimistic locking.'),
      ),
      stateMetadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'State properties to include with this state. Overwrites any existing `state_metadata`. Keys must match the regex `/^a-z0-9{0,62}$/`. Values must match the regex `/^[a-zA-Z0-9_./-]{0,255}$/`.',
        ),
      ),
    }),
  ),
  v.description('Request for the `MarkRecommendationFailed` Method.'),
)

export type GoogleCloudRecommenderV1beta1MarkRecommendationFailedRequest = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1MarkRecommendationFailedRequestSchema
>

export const GoogleCloudRecommenderV1beta1MarkRecommendationSucceededRequestSchema = v.pipe(
  v.partial(
    v.object({
      etag: v.pipe(
        v.string(),
        v.description('Required. Fingerprint of the Recommendation. Provides optimistic locking.'),
      ),
      stateMetadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'State properties to include with this state. Overwrites any existing `state_metadata`. Keys must match the regex `/^a-z0-9{0,62}$/`. Values must match the regex `/^[a-zA-Z0-9_./-]{0,255}$/`.',
        ),
      ),
    }),
  ),
  v.description('Request for the `MarkRecommendationSucceeded` Method.'),
)

export type GoogleCloudRecommenderV1beta1MarkRecommendationSucceededRequest = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1MarkRecommendationSucceededRequestSchema
>

export const GoogleCloudRecommenderV1beta1RecommenderGenerationConfigSchema = v.pipe(
  v.partial(
    v.object({
      params: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'Parameters for this RecommenderGenerationConfig. These configs can be used by or are applied to all subtypes.',
        ),
      ),
    }),
  ),
  v.description(
    'A Configuration to customize the generation of recommendations. Eg, customizing the lookback period considered when generating a recommendation.',
  ),
)

export type GoogleCloudRecommenderV1beta1RecommenderGenerationConfig = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1RecommenderGenerationConfigSchema
>

export const GoogleCloudRecommenderV1beta1RecommenderConfigSchema = v.pipe(
  v.partial(
    v.object({
      annotations: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Allows clients to store small amounts of arbitrary data. Annotations must follow the Kubernetes syntax. The total size of all keys and values combined is limited to 256k. Key can have 2 segments: prefix (optional) and name (required), separated by a slash (/). Prefix must be a DNS subdomain. Name must be 63 characters or less, begin and end with alphanumerics, with dashes (-), underscores (_), dots (.), and alphanumerics between.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'A user-settable field to provide a human-readable name to be used in user interfaces.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'Fingerprint of the RecommenderConfig. Provides optimistic locking when updating.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of recommender config. Eg, projects/[PROJECT_NUMBER]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]/config',
        ),
      ),
      recommenderGenerationConfig: v.pipe(
        GoogleCloudRecommenderV1beta1RecommenderGenerationConfigSchema,
        v.description(
          'RecommenderGenerationConfig which configures the Generation of recommendations for this recommender.',
        ),
      ),
      revisionId: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. The revision ID of the config. A new revision is committed whenever the config is changed in any way. The format is an 8-character hexadecimal string.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(v.string(), v.description('Last time when the config was updated.')),
    }),
  ),
  v.description('Configuration for a Recommender.'),
)

export type GoogleCloudRecommenderV1beta1RecommenderConfig = v.InferOutput<
  typeof GoogleCloudRecommenderV1beta1RecommenderConfigSchema
>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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

export const getV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleCloudRecommenderV1beta1RecommendationSchema,
})

export const patchV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: GoogleCloudRecommenderV1beta1RecommenderConfigSchema,
  response: GoogleCloudRecommenderV1beta1RecommenderConfigSchema,
})

export const postV1beta1NameMarkAcceptedHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRecommenderV1beta1MarkInsightAcceptedRequestSchema,
  response: GoogleCloudRecommenderV1beta1InsightSchema,
})

export const postV1beta1NameMarkClaimedHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRecommenderV1beta1MarkRecommendationClaimedRequestSchema,
  response: GoogleCloudRecommenderV1beta1RecommendationSchema,
})

export const postV1beta1NameMarkDismissedHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRecommenderV1beta1MarkRecommendationDismissedRequestSchema,
  response: GoogleCloudRecommenderV1beta1RecommendationSchema,
})

export const postV1beta1NameMarkFailedHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRecommenderV1beta1MarkRecommendationFailedRequestSchema,
  response: GoogleCloudRecommenderV1beta1RecommendationSchema,
})

export const postV1beta1NameMarkSucceededHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRecommenderV1beta1MarkRecommendationSucceededRequestSchema,
  response: GoogleCloudRecommenderV1beta1RecommendationSchema,
})

export const getV1beta1ParentInsightsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudRecommenderV1beta1ListInsightsResponseSchema,
})

export const getV1beta1ParentRecommendationsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudRecommenderV1beta1ListRecommendationsResponseSchema,
})
