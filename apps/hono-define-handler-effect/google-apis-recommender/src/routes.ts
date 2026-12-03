import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleTypeMoneySchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The three-letter currency code defined in ISO 4217.' }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
    }),
  ),
  units: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
    }),
  ),
}).annotate({ description: 'Represents an amount of money with its currency type.' })

export type GoogleTypeMoney = Schema.Schema.Type<typeof GoogleTypeMoneySchema>

export const GoogleCloudRecommenderV1beta1CostProjectionSchema = Schema.Struct({
  cost: Schema.optionalKey(
    GoogleTypeMoneySchema.annotate({
      description:
        "An approximate projection on amount saved or amount incurred. Negative cost units indicate cost savings and positive cost units indicate increase. See google.type.Money documentation for positive/negative units. A user's permissions may affect whether the cost is computed using list prices or custom contract prices.",
    }),
  ),
  duration: Schema.optionalKey(
    Schema.String.annotate({ description: 'Duration for which this cost applies.' }),
  ),
}).annotate({
  description: 'Contains metadata about how much money a recommendation can save or incur.',
})

export type GoogleCloudRecommenderV1beta1CostProjection = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1CostProjectionSchema
>

export const GoogleCloudRecommenderV1beta1ReliabilityProjectionSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'Per-recommender projection.' }),
  ),
  risks: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['RISK_TYPE_UNSPECIFIED', 'SERVICE_DISRUPTION', 'DATA_LOSS', 'ACCESS_DENY']),
    ).annotate({ description: 'Reliability risks mitigated by this recommendation.' }),
  ),
}).annotate({ description: 'Contains information on the impact of a reliability recommendation.' })

export type GoogleCloudRecommenderV1beta1ReliabilityProjection = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1ReliabilityProjectionSchema
>

export const GoogleCloudRecommenderV1beta1SecurityProjectionSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'This field can be used by the recommender to define details specific to security impact.',
    }),
  ),
}).annotate({ description: 'Contains various ways of describing the impact on Security.' })

export type GoogleCloudRecommenderV1beta1SecurityProjection = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1SecurityProjectionSchema
>

export const GoogleCloudRecommenderV1beta1SustainabilityProjectionSchema = Schema.Struct({
  duration: Schema.optionalKey(
    Schema.String.annotate({ description: 'Duration for which this sustanability applies.' }),
  ),
  kgCO2e: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Carbon Footprint generated in kg of CO2 equivalent. Chose kg_c_o2e so that the name renders correctly in camelCase (kgCO2e).',
    }),
  ),
}).annotate({
  description:
    'Contains metadata about how much sustainability a recommendation can save or incur.',
})

export type GoogleCloudRecommenderV1beta1SustainabilityProjection = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1SustainabilityProjectionSchema
>

export const GoogleCloudRecommenderV1beta1ImpactSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.Literals([
      'CATEGORY_UNSPECIFIED',
      'COST',
      'SECURITY',
      'PERFORMANCE',
      'MANAGEABILITY',
      'SUSTAINABILITY',
      'RELIABILITY',
    ]).annotate({ description: 'Category that is being targeted.' }),
  ),
  costProjection: Schema.optionalKey(
    GoogleCloudRecommenderV1beta1CostProjectionSchema.annotate({
      description: 'Use with CategoryType.COST',
    }),
  ),
  reliabilityProjection: Schema.optionalKey(
    GoogleCloudRecommenderV1beta1ReliabilityProjectionSchema.annotate({
      description: 'Use with CategoryType.RELIABILITY',
    }),
  ),
  securityProjection: Schema.optionalKey(
    GoogleCloudRecommenderV1beta1SecurityProjectionSchema.annotate({
      description: 'Use with CategoryType.SECURITY',
    }),
  ),
  sustainabilityProjection: Schema.optionalKey(
    GoogleCloudRecommenderV1beta1SustainabilityProjectionSchema.annotate({
      description: 'Use with CategoryType.SUSTAINABILITY',
    }),
  ),
}).annotate({ description: 'Contains the impact a recommendation can have for a given category.' })

export type GoogleCloudRecommenderV1beta1Impact = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1ImpactSchema
>

export const GoogleCloudRecommenderV1beta1InsightRecommendationReferenceSchema = Schema.Struct({
  recommendation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Recommendation resource name, e.g. projects/[PROJECT_NUMBER]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]/recommendations/[RECOMMENDATION_ID]',
    }),
  ),
}).annotate({ description: 'Reference to an associated recommendation.' })

export type GoogleCloudRecommenderV1beta1InsightRecommendationReference = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1InsightRecommendationReferenceSchema
>

export const GoogleCloudRecommenderV1beta1InsightStateInfoSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'ACTIVE', 'ACCEPTED', 'DISMISSED']).annotate({
      description: 'Insight state.',
    }),
  ),
  stateMetadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'A map of metadata for the state, provided by user or automations systems.',
    }),
  ),
}).annotate({ description: 'Information related to insight state.' })

export type GoogleCloudRecommenderV1beta1InsightStateInfo = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1InsightStateInfoSchema
>

export const GoogleCloudRecommenderV1beta1InsightSchema = Schema.Struct({
  associatedRecommendations: Schema.optionalKey(
    Schema.Array(GoogleCloudRecommenderV1beta1InsightRecommendationReferenceSchema).annotate({
      description: 'Recommendations derived from this insight.',
    }),
  ),
  category: Schema.optionalKey(
    Schema.Literals([
      'CATEGORY_UNSPECIFIED',
      'COST',
      'SECURITY',
      'PERFORMANCE',
      'MANAGEABILITY',
      'SUSTAINABILITY',
      'RELIABILITY',
    ]).annotate({ description: 'Category being targeted by the insight.' }),
  ),
  content: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'A struct of custom fields to explain the insight. Example: "grantedPermissionsCount": "1000"',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Free-form human readable summary in English. The maximum length is 500 characters.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fingerprint of the Insight. Provides optimistic locking when updating states.',
    }),
  ),
  insightSubtype: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Insight subtype. Insight content schema will be stable for a given subtype.',
    }),
  ),
  lastRefreshTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp of the latest data used to generate the insight.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the insight.' })),
  observationPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Observation period that led to the insight. The source data used to generate the insight ends at last_refresh_time and begins at (last_refresh_time - observation_period).',
    }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals(['SEVERITY_UNSPECIFIED', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL']).annotate({
      description: "Insight's severity.",
    }),
  ),
  stateInfo: Schema.optionalKey(
    GoogleCloudRecommenderV1beta1InsightStateInfoSchema.annotate({
      description: 'Information state and metadata.',
    }),
  ),
  targetResources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Fully qualified resource names that this insight is targeting.',
    }),
  ),
}).annotate({
  description:
    'An insight along with the information used to derive the insight. The insight may have associated recommendations as well.',
})

export type GoogleCloudRecommenderV1beta1Insight = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1InsightSchema
>

export const GoogleCloudRecommenderV1beta1InsightTypeGenerationConfigSchema = Schema.Struct({
  params: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Parameters for this InsightTypeGenerationConfig. These configs can be used by or are applied to all subtypes.',
    }),
  ),
}).annotate({
  description:
    'A configuration to customize the generation of insights. Eg, customizing the lookback period considered when generating a insight.',
})

export type GoogleCloudRecommenderV1beta1InsightTypeGenerationConfig = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1InsightTypeGenerationConfigSchema
>

export const GoogleCloudRecommenderV1beta1InsightTypeConfigSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Allows clients to store small amounts of arbitrary data. Annotations must follow the Kubernetes syntax. The total size of all keys and values combined is limited to 256k. Key can have 2 segments: prefix (optional) and name (required), separated by a slash (/). Prefix must be a DNS subdomain. Name must be 63 characters or less, begin and end with alphanumerics, with dashes (-), underscores (_), dots (.), and alphanumerics between.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A user-settable field to provide a human-readable name to be used in user interfaces.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Fingerprint of the InsightTypeConfig. Provides optimistic locking when updating.',
    }),
  ),
  insightTypeGenerationConfig: Schema.optionalKey(
    GoogleCloudRecommenderV1beta1InsightTypeGenerationConfigSchema.annotate({
      description:
        'InsightTypeGenerationConfig which configures the generation of insights for this insight type.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of insight type config. Eg, projects/[PROJECT_NUMBER]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]/config',
    }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Immutable. The revision ID of the config. A new revision is committed whenever the config is changed in any way. The format is an 8-character hexadecimal string.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last time when the config was updated.' }),
  ),
}).annotate({ description: 'Configuration for an InsightType.' })

export type GoogleCloudRecommenderV1beta1InsightTypeConfig = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1InsightTypeConfigSchema
>

export const GoogleCloudRecommenderV1beta1ListInsightsResponseSchema = Schema.Struct({
  insights: Schema.optionalKey(
    Schema.Array(GoogleCloudRecommenderV1beta1InsightSchema).annotate({
      description: 'The set of insights for the `parent` resource.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token that can be used to request the next page of results. This field is empty if there are no additional results.',
    }),
  ),
}).annotate({ description: 'Response to the `ListInsights` method.' })

export type GoogleCloudRecommenderV1beta1ListInsightsResponse = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1ListInsightsResponseSchema
>

export const GoogleCloudRecommenderV1beta1RecommendationInsightReferenceSchema = Schema.Struct({
  insight: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Insight resource name, e.g. projects/[PROJECT_NUMBER]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]/insights/[INSIGHT_ID]',
    }),
  ),
}).annotate({ description: 'Reference to an associated insight.' })

export type GoogleCloudRecommenderV1beta1RecommendationInsightReference = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1RecommendationInsightReferenceSchema
>

export const GoogleCloudRecommenderV1beta1ValueMatcherSchema = Schema.Struct({
  matchesPattern: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'To be used for full regex matching. The regular expression is using the Google RE2 syntax (https://github.com/google/re2/wiki/Syntax), so to be used with RE2::FullMatch',
    }),
  ),
}).annotate({
  description: 'Contains various matching options for values for a GCP resource field.',
})

export type GoogleCloudRecommenderV1beta1ValueMatcher = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1ValueMatcherSchema
>

export const GoogleCloudRecommenderV1beta1OperationSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Type of this operation. Contains one of 'add', 'remove', 'replace', 'move', 'copy', 'test' and 'custom' operations. This field is case-insensitive and always populated.",
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path to the target field being operated on. If the operation is at the resource level, then path should be "/". This field is always populated.',
    }),
  ),
  pathFilters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        'Set of filters to apply if `path` refers to array elements or nested array elements in order to narrow down to a single unique element that is being tested/modified. This is intended to be an exact match per filter. To perform advanced matching, use path_value_matchers. * Example: ``` { "/versions/*/name" : "it-123" "/versions/*/targetSize/percent": 20 } ``` * Example: ``` { "/bindings/*/role": "roles/owner" "/bindings/*/condition" : null } ``` * Example: ``` { "/bindings/*/role": "roles/owner" "/bindings/*/members/*" : ["x@example.com", "y@example.com"] } ``` When both path_filters and path_value_matchers are set, an implicit AND must be performed.',
    }),
  ),
  pathValueMatchers: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleCloudRecommenderV1beta1ValueMatcherSchema).annotate({
      description:
        'Similar to path_filters, this contains set of filters to apply if `path` field refers to array elements. This is meant to support value matching beyond exact match. To perform exact match, use path_filters. When both path_filters and path_value_matchers are set, an implicit AND must be performed.',
    }),
  ),
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains the fully qualified resource name. This field is always populated. ex: //cloudresourcemanager.googleapis.com/projects/foo.',
    }),
  ),
  resourceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of GCP resource being modified/tested. This field is always populated. Example: cloudresourcemanager.googleapis.com/Project, compute.googleapis.com/Instance',
    }),
  ),
  sourcePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Can be set with action 'copy' or 'move' to indicate the source field within resource or source_resource, ignored if provided for other operation types.",
    }),
  ),
  sourceResource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Can be set with action \'copy\' to copy resource configuration across different resources of the same type. Example: A resource clone can be done via action = \'copy\', path = "/", from = "/", source_resource = and resource_name = . This field is empty for all other values of `action`.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "Value for the `path` field. Will be set for actions:'add'/'replace'. Maybe set for action: 'test'. Either this or `value_matcher` will be set for 'test' operation. An exact match must be performed.",
    }),
  ),
  valueMatcher: Schema.optionalKey(
    GoogleCloudRecommenderV1beta1ValueMatcherSchema.annotate({
      description:
        "Can be set for action 'test' for advanced matching for the value of 'path' field. Either this or `value` will be set for 'test' operation.",
    }),
  ),
}).annotate({
  description:
    'Contains an operation for a resource loosely based on the JSON-PATCH format with support for: * Custom filters for describing partial array patch. * Extended path values for describing nested arrays. * Custom fields for describing the resource for which the operation is being described. * Allows extension to custom operations not natively supported by RFC6902. See https://tools.ietf.org/html/rfc6902 for details on the original RFC.',
})

export type GoogleCloudRecommenderV1beta1Operation = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1OperationSchema
>

export const GoogleCloudRecommenderV1beta1OperationGroupSchema = Schema.Struct({
  operations: Schema.optionalKey(
    Schema.Array(GoogleCloudRecommenderV1beta1OperationSchema).annotate({
      description:
        'List of operations across one or more resources that belong to this group. Loosely based on RFC6902 and should be performed in the order they appear.',
    }),
  ),
}).annotate({ description: 'Group of operations that need to be performed atomically.' })

export type GoogleCloudRecommenderV1beta1OperationGroup = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1OperationGroupSchema
>

export const GoogleCloudRecommenderV1beta1RecommendationContentSchema = Schema.Struct({
  operationGroups: Schema.optionalKey(
    Schema.Array(GoogleCloudRecommenderV1beta1OperationGroupSchema).annotate({
      description:
        'Operations to one or more Google Cloud resources grouped in such a way that, all operations within one group are expected to be performed atomically and in an order.',
    }),
  ),
  overview: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'Condensed overview information about the recommendation.' }),
  ),
}).annotate({ description: 'Contains what resources are changing and how they are changing.' })

export type GoogleCloudRecommenderV1beta1RecommendationContent = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1RecommendationContentSchema
>

export const GoogleCloudRecommenderV1beta1RecommendationStateInfoSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'CLAIMED',
      'SUCCEEDED',
      'FAILED',
      'DISMISSED',
    ]).annotate({ description: 'The state of the recommendation, Eg ACTIVE, SUCCEEDED, FAILED.' }),
  ),
  stateMetadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'A map of metadata for the state, provided by user or automations systems.',
    }),
  ),
}).annotate({ description: 'Information for state. Contains state and metadata.' })

export type GoogleCloudRecommenderV1beta1RecommendationStateInfo = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1RecommendationStateInfoSchema
>

export const GoogleCloudRecommenderV1beta1RecommendationSchema = Schema.Struct({
  additionalImpact: Schema.optionalKey(
    Schema.Array(GoogleCloudRecommenderV1beta1ImpactSchema).annotate({
      description:
        'Optional set of additional impact that this recommendation may have when trying to optimize for the primary category. These may be positive or negative.',
    }),
  ),
  associatedInsights: Schema.optionalKey(
    Schema.Array(GoogleCloudRecommenderV1beta1RecommendationInsightReferenceSchema).annotate({
      description: 'Insights that led to this recommendation.',
    }),
  ),
  content: Schema.optionalKey(
    GoogleCloudRecommenderV1beta1RecommendationContentSchema.annotate({
      description: 'Content of the recommendation describing recommended changes to resources.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Free-form human readable summary in English. The maximum length is 500 characters.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Fingerprint of the Recommendation. Provides optimistic locking when updating states.',
    }),
  ),
  lastRefreshTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last time this recommendation was refreshed by the system that created it in the first place.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of recommendation.' })),
  primaryImpact: Schema.optionalKey(
    GoogleCloudRecommenderV1beta1ImpactSchema.annotate({
      description:
        'The primary impact that this recommendation can have while trying to optimize for one category.',
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Literals(['PRIORITY_UNSPECIFIED', 'P4', 'P3', 'P2', 'P1']).annotate({
      description: "Recommendation's priority.",
    }),
  ),
  recommenderSubtype: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an identifier for a subtype of recommendations produced for the same recommender. Subtype is a function of content and impact, meaning a new subtype might be added when significant changes to `content` or `primary_impact.category` are introduced. See the Recommenders section to see a list of subtypes for a given Recommender. Examples: For recommender = "google.iam.policy.Recommender", recommender_subtype can be one of "REMOVE_ROLE"/"REPLACE_ROLE"',
    }),
  ),
  stateInfo: Schema.optionalKey(
    GoogleCloudRecommenderV1beta1RecommendationStateInfoSchema.annotate({
      description: 'Information for state. Contains state and metadata.',
    }),
  ),
  xorGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Corresponds to a mutually exclusive group ID within a recommender. A non-empty ID indicates that the recommendation belongs to a mutually exclusive group. This means that only one recommendation within the group is suggested to be applied.',
    }),
  ),
}).annotate({
  description:
    'A recommendation along with a suggested action. E.g., a rightsizing recommendation for an underutilized VM, IAM role recommendations, etc',
})

export type GoogleCloudRecommenderV1beta1Recommendation = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1RecommendationSchema
>

export const GoogleCloudRecommenderV1beta1ListRecommendationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token that can be used to request the next page of results. This field is empty if there are no additional results.',
    }),
  ),
  recommendations: Schema.optionalKey(
    Schema.Array(GoogleCloudRecommenderV1beta1RecommendationSchema).annotate({
      description: 'The set of recommendations for the `parent` resource.',
    }),
  ),
}).annotate({ description: 'Response to the `ListRecommendations` method.' })

export type GoogleCloudRecommenderV1beta1ListRecommendationsResponse = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1ListRecommendationsResponseSchema
>

export const GoogleCloudRecommenderV1beta1MarkInsightAcceptedRequestSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Fingerprint of the Insight. Provides optimistic locking.',
    }),
  ),
  stateMetadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. State properties user wish to include with this state. Full replace of the current state_metadata.',
    }),
  ),
}).annotate({ description: 'Request for the `MarkInsightAccepted` method.' })

export type GoogleCloudRecommenderV1beta1MarkInsightAcceptedRequest = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1MarkInsightAcceptedRequestSchema
>

export const GoogleCloudRecommenderV1beta1MarkRecommendationClaimedRequestSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Fingerprint of the Recommendation. Provides optimistic locking.',
    }),
  ),
  stateMetadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'State properties to include with this state. Overwrites any existing `state_metadata`. Keys must match the regex `/^a-z0-9{0,62}$/`. Values must match the regex `/^[a-zA-Z0-9_./-]{0,255}$/`.',
    }),
  ),
}).annotate({ description: 'Request for the `MarkRecommendationClaimed` Method.' })

export type GoogleCloudRecommenderV1beta1MarkRecommendationClaimedRequest = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1MarkRecommendationClaimedRequestSchema
>

export const GoogleCloudRecommenderV1beta1MarkRecommendationDismissedRequestSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fingerprint of the Recommendation. Provides optimistic locking.',
    }),
  ),
}).annotate({ description: 'Request for the `MarkRecommendationDismissed` Method.' })

export type GoogleCloudRecommenderV1beta1MarkRecommendationDismissedRequest = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1MarkRecommendationDismissedRequestSchema
>

export const GoogleCloudRecommenderV1beta1MarkRecommendationFailedRequestSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Fingerprint of the Recommendation. Provides optimistic locking.',
    }),
  ),
  stateMetadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'State properties to include with this state. Overwrites any existing `state_metadata`. Keys must match the regex `/^a-z0-9{0,62}$/`. Values must match the regex `/^[a-zA-Z0-9_./-]{0,255}$/`.',
    }),
  ),
}).annotate({ description: 'Request for the `MarkRecommendationFailed` Method.' })

export type GoogleCloudRecommenderV1beta1MarkRecommendationFailedRequest = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1MarkRecommendationFailedRequestSchema
>

export const GoogleCloudRecommenderV1beta1MarkRecommendationSucceededRequestSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Fingerprint of the Recommendation. Provides optimistic locking.',
    }),
  ),
  stateMetadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'State properties to include with this state. Overwrites any existing `state_metadata`. Keys must match the regex `/^a-z0-9{0,62}$/`. Values must match the regex `/^[a-zA-Z0-9_./-]{0,255}$/`.',
    }),
  ),
}).annotate({ description: 'Request for the `MarkRecommendationSucceeded` Method.' })

export type GoogleCloudRecommenderV1beta1MarkRecommendationSucceededRequest = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1MarkRecommendationSucceededRequestSchema
>

export const GoogleCloudRecommenderV1beta1RecommenderGenerationConfigSchema = Schema.Struct({
  params: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Parameters for this RecommenderGenerationConfig. These configs can be used by or are applied to all subtypes.',
    }),
  ),
}).annotate({
  description:
    'A Configuration to customize the generation of recommendations. Eg, customizing the lookback period considered when generating a recommendation.',
})

export type GoogleCloudRecommenderV1beta1RecommenderGenerationConfig = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1RecommenderGenerationConfigSchema
>

export const GoogleCloudRecommenderV1beta1RecommenderConfigSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Allows clients to store small amounts of arbitrary data. Annotations must follow the Kubernetes syntax. The total size of all keys and values combined is limited to 256k. Key can have 2 segments: prefix (optional) and name (required), separated by a slash (/). Prefix must be a DNS subdomain. Name must be 63 characters or less, begin and end with alphanumerics, with dashes (-), underscores (_), dots (.), and alphanumerics between.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A user-settable field to provide a human-readable name to be used in user interfaces.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Fingerprint of the RecommenderConfig. Provides optimistic locking when updating.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of recommender config. Eg, projects/[PROJECT_NUMBER]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]/config',
    }),
  ),
  recommenderGenerationConfig: Schema.optionalKey(
    GoogleCloudRecommenderV1beta1RecommenderGenerationConfigSchema.annotate({
      description:
        'RecommenderGenerationConfig which configures the Generation of recommendations for this recommender.',
    }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Immutable. The revision ID of the config. A new revision is committed whenever the config is changed in any way. The format is an 8-character hexadecimal string.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last time when the config was updated.' }),
  ),
}).annotate({ description: 'Configuration for a Recommender.' })

export type GoogleCloudRecommenderV1beta1RecommenderConfig = Schema.Schema.Type<
  typeof GoogleCloudRecommenderV1beta1RecommenderConfigSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudRecommenderV1beta1RecommendationSchema),
})

export const patchV1beta1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(GoogleCloudRecommenderV1beta1RecommenderConfigSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudRecommenderV1beta1RecommenderConfigSchema),
})

export const postV1beta1NameMarkAcceptedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudRecommenderV1beta1MarkInsightAcceptedRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudRecommenderV1beta1InsightSchema),
})

export const postV1beta1NameMarkClaimedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleCloudRecommenderV1beta1MarkRecommendationClaimedRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudRecommenderV1beta1RecommendationSchema),
})

export const postV1beta1NameMarkDismissedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleCloudRecommenderV1beta1MarkRecommendationDismissedRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudRecommenderV1beta1RecommendationSchema),
})

export const postV1beta1NameMarkFailedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleCloudRecommenderV1beta1MarkRecommendationFailedRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudRecommenderV1beta1RecommendationSchema),
})

export const postV1beta1NameMarkSucceededHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleCloudRecommenderV1beta1MarkRecommendationSucceededRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudRecommenderV1beta1RecommendationSchema),
})

export const getV1beta1ParentInsightsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudRecommenderV1beta1ListInsightsResponseSchema),
})

export const getV1beta1ParentRecommendationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudRecommenderV1beta1ListRecommendationsResponseSchema,
  ),
})
