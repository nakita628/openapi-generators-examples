import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleTypeMoneySchema = type({
  'currencyCode?': type('string').describe('The three-letter currency code defined in ISO 4217.'),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
  ),
  'units?': type('string').describe(
    'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
  ),
}).describe('Represents an amount of money with its currency type.')

export type GoogleTypeMoney = typeof GoogleTypeMoneySchema.infer

export const GoogleCloudRecommenderV1beta1CostProjectionSchema = type({
  'cost?': GoogleTypeMoneySchema.describe(
    "An approximate projection on amount saved or amount incurred. Negative cost units indicate cost savings and positive cost units indicate increase. See google.type.Money documentation for positive/negative units. A user's permissions may affect whether the cost is computed using list prices or custom contract prices.",
  ),
  'duration?': type('string').describe('Duration for which this cost applies.'),
}).describe('Contains metadata about how much money a recommendation can save or incur.')

export type GoogleCloudRecommenderV1beta1CostProjection =
  typeof GoogleCloudRecommenderV1beta1CostProjectionSchema.infer

export const GoogleCloudRecommenderV1beta1ReliabilityProjectionSchema = type({
  'details?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Per-recommender projection.',
  ),
  'risks?': type("'RISK_TYPE_UNSPECIFIED' | 'SERVICE_DISRUPTION' | 'DATA_LOSS' | 'ACCESS_DENY'")
    .array()
    .describe('Reliability risks mitigated by this recommendation.'),
}).describe('Contains information on the impact of a reliability recommendation.')

export type GoogleCloudRecommenderV1beta1ReliabilityProjection =
  typeof GoogleCloudRecommenderV1beta1ReliabilityProjectionSchema.infer

export const GoogleCloudRecommenderV1beta1SecurityProjectionSchema = type({
  'details?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'This field can be used by the recommender to define details specific to security impact.',
  ),
}).describe('Contains various ways of describing the impact on Security.')

export type GoogleCloudRecommenderV1beta1SecurityProjection =
  typeof GoogleCloudRecommenderV1beta1SecurityProjectionSchema.infer

export const GoogleCloudRecommenderV1beta1SustainabilityProjectionSchema = type({
  'duration?': type('string').describe('Duration for which this sustanability applies.'),
  'kgCO2e?': type('number').describe(
    'Carbon Footprint generated in kg of CO2 equivalent. Chose kg_c_o2e so that the name renders correctly in camelCase (kgCO2e).',
  ),
}).describe('Contains metadata about how much sustainability a recommendation can save or incur.')

export type GoogleCloudRecommenderV1beta1SustainabilityProjection =
  typeof GoogleCloudRecommenderV1beta1SustainabilityProjectionSchema.infer

export const GoogleCloudRecommenderV1beta1ImpactSchema = type({
  'category?': type(
    "'CATEGORY_UNSPECIFIED' | 'COST' | 'SECURITY' | 'PERFORMANCE' | 'MANAGEABILITY' | 'SUSTAINABILITY' | 'RELIABILITY'",
  ).describe('Category that is being targeted.'),
  'costProjection?': GoogleCloudRecommenderV1beta1CostProjectionSchema.describe(
    'Use with CategoryType.COST',
  ),
  'reliabilityProjection?': GoogleCloudRecommenderV1beta1ReliabilityProjectionSchema.describe(
    'Use with CategoryType.RELIABILITY',
  ),
  'securityProjection?': GoogleCloudRecommenderV1beta1SecurityProjectionSchema.describe(
    'Use with CategoryType.SECURITY',
  ),
  'sustainabilityProjection?': GoogleCloudRecommenderV1beta1SustainabilityProjectionSchema.describe(
    'Use with CategoryType.SUSTAINABILITY',
  ),
}).describe('Contains the impact a recommendation can have for a given category.')

export type GoogleCloudRecommenderV1beta1Impact =
  typeof GoogleCloudRecommenderV1beta1ImpactSchema.infer

export const GoogleCloudRecommenderV1beta1InsightRecommendationReferenceSchema = type({
  'recommendation?': type('string').describe(
    'Recommendation resource name, e.g. projects/[PROJECT_NUMBER]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]/recommendations/[RECOMMENDATION_ID]',
  ),
}).describe('Reference to an associated recommendation.')

export type GoogleCloudRecommenderV1beta1InsightRecommendationReference =
  typeof GoogleCloudRecommenderV1beta1InsightRecommendationReferenceSchema.infer

export const GoogleCloudRecommenderV1beta1InsightStateInfoSchema = type({
  'state?': type("'STATE_UNSPECIFIED' | 'ACTIVE' | 'ACCEPTED' | 'DISMISSED'").describe(
    'Insight state.',
  ),
  'stateMetadata?': type({ '[string]': 'string' }).describe(
    'A map of metadata for the state, provided by user or automations systems.',
  ),
}).describe('Information related to insight state.')

export type GoogleCloudRecommenderV1beta1InsightStateInfo =
  typeof GoogleCloudRecommenderV1beta1InsightStateInfoSchema.infer

export const GoogleCloudRecommenderV1beta1InsightSchema = type({
  'associatedRecommendations?': type(
    GoogleCloudRecommenderV1beta1InsightRecommendationReferenceSchema,
  )
    .array()
    .describe('Recommendations derived from this insight.'),
  'category?': type(
    "'CATEGORY_UNSPECIFIED' | 'COST' | 'SECURITY' | 'PERFORMANCE' | 'MANAGEABILITY' | 'SUSTAINABILITY' | 'RELIABILITY'",
  ).describe('Category being targeted by the insight.'),
  'content?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'A struct of custom fields to explain the insight. Example: "grantedPermissionsCount": "1000"',
  ),
  'description?': type('string').describe(
    'Free-form human readable summary in English. The maximum length is 500 characters.',
  ),
  'etag?': type('string').describe(
    'Fingerprint of the Insight. Provides optimistic locking when updating states.',
  ),
  'insightSubtype?': type('string').describe(
    'Insight subtype. Insight content schema will be stable for a given subtype.',
  ),
  'lastRefreshTime?': type('string').describe(
    'Timestamp of the latest data used to generate the insight.',
  ),
  'name?': type('string').describe('Name of the insight.'),
  'observationPeriod?': type('string').describe(
    'Observation period that led to the insight. The source data used to generate the insight ends at last_refresh_time and begins at (last_refresh_time - observation_period).',
  ),
  'severity?': type("'SEVERITY_UNSPECIFIED' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'").describe(
    "Insight's severity.",
  ),
  'stateInfo?': GoogleCloudRecommenderV1beta1InsightStateInfoSchema.describe(
    'Information state and metadata.',
  ),
  'targetResources?': type('string[]').describe(
    'Fully qualified resource names that this insight is targeting.',
  ),
}).describe(
  'An insight along with the information used to derive the insight. The insight may have associated recommendations as well.',
)

export type GoogleCloudRecommenderV1beta1Insight =
  typeof GoogleCloudRecommenderV1beta1InsightSchema.infer

export const GoogleCloudRecommenderV1beta1InsightTypeGenerationConfigSchema = type({
  'params?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Parameters for this InsightTypeGenerationConfig. These configs can be used by or are applied to all subtypes.',
  ),
}).describe(
  'A configuration to customize the generation of insights. Eg, customizing the lookback period considered when generating a insight.',
)

export type GoogleCloudRecommenderV1beta1InsightTypeGenerationConfig =
  typeof GoogleCloudRecommenderV1beta1InsightTypeGenerationConfigSchema.infer

export const GoogleCloudRecommenderV1beta1InsightTypeConfigSchema = type({
  'annotations?': type({ '[string]': 'string' }).describe(
    'Allows clients to store small amounts of arbitrary data. Annotations must follow the Kubernetes syntax. The total size of all keys and values combined is limited to 256k. Key can have 2 segments: prefix (optional) and name (required), separated by a slash (/). Prefix must be a DNS subdomain. Name must be 63 characters or less, begin and end with alphanumerics, with dashes (-), underscores (_), dots (.), and alphanumerics between.',
  ),
  'displayName?': type('string').describe(
    'A user-settable field to provide a human-readable name to be used in user interfaces.',
  ),
  'etag?': type('string').describe(
    'Fingerprint of the InsightTypeConfig. Provides optimistic locking when updating.',
  ),
  'insightTypeGenerationConfig?':
    GoogleCloudRecommenderV1beta1InsightTypeGenerationConfigSchema.describe(
      'InsightTypeGenerationConfig which configures the generation of insights for this insight type.',
    ),
  'name?': type('string').describe(
    'Name of insight type config. Eg, projects/[PROJECT_NUMBER]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]/config',
  ),
  'revisionId?': type('string').describe(
    'Output only. Immutable. The revision ID of the config. A new revision is committed whenever the config is changed in any way. The format is an 8-character hexadecimal string.',
  ),
  'updateTime?': type('string').describe('Last time when the config was updated.'),
}).describe('Configuration for an InsightType.')

export type GoogleCloudRecommenderV1beta1InsightTypeConfig =
  typeof GoogleCloudRecommenderV1beta1InsightTypeConfigSchema.infer

export const GoogleCloudRecommenderV1beta1ListInsightsResponseSchema = type({
  'insights?': type(GoogleCloudRecommenderV1beta1InsightSchema)
    .array()
    .describe('The set of insights for the `parent` resource.'),
  'nextPageToken?': type('string').describe(
    'A token that can be used to request the next page of results. This field is empty if there are no additional results.',
  ),
}).describe('Response to the `ListInsights` method.')

export type GoogleCloudRecommenderV1beta1ListInsightsResponse =
  typeof GoogleCloudRecommenderV1beta1ListInsightsResponseSchema.infer

export const GoogleCloudRecommenderV1beta1RecommendationInsightReferenceSchema = type({
  'insight?': type('string').describe(
    'Insight resource name, e.g. projects/[PROJECT_NUMBER]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]/insights/[INSIGHT_ID]',
  ),
}).describe('Reference to an associated insight.')

export type GoogleCloudRecommenderV1beta1RecommendationInsightReference =
  typeof GoogleCloudRecommenderV1beta1RecommendationInsightReferenceSchema.infer

export const GoogleCloudRecommenderV1beta1ValueMatcherSchema = type({
  'matchesPattern?': type('string').describe(
    'To be used for full regex matching. The regular expression is using the Google RE2 syntax (https://github.com/google/re2/wiki/Syntax), so to be used with RE2::FullMatch',
  ),
}).describe('Contains various matching options for values for a GCP resource field.')

export type GoogleCloudRecommenderV1beta1ValueMatcher =
  typeof GoogleCloudRecommenderV1beta1ValueMatcherSchema.infer

export const GoogleCloudRecommenderV1beta1OperationSchema = type({
  'action?': type('string').describe(
    "Type of this operation. Contains one of 'add', 'remove', 'replace', 'move', 'copy', 'test' and 'custom' operations. This field is case-insensitive and always populated.",
  ),
  'path?': type('string').describe(
    'Path to the target field being operated on. If the operation is at the resource level, then path should be "/". This field is always populated.',
  ),
  'pathFilters?': type({ '[string]': 'unknown' }).describe(
    'Set of filters to apply if `path` refers to array elements or nested array elements in order to narrow down to a single unique element that is being tested/modified. This is intended to be an exact match per filter. To perform advanced matching, use path_value_matchers. * Example: ``` { "/versions/*/name" : "it-123" "/versions/*/targetSize/percent": 20 } ``` * Example: ``` { "/bindings/*/role": "roles/owner" "/bindings/*/condition" : null } ``` * Example: ``` { "/bindings/*/role": "roles/owner" "/bindings/*/members/*" : ["x@example.com", "y@example.com"] } ``` When both path_filters and path_value_matchers are set, an implicit AND must be performed.',
  ),
  'pathValueMatchers?': type({
    '[string]': GoogleCloudRecommenderV1beta1ValueMatcherSchema,
  }).describe(
    'Similar to path_filters, this contains set of filters to apply if `path` field refers to array elements. This is meant to support value matching beyond exact match. To perform exact match, use path_filters. When both path_filters and path_value_matchers are set, an implicit AND must be performed.',
  ),
  'resource?': type('string').describe(
    'Contains the fully qualified resource name. This field is always populated. ex: //cloudresourcemanager.googleapis.com/projects/foo.',
  ),
  'resourceType?': type('string').describe(
    'Type of GCP resource being modified/tested. This field is always populated. Example: cloudresourcemanager.googleapis.com/Project, compute.googleapis.com/Instance',
  ),
  'sourcePath?': type('string').describe(
    "Can be set with action 'copy' or 'move' to indicate the source field within resource or source_resource, ignored if provided for other operation types.",
  ),
  'sourceResource?': type('string').describe(
    'Can be set with action \'copy\' to copy resource configuration across different resources of the same type. Example: A resource clone can be done via action = \'copy\', path = "/", from = "/", source_resource = and resource_name = . This field is empty for all other values of `action`.',
  ),
  'value?': type('unknown').describe(
    "Value for the `path` field. Will be set for actions:'add'/'replace'. Maybe set for action: 'test'. Either this or `value_matcher` will be set for 'test' operation. An exact match must be performed.",
  ),
  'valueMatcher?': GoogleCloudRecommenderV1beta1ValueMatcherSchema.describe(
    "Can be set for action 'test' for advanced matching for the value of 'path' field. Either this or `value` will be set for 'test' operation.",
  ),
}).describe(
  'Contains an operation for a resource loosely based on the JSON-PATCH format with support for: * Custom filters for describing partial array patch. * Extended path values for describing nested arrays. * Custom fields for describing the resource for which the operation is being described. * Allows extension to custom operations not natively supported by RFC6902. See https://tools.ietf.org/html/rfc6902 for details on the original RFC.',
)

export type GoogleCloudRecommenderV1beta1Operation =
  typeof GoogleCloudRecommenderV1beta1OperationSchema.infer

export const GoogleCloudRecommenderV1beta1OperationGroupSchema = type({
  'operations?': type(GoogleCloudRecommenderV1beta1OperationSchema)
    .array()
    .describe(
      'List of operations across one or more resources that belong to this group. Loosely based on RFC6902 and should be performed in the order they appear.',
    ),
}).describe('Group of operations that need to be performed atomically.')

export type GoogleCloudRecommenderV1beta1OperationGroup =
  typeof GoogleCloudRecommenderV1beta1OperationGroupSchema.infer

export const GoogleCloudRecommenderV1beta1RecommendationContentSchema = type({
  'operationGroups?': type(GoogleCloudRecommenderV1beta1OperationGroupSchema)
    .array()
    .describe(
      'Operations to one or more Google Cloud resources grouped in such a way that, all operations within one group are expected to be performed atomically and in an order.',
    ),
  'overview?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Condensed overview information about the recommendation.',
  ),
}).describe('Contains what resources are changing and how they are changing.')

export type GoogleCloudRecommenderV1beta1RecommendationContent =
  typeof GoogleCloudRecommenderV1beta1RecommendationContentSchema.infer

export const GoogleCloudRecommenderV1beta1RecommendationStateInfoSchema = type({
  'state?': type(
    "'STATE_UNSPECIFIED' | 'ACTIVE' | 'CLAIMED' | 'SUCCEEDED' | 'FAILED' | 'DISMISSED'",
  ).describe('The state of the recommendation, Eg ACTIVE, SUCCEEDED, FAILED.'),
  'stateMetadata?': type({ '[string]': 'string' }).describe(
    'A map of metadata for the state, provided by user or automations systems.',
  ),
}).describe('Information for state. Contains state and metadata.')

export type GoogleCloudRecommenderV1beta1RecommendationStateInfo =
  typeof GoogleCloudRecommenderV1beta1RecommendationStateInfoSchema.infer

export const GoogleCloudRecommenderV1beta1RecommendationSchema = type({
  'additionalImpact?': type(GoogleCloudRecommenderV1beta1ImpactSchema)
    .array()
    .describe(
      'Optional set of additional impact that this recommendation may have when trying to optimize for the primary category. These may be positive or negative.',
    ),
  'associatedInsights?': type(GoogleCloudRecommenderV1beta1RecommendationInsightReferenceSchema)
    .array()
    .describe('Insights that led to this recommendation.'),
  'content?': GoogleCloudRecommenderV1beta1RecommendationContentSchema.describe(
    'Content of the recommendation describing recommended changes to resources.',
  ),
  'description?': type('string').describe(
    'Free-form human readable summary in English. The maximum length is 500 characters.',
  ),
  'etag?': type('string').describe(
    'Fingerprint of the Recommendation. Provides optimistic locking when updating states.',
  ),
  'lastRefreshTime?': type('string').describe(
    'Last time this recommendation was refreshed by the system that created it in the first place.',
  ),
  'name?': type('string').describe('Name of recommendation.'),
  'primaryImpact?': GoogleCloudRecommenderV1beta1ImpactSchema.describe(
    'The primary impact that this recommendation can have while trying to optimize for one category.',
  ),
  'priority?': type("'PRIORITY_UNSPECIFIED' | 'P4' | 'P3' | 'P2' | 'P1'").describe(
    "Recommendation's priority.",
  ),
  'recommenderSubtype?': type('string').describe(
    'Contains an identifier for a subtype of recommendations produced for the same recommender. Subtype is a function of content and impact, meaning a new subtype might be added when significant changes to `content` or `primary_impact.category` are introduced. See the Recommenders section to see a list of subtypes for a given Recommender. Examples: For recommender = "google.iam.policy.Recommender", recommender_subtype can be one of "REMOVE_ROLE"/"REPLACE_ROLE"',
  ),
  'stateInfo?': GoogleCloudRecommenderV1beta1RecommendationStateInfoSchema.describe(
    'Information for state. Contains state and metadata.',
  ),
  'xorGroupId?': type('string').describe(
    'Corresponds to a mutually exclusive group ID within a recommender. A non-empty ID indicates that the recommendation belongs to a mutually exclusive group. This means that only one recommendation within the group is suggested to be applied.',
  ),
}).describe(
  'A recommendation along with a suggested action. E.g., a rightsizing recommendation for an underutilized VM, IAM role recommendations, etc',
)

export type GoogleCloudRecommenderV1beta1Recommendation =
  typeof GoogleCloudRecommenderV1beta1RecommendationSchema.infer

export const GoogleCloudRecommenderV1beta1ListRecommendationsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token that can be used to request the next page of results. This field is empty if there are no additional results.',
  ),
  'recommendations?': type(GoogleCloudRecommenderV1beta1RecommendationSchema)
    .array()
    .describe('The set of recommendations for the `parent` resource.'),
}).describe('Response to the `ListRecommendations` method.')

export type GoogleCloudRecommenderV1beta1ListRecommendationsResponse =
  typeof GoogleCloudRecommenderV1beta1ListRecommendationsResponseSchema.infer

export const GoogleCloudRecommenderV1beta1MarkInsightAcceptedRequestSchema = type({
  'etag?': type('string').describe(
    'Required. Fingerprint of the Insight. Provides optimistic locking.',
  ),
  'stateMetadata?': type({ '[string]': 'string' }).describe(
    'Optional. State properties user wish to include with this state. Full replace of the current state_metadata.',
  ),
}).describe('Request for the `MarkInsightAccepted` method.')

export type GoogleCloudRecommenderV1beta1MarkInsightAcceptedRequest =
  typeof GoogleCloudRecommenderV1beta1MarkInsightAcceptedRequestSchema.infer

export const GoogleCloudRecommenderV1beta1MarkRecommendationClaimedRequestSchema = type({
  'etag?': type('string').describe(
    'Required. Fingerprint of the Recommendation. Provides optimistic locking.',
  ),
  'stateMetadata?': type({ '[string]': 'string' }).describe(
    'State properties to include with this state. Overwrites any existing `state_metadata`. Keys must match the regex `/^a-z0-9{0,62}$/`. Values must match the regex `/^[a-zA-Z0-9_./-]{0,255}$/`.',
  ),
}).describe('Request for the `MarkRecommendationClaimed` Method.')

export type GoogleCloudRecommenderV1beta1MarkRecommendationClaimedRequest =
  typeof GoogleCloudRecommenderV1beta1MarkRecommendationClaimedRequestSchema.infer

export const GoogleCloudRecommenderV1beta1MarkRecommendationDismissedRequestSchema = type({
  'etag?': type('string').describe(
    'Fingerprint of the Recommendation. Provides optimistic locking.',
  ),
}).describe('Request for the `MarkRecommendationDismissed` Method.')

export type GoogleCloudRecommenderV1beta1MarkRecommendationDismissedRequest =
  typeof GoogleCloudRecommenderV1beta1MarkRecommendationDismissedRequestSchema.infer

export const GoogleCloudRecommenderV1beta1MarkRecommendationFailedRequestSchema = type({
  'etag?': type('string').describe(
    'Required. Fingerprint of the Recommendation. Provides optimistic locking.',
  ),
  'stateMetadata?': type({ '[string]': 'string' }).describe(
    'State properties to include with this state. Overwrites any existing `state_metadata`. Keys must match the regex `/^a-z0-9{0,62}$/`. Values must match the regex `/^[a-zA-Z0-9_./-]{0,255}$/`.',
  ),
}).describe('Request for the `MarkRecommendationFailed` Method.')

export type GoogleCloudRecommenderV1beta1MarkRecommendationFailedRequest =
  typeof GoogleCloudRecommenderV1beta1MarkRecommendationFailedRequestSchema.infer

export const GoogleCloudRecommenderV1beta1MarkRecommendationSucceededRequestSchema = type({
  'etag?': type('string').describe(
    'Required. Fingerprint of the Recommendation. Provides optimistic locking.',
  ),
  'stateMetadata?': type({ '[string]': 'string' }).describe(
    'State properties to include with this state. Overwrites any existing `state_metadata`. Keys must match the regex `/^a-z0-9{0,62}$/`. Values must match the regex `/^[a-zA-Z0-9_./-]{0,255}$/`.',
  ),
}).describe('Request for the `MarkRecommendationSucceeded` Method.')

export type GoogleCloudRecommenderV1beta1MarkRecommendationSucceededRequest =
  typeof GoogleCloudRecommenderV1beta1MarkRecommendationSucceededRequestSchema.infer

export const GoogleCloudRecommenderV1beta1RecommenderGenerationConfigSchema = type({
  'params?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Parameters for this RecommenderGenerationConfig. These configs can be used by or are applied to all subtypes.',
  ),
}).describe(
  'A Configuration to customize the generation of recommendations. Eg, customizing the lookback period considered when generating a recommendation.',
)

export type GoogleCloudRecommenderV1beta1RecommenderGenerationConfig =
  typeof GoogleCloudRecommenderV1beta1RecommenderGenerationConfigSchema.infer

export const GoogleCloudRecommenderV1beta1RecommenderConfigSchema = type({
  'annotations?': type({ '[string]': 'string' }).describe(
    'Allows clients to store small amounts of arbitrary data. Annotations must follow the Kubernetes syntax. The total size of all keys and values combined is limited to 256k. Key can have 2 segments: prefix (optional) and name (required), separated by a slash (/). Prefix must be a DNS subdomain. Name must be 63 characters or less, begin and end with alphanumerics, with dashes (-), underscores (_), dots (.), and alphanumerics between.',
  ),
  'displayName?': type('string').describe(
    'A user-settable field to provide a human-readable name to be used in user interfaces.',
  ),
  'etag?': type('string').describe(
    'Fingerprint of the RecommenderConfig. Provides optimistic locking when updating.',
  ),
  'name?': type('string').describe(
    'Name of recommender config. Eg, projects/[PROJECT_NUMBER]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]/config',
  ),
  'recommenderGenerationConfig?':
    GoogleCloudRecommenderV1beta1RecommenderGenerationConfigSchema.describe(
      'RecommenderGenerationConfig which configures the Generation of recommendations for this recommender.',
    ),
  'revisionId?': type('string').describe(
    'Output only. Immutable. The revision ID of the config. A new revision is committed whenever the config is changed in any way. The format is an 8-character hexadecimal string.',
  ),
  'updateTime?': type('string').describe('Last time when the config was updated.'),
}).describe('Configuration for a Recommender.')

export type GoogleCloudRecommenderV1beta1RecommenderConfig =
  typeof GoogleCloudRecommenderV1beta1RecommenderConfigSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudRecommenderV1beta1RecommendationSchema['~standard'] },
})

export const patchV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudRecommenderV1beta1RecommenderConfigSchema['~standard'] },
  response: { '~standard': GoogleCloudRecommenderV1beta1RecommenderConfigSchema['~standard'] },
})

export const postV1beta1NameMarkAcceptedHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudRecommenderV1beta1MarkInsightAcceptedRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudRecommenderV1beta1InsightSchema['~standard'] },
})

export const postV1beta1NameMarkClaimedHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudRecommenderV1beta1MarkRecommendationClaimedRequestSchema['~standard'],
  },
  response: { '~standard': GoogleCloudRecommenderV1beta1RecommendationSchema['~standard'] },
})

export const postV1beta1NameMarkDismissedHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudRecommenderV1beta1MarkRecommendationDismissedRequestSchema['~standard'],
  },
  response: { '~standard': GoogleCloudRecommenderV1beta1RecommendationSchema['~standard'] },
})

export const postV1beta1NameMarkFailedHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudRecommenderV1beta1MarkRecommendationFailedRequestSchema['~standard'],
  },
  response: { '~standard': GoogleCloudRecommenderV1beta1RecommendationSchema['~standard'] },
})

export const postV1beta1NameMarkSucceededHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudRecommenderV1beta1MarkRecommendationSucceededRequestSchema['~standard'],
  },
  response: { '~standard': GoogleCloudRecommenderV1beta1RecommendationSchema['~standard'] },
})

export const getV1beta1ParentInsightsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudRecommenderV1beta1ListInsightsResponseSchema['~standard'] },
})

export const getV1beta1ParentRecommendationsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudRecommenderV1beta1ListRecommendationsResponseSchema['~standard'],
  },
})
