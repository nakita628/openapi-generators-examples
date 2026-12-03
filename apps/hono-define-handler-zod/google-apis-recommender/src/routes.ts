import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleTypeMoneySchema = z
  .object({
    currencyCode: z
      .string()
      .meta({ description: 'The three-letter currency code defined in ISO 4217.' })
      .exactOptional(),
    nanos: z
      .int32()
      .meta({
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      })
      .exactOptional(),
    units: z
      .string()
      .meta({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents an amount of money with its currency type.' })

export type GoogleTypeMoney = z.infer<typeof GoogleTypeMoneySchema>

export const GoogleCloudRecommenderV1beta1CostProjectionSchema = z
  .object({
    cost: GoogleTypeMoneySchema.meta({
      description:
        "An approximate projection on amount saved or amount incurred. Negative cost units indicate cost savings and positive cost units indicate increase. See google.type.Money documentation for positive/negative units. A user's permissions may affect whether the cost is computed using list prices or custom contract prices.",
    }).exactOptional(),
    duration: z
      .string()
      .meta({ description: 'Duration for which this cost applies.' })
      .exactOptional(),
  })
  .meta({
    description: 'Contains metadata about how much money a recommendation can save or incur.',
  })

export type GoogleCloudRecommenderV1beta1CostProjection = z.infer<
  typeof GoogleCloudRecommenderV1beta1CostProjectionSchema
>

export const GoogleCloudRecommenderV1beta1ReliabilityProjectionSchema = z
  .object({
    details: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'Per-recommender projection.' })
      .exactOptional(),
    risks: z
      .array(z.enum(['RISK_TYPE_UNSPECIFIED', 'SERVICE_DISRUPTION', 'DATA_LOSS', 'ACCESS_DENY']))
      .meta({ description: 'Reliability risks mitigated by this recommendation.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains information on the impact of a reliability recommendation.' })

export type GoogleCloudRecommenderV1beta1ReliabilityProjection = z.infer<
  typeof GoogleCloudRecommenderV1beta1ReliabilityProjectionSchema
>

export const GoogleCloudRecommenderV1beta1SecurityProjectionSchema = z
  .object({
    details: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'This field can be used by the recommender to define details specific to security impact.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains various ways of describing the impact on Security.' })

export type GoogleCloudRecommenderV1beta1SecurityProjection = z.infer<
  typeof GoogleCloudRecommenderV1beta1SecurityProjectionSchema
>

export const GoogleCloudRecommenderV1beta1SustainabilityProjectionSchema = z
  .object({
    duration: z
      .string()
      .meta({ description: 'Duration for which this sustanability applies.' })
      .exactOptional(),
    kgCO2e: z
      .number()
      .meta({
        description:
          'Carbon Footprint generated in kg of CO2 equivalent. Chose kg_c_o2e so that the name renders correctly in camelCase (kgCO2e).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains metadata about how much sustainability a recommendation can save or incur.',
  })

export type GoogleCloudRecommenderV1beta1SustainabilityProjection = z.infer<
  typeof GoogleCloudRecommenderV1beta1SustainabilityProjectionSchema
>

export const GoogleCloudRecommenderV1beta1ImpactSchema = z
  .object({
    category: z
      .enum([
        'CATEGORY_UNSPECIFIED',
        'COST',
        'SECURITY',
        'PERFORMANCE',
        'MANAGEABILITY',
        'SUSTAINABILITY',
        'RELIABILITY',
      ])
      .meta({ description: 'Category that is being targeted.' })
      .exactOptional(),
    costProjection: GoogleCloudRecommenderV1beta1CostProjectionSchema.meta({
      description: 'Use with CategoryType.COST',
    }).exactOptional(),
    reliabilityProjection: GoogleCloudRecommenderV1beta1ReliabilityProjectionSchema.meta({
      description: 'Use with CategoryType.RELIABILITY',
    }).exactOptional(),
    securityProjection: GoogleCloudRecommenderV1beta1SecurityProjectionSchema.meta({
      description: 'Use with CategoryType.SECURITY',
    }).exactOptional(),
    sustainabilityProjection: GoogleCloudRecommenderV1beta1SustainabilityProjectionSchema.meta({
      description: 'Use with CategoryType.SUSTAINABILITY',
    }).exactOptional(),
  })
  .meta({ description: 'Contains the impact a recommendation can have for a given category.' })

export type GoogleCloudRecommenderV1beta1Impact = z.infer<
  typeof GoogleCloudRecommenderV1beta1ImpactSchema
>

export const GoogleCloudRecommenderV1beta1InsightRecommendationReferenceSchema = z
  .object({
    recommendation: z
      .string()
      .meta({
        description:
          'Recommendation resource name, e.g. projects/[PROJECT_NUMBER]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]/recommendations/[RECOMMENDATION_ID]',
      })
      .exactOptional(),
  })
  .meta({ description: 'Reference to an associated recommendation.' })

export type GoogleCloudRecommenderV1beta1InsightRecommendationReference = z.infer<
  typeof GoogleCloudRecommenderV1beta1InsightRecommendationReferenceSchema
>

export const GoogleCloudRecommenderV1beta1InsightStateInfoSchema = z
  .object({
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'ACCEPTED', 'DISMISSED'])
      .meta({ description: 'Insight state.' })
      .exactOptional(),
    stateMetadata: z
      .record(z.string(), z.string())
      .meta({
        description: 'A map of metadata for the state, provided by user or automations systems.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information related to insight state.' })

export type GoogleCloudRecommenderV1beta1InsightStateInfo = z.infer<
  typeof GoogleCloudRecommenderV1beta1InsightStateInfoSchema
>

export const GoogleCloudRecommenderV1beta1InsightSchema = z
  .object({
    associatedRecommendations: z
      .array(GoogleCloudRecommenderV1beta1InsightRecommendationReferenceSchema)
      .meta({ description: 'Recommendations derived from this insight.' })
      .exactOptional(),
    category: z
      .enum([
        'CATEGORY_UNSPECIFIED',
        'COST',
        'SECURITY',
        'PERFORMANCE',
        'MANAGEABILITY',
        'SUSTAINABILITY',
        'RELIABILITY',
      ])
      .meta({ description: 'Category being targeted by the insight.' })
      .exactOptional(),
    content: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'A struct of custom fields to explain the insight. Example: "grantedPermissionsCount": "1000"',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Free-form human readable summary in English. The maximum length is 500 characters.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Fingerprint of the Insight. Provides optimistic locking when updating states.',
      })
      .exactOptional(),
    insightSubtype: z
      .string()
      .meta({
        description: 'Insight subtype. Insight content schema will be stable for a given subtype.',
      })
      .exactOptional(),
    lastRefreshTime: z
      .string()
      .meta({ description: 'Timestamp of the latest data used to generate the insight.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the insight.' }).exactOptional(),
    observationPeriod: z
      .string()
      .meta({
        description:
          'Observation period that led to the insight. The source data used to generate the insight ends at last_refresh_time and begins at (last_refresh_time - observation_period).',
      })
      .exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'])
      .meta({ description: "Insight's severity." })
      .exactOptional(),
    stateInfo: GoogleCloudRecommenderV1beta1InsightStateInfoSchema.meta({
      description: 'Information state and metadata.',
    }).exactOptional(),
    targetResources: z
      .array(z.string())
      .meta({ description: 'Fully qualified resource names that this insight is targeting.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An insight along with the information used to derive the insight. The insight may have associated recommendations as well.',
  })

export type GoogleCloudRecommenderV1beta1Insight = z.infer<
  typeof GoogleCloudRecommenderV1beta1InsightSchema
>

export const GoogleCloudRecommenderV1beta1InsightTypeGenerationConfigSchema = z
  .object({
    params: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Parameters for this InsightTypeGenerationConfig. These configs can be used by or are applied to all subtypes.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A configuration to customize the generation of insights. Eg, customizing the lookback period considered when generating a insight.',
  })

export type GoogleCloudRecommenderV1beta1InsightTypeGenerationConfig = z.infer<
  typeof GoogleCloudRecommenderV1beta1InsightTypeGenerationConfigSchema
>

export const GoogleCloudRecommenderV1beta1InsightTypeConfigSchema = z
  .object({
    annotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Allows clients to store small amounts of arbitrary data. Annotations must follow the Kubernetes syntax. The total size of all keys and values combined is limited to 256k. Key can have 2 segments: prefix (optional) and name (required), separated by a slash (/). Prefix must be a DNS subdomain. Name must be 63 characters or less, begin and end with alphanumerics, with dashes (-), underscores (_), dots (.), and alphanumerics between.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'A user-settable field to provide a human-readable name to be used in user interfaces.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Fingerprint of the InsightTypeConfig. Provides optimistic locking when updating.',
      })
      .exactOptional(),
    insightTypeGenerationConfig:
      GoogleCloudRecommenderV1beta1InsightTypeGenerationConfigSchema.meta({
        description:
          'InsightTypeGenerationConfig which configures the generation of insights for this insight type.',
      }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of insight type config. Eg, projects/[PROJECT_NUMBER]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]/config',
      })
      .exactOptional(),
    revisionId: z
      .string()
      .meta({
        description:
          'Output only. Immutable. The revision ID of the config. A new revision is committed whenever the config is changed in any way. The format is an 8-character hexadecimal string.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Last time when the config was updated.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for an InsightType.' })

export type GoogleCloudRecommenderV1beta1InsightTypeConfig = z.infer<
  typeof GoogleCloudRecommenderV1beta1InsightTypeConfigSchema
>

export const GoogleCloudRecommenderV1beta1ListInsightsResponseSchema = z
  .object({
    insights: z
      .array(GoogleCloudRecommenderV1beta1InsightSchema)
      .meta({ description: 'The set of insights for the `parent` resource.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be used to request the next page of results. This field is empty if there are no additional results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response to the `ListInsights` method.' })

export type GoogleCloudRecommenderV1beta1ListInsightsResponse = z.infer<
  typeof GoogleCloudRecommenderV1beta1ListInsightsResponseSchema
>

export const GoogleCloudRecommenderV1beta1RecommendationInsightReferenceSchema = z
  .object({
    insight: z
      .string()
      .meta({
        description:
          'Insight resource name, e.g. projects/[PROJECT_NUMBER]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]/insights/[INSIGHT_ID]',
      })
      .exactOptional(),
  })
  .meta({ description: 'Reference to an associated insight.' })

export type GoogleCloudRecommenderV1beta1RecommendationInsightReference = z.infer<
  typeof GoogleCloudRecommenderV1beta1RecommendationInsightReferenceSchema
>

export const GoogleCloudRecommenderV1beta1ValueMatcherSchema = z
  .object({
    matchesPattern: z
      .string()
      .meta({
        description:
          'To be used for full regex matching. The regular expression is using the Google RE2 syntax (https://github.com/google/re2/wiki/Syntax), so to be used with RE2::FullMatch',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains various matching options for values for a GCP resource field.' })

export type GoogleCloudRecommenderV1beta1ValueMatcher = z.infer<
  typeof GoogleCloudRecommenderV1beta1ValueMatcherSchema
>

export const GoogleCloudRecommenderV1beta1OperationSchema = z
  .object({
    action: z
      .string()
      .meta({
        description:
          "Type of this operation. Contains one of 'add', 'remove', 'replace', 'move', 'copy', 'test' and 'custom' operations. This field is case-insensitive and always populated.",
      })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description:
          'Path to the target field being operated on. If the operation is at the resource level, then path should be "/". This field is always populated.',
      })
      .exactOptional(),
    pathFilters: z
      .record(z.string(), z.any())
      .meta({
        description:
          'Set of filters to apply if `path` refers to array elements or nested array elements in order to narrow down to a single unique element that is being tested/modified. This is intended to be an exact match per filter. To perform advanced matching, use path_value_matchers. * Example: ``` { "/versions/*/name" : "it-123" "/versions/*/targetSize/percent": 20 } ``` * Example: ``` { "/bindings/*/role": "roles/owner" "/bindings/*/condition" : null } ``` * Example: ``` { "/bindings/*/role": "roles/owner" "/bindings/*/members/*" : ["x@example.com", "y@example.com"] } ``` When both path_filters and path_value_matchers are set, an implicit AND must be performed.',
      })
      .exactOptional(),
    pathValueMatchers: z
      .record(z.string(), GoogleCloudRecommenderV1beta1ValueMatcherSchema)
      .meta({
        description:
          'Similar to path_filters, this contains set of filters to apply if `path` field refers to array elements. This is meant to support value matching beyond exact match. To perform exact match, use path_filters. When both path_filters and path_value_matchers are set, an implicit AND must be performed.',
      })
      .exactOptional(),
    resource: z
      .string()
      .meta({
        description:
          'Contains the fully qualified resource name. This field is always populated. ex: //cloudresourcemanager.googleapis.com/projects/foo.',
      })
      .exactOptional(),
    resourceType: z
      .string()
      .meta({
        description:
          'Type of GCP resource being modified/tested. This field is always populated. Example: cloudresourcemanager.googleapis.com/Project, compute.googleapis.com/Instance',
      })
      .exactOptional(),
    sourcePath: z
      .string()
      .meta({
        description:
          "Can be set with action 'copy' or 'move' to indicate the source field within resource or source_resource, ignored if provided for other operation types.",
      })
      .exactOptional(),
    sourceResource: z
      .string()
      .meta({
        description:
          'Can be set with action \'copy\' to copy resource configuration across different resources of the same type. Example: A resource clone can be done via action = \'copy\', path = "/", from = "/", source_resource = and resource_name = . This field is empty for all other values of `action`.',
      })
      .exactOptional(),
    value: z
      .any()
      .meta({
        description:
          "Value for the `path` field. Will be set for actions:'add'/'replace'. Maybe set for action: 'test'. Either this or `value_matcher` will be set for 'test' operation. An exact match must be performed.",
      })
      .exactOptional(),
    valueMatcher: GoogleCloudRecommenderV1beta1ValueMatcherSchema.meta({
      description:
        "Can be set for action 'test' for advanced matching for the value of 'path' field. Either this or `value` will be set for 'test' operation.",
    }).exactOptional(),
  })
  .meta({
    description:
      'Contains an operation for a resource loosely based on the JSON-PATCH format with support for: * Custom filters for describing partial array patch. * Extended path values for describing nested arrays. * Custom fields for describing the resource for which the operation is being described. * Allows extension to custom operations not natively supported by RFC6902. See https://tools.ietf.org/html/rfc6902 for details on the original RFC.',
  })

export type GoogleCloudRecommenderV1beta1Operation = z.infer<
  typeof GoogleCloudRecommenderV1beta1OperationSchema
>

export const GoogleCloudRecommenderV1beta1OperationGroupSchema = z
  .object({
    operations: z
      .array(GoogleCloudRecommenderV1beta1OperationSchema)
      .meta({
        description:
          'List of operations across one or more resources that belong to this group. Loosely based on RFC6902 and should be performed in the order they appear.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Group of operations that need to be performed atomically.' })

export type GoogleCloudRecommenderV1beta1OperationGroup = z.infer<
  typeof GoogleCloudRecommenderV1beta1OperationGroupSchema
>

export const GoogleCloudRecommenderV1beta1RecommendationContentSchema = z
  .object({
    operationGroups: z
      .array(GoogleCloudRecommenderV1beta1OperationGroupSchema)
      .meta({
        description:
          'Operations to one or more Google Cloud resources grouped in such a way that, all operations within one group are expected to be performed atomically and in an order.',
      })
      .exactOptional(),
    overview: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'Condensed overview information about the recommendation.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains what resources are changing and how they are changing.' })

export type GoogleCloudRecommenderV1beta1RecommendationContent = z.infer<
  typeof GoogleCloudRecommenderV1beta1RecommendationContentSchema
>

export const GoogleCloudRecommenderV1beta1RecommendationStateInfoSchema = z
  .object({
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'CLAIMED', 'SUCCEEDED', 'FAILED', 'DISMISSED'])
      .meta({ description: 'The state of the recommendation, Eg ACTIVE, SUCCEEDED, FAILED.' })
      .exactOptional(),
    stateMetadata: z
      .record(z.string(), z.string())
      .meta({
        description: 'A map of metadata for the state, provided by user or automations systems.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information for state. Contains state and metadata.' })

export type GoogleCloudRecommenderV1beta1RecommendationStateInfo = z.infer<
  typeof GoogleCloudRecommenderV1beta1RecommendationStateInfoSchema
>

export const GoogleCloudRecommenderV1beta1RecommendationSchema = z
  .object({
    additionalImpact: z
      .array(GoogleCloudRecommenderV1beta1ImpactSchema)
      .meta({
        description:
          'Optional set of additional impact that this recommendation may have when trying to optimize for the primary category. These may be positive or negative.',
      })
      .exactOptional(),
    associatedInsights: z
      .array(GoogleCloudRecommenderV1beta1RecommendationInsightReferenceSchema)
      .meta({ description: 'Insights that led to this recommendation.' })
      .exactOptional(),
    content: GoogleCloudRecommenderV1beta1RecommendationContentSchema.meta({
      description: 'Content of the recommendation describing recommended changes to resources.',
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Free-form human readable summary in English. The maximum length is 500 characters.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Fingerprint of the Recommendation. Provides optimistic locking when updating states.',
      })
      .exactOptional(),
    lastRefreshTime: z
      .string()
      .meta({
        description:
          'Last time this recommendation was refreshed by the system that created it in the first place.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of recommendation.' }).exactOptional(),
    primaryImpact: GoogleCloudRecommenderV1beta1ImpactSchema.meta({
      description:
        'The primary impact that this recommendation can have while trying to optimize for one category.',
    }).exactOptional(),
    priority: z
      .enum(['PRIORITY_UNSPECIFIED', 'P4', 'P3', 'P2', 'P1'])
      .meta({ description: "Recommendation's priority." })
      .exactOptional(),
    recommenderSubtype: z
      .string()
      .meta({
        description:
          'Contains an identifier for a subtype of recommendations produced for the same recommender. Subtype is a function of content and impact, meaning a new subtype might be added when significant changes to `content` or `primary_impact.category` are introduced. See the Recommenders section to see a list of subtypes for a given Recommender. Examples: For recommender = "google.iam.policy.Recommender", recommender_subtype can be one of "REMOVE_ROLE"/"REPLACE_ROLE"',
      })
      .exactOptional(),
    stateInfo: GoogleCloudRecommenderV1beta1RecommendationStateInfoSchema.meta({
      description: 'Information for state. Contains state and metadata.',
    }).exactOptional(),
    xorGroupId: z
      .string()
      .meta({
        description:
          'Corresponds to a mutually exclusive group ID within a recommender. A non-empty ID indicates that the recommendation belongs to a mutually exclusive group. This means that only one recommendation within the group is suggested to be applied.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A recommendation along with a suggested action. E.g., a rightsizing recommendation for an underutilized VM, IAM role recommendations, etc',
  })

export type GoogleCloudRecommenderV1beta1Recommendation = z.infer<
  typeof GoogleCloudRecommenderV1beta1RecommendationSchema
>

export const GoogleCloudRecommenderV1beta1ListRecommendationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be used to request the next page of results. This field is empty if there are no additional results.',
      })
      .exactOptional(),
    recommendations: z
      .array(GoogleCloudRecommenderV1beta1RecommendationSchema)
      .meta({ description: 'The set of recommendations for the `parent` resource.' })
      .exactOptional(),
  })
  .meta({ description: 'Response to the `ListRecommendations` method.' })

export type GoogleCloudRecommenderV1beta1ListRecommendationsResponse = z.infer<
  typeof GoogleCloudRecommenderV1beta1ListRecommendationsResponseSchema
>

export const GoogleCloudRecommenderV1beta1MarkInsightAcceptedRequestSchema = z
  .object({
    etag: z
      .string()
      .meta({ description: 'Required. Fingerprint of the Insight. Provides optimistic locking.' })
      .exactOptional(),
    stateMetadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. State properties user wish to include with this state. Full replace of the current state_metadata.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for the `MarkInsightAccepted` method.' })

export type GoogleCloudRecommenderV1beta1MarkInsightAcceptedRequest = z.infer<
  typeof GoogleCloudRecommenderV1beta1MarkInsightAcceptedRequestSchema
>

export const GoogleCloudRecommenderV1beta1MarkRecommendationClaimedRequestSchema = z
  .object({
    etag: z
      .string()
      .meta({
        description: 'Required. Fingerprint of the Recommendation. Provides optimistic locking.',
      })
      .exactOptional(),
    stateMetadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'State properties to include with this state. Overwrites any existing `state_metadata`. Keys must match the regex `/^a-z0-9{0,62}$/`. Values must match the regex `/^[a-zA-Z0-9_./-]{0,255}$/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for the `MarkRecommendationClaimed` Method.' })

export type GoogleCloudRecommenderV1beta1MarkRecommendationClaimedRequest = z.infer<
  typeof GoogleCloudRecommenderV1beta1MarkRecommendationClaimedRequestSchema
>

export const GoogleCloudRecommenderV1beta1MarkRecommendationDismissedRequestSchema = z
  .object({
    etag: z
      .string()
      .meta({ description: 'Fingerprint of the Recommendation. Provides optimistic locking.' })
      .exactOptional(),
  })
  .meta({ description: 'Request for the `MarkRecommendationDismissed` Method.' })

export type GoogleCloudRecommenderV1beta1MarkRecommendationDismissedRequest = z.infer<
  typeof GoogleCloudRecommenderV1beta1MarkRecommendationDismissedRequestSchema
>

export const GoogleCloudRecommenderV1beta1MarkRecommendationFailedRequestSchema = z
  .object({
    etag: z
      .string()
      .meta({
        description: 'Required. Fingerprint of the Recommendation. Provides optimistic locking.',
      })
      .exactOptional(),
    stateMetadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'State properties to include with this state. Overwrites any existing `state_metadata`. Keys must match the regex `/^a-z0-9{0,62}$/`. Values must match the regex `/^[a-zA-Z0-9_./-]{0,255}$/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for the `MarkRecommendationFailed` Method.' })

export type GoogleCloudRecommenderV1beta1MarkRecommendationFailedRequest = z.infer<
  typeof GoogleCloudRecommenderV1beta1MarkRecommendationFailedRequestSchema
>

export const GoogleCloudRecommenderV1beta1MarkRecommendationSucceededRequestSchema = z
  .object({
    etag: z
      .string()
      .meta({
        description: 'Required. Fingerprint of the Recommendation. Provides optimistic locking.',
      })
      .exactOptional(),
    stateMetadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'State properties to include with this state. Overwrites any existing `state_metadata`. Keys must match the regex `/^a-z0-9{0,62}$/`. Values must match the regex `/^[a-zA-Z0-9_./-]{0,255}$/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for the `MarkRecommendationSucceeded` Method.' })

export type GoogleCloudRecommenderV1beta1MarkRecommendationSucceededRequest = z.infer<
  typeof GoogleCloudRecommenderV1beta1MarkRecommendationSucceededRequestSchema
>

export const GoogleCloudRecommenderV1beta1RecommenderGenerationConfigSchema = z
  .object({
    params: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Parameters for this RecommenderGenerationConfig. These configs can be used by or are applied to all subtypes.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Configuration to customize the generation of recommendations. Eg, customizing the lookback period considered when generating a recommendation.',
  })

export type GoogleCloudRecommenderV1beta1RecommenderGenerationConfig = z.infer<
  typeof GoogleCloudRecommenderV1beta1RecommenderGenerationConfigSchema
>

export const GoogleCloudRecommenderV1beta1RecommenderConfigSchema = z
  .object({
    annotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Allows clients to store small amounts of arbitrary data. Annotations must follow the Kubernetes syntax. The total size of all keys and values combined is limited to 256k. Key can have 2 segments: prefix (optional) and name (required), separated by a slash (/). Prefix must be a DNS subdomain. Name must be 63 characters or less, begin and end with alphanumerics, with dashes (-), underscores (_), dots (.), and alphanumerics between.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'A user-settable field to provide a human-readable name to be used in user interfaces.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Fingerprint of the RecommenderConfig. Provides optimistic locking when updating.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of recommender config. Eg, projects/[PROJECT_NUMBER]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]/config',
      })
      .exactOptional(),
    recommenderGenerationConfig:
      GoogleCloudRecommenderV1beta1RecommenderGenerationConfigSchema.meta({
        description:
          'RecommenderGenerationConfig which configures the Generation of recommendations for this recommender.',
      }).exactOptional(),
    revisionId: z
      .string()
      .meta({
        description:
          'Output only. Immutable. The revision ID of the config. A new revision is committed whenever the config is changed in any way. The format is an 8-character hexadecimal string.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Last time when the config was updated.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for a Recommender.' })

export type GoogleCloudRecommenderV1beta1RecommenderConfig = z.infer<
  typeof GoogleCloudRecommenderV1beta1RecommenderConfigSchema
>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleCloudRecommenderV1beta1RecommendationSchema,
})

export const patchV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudRecommenderV1beta1RecommenderConfigSchema,
  response: GoogleCloudRecommenderV1beta1RecommenderConfigSchema,
})

export const postV1beta1NameMarkAcceptedHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRecommenderV1beta1MarkInsightAcceptedRequestSchema,
  response: GoogleCloudRecommenderV1beta1InsightSchema,
})

export const postV1beta1NameMarkClaimedHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRecommenderV1beta1MarkRecommendationClaimedRequestSchema,
  response: GoogleCloudRecommenderV1beta1RecommendationSchema,
})

export const postV1beta1NameMarkDismissedHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRecommenderV1beta1MarkRecommendationDismissedRequestSchema,
  response: GoogleCloudRecommenderV1beta1RecommendationSchema,
})

export const postV1beta1NameMarkFailedHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRecommenderV1beta1MarkRecommendationFailedRequestSchema,
  response: GoogleCloudRecommenderV1beta1RecommendationSchema,
})

export const postV1beta1NameMarkSucceededHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRecommenderV1beta1MarkRecommendationSucceededRequestSchema,
  response: GoogleCloudRecommenderV1beta1RecommendationSchema,
})

export const getV1beta1ParentInsightsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudRecommenderV1beta1ListInsightsResponseSchema,
})

export const getV1beta1ParentRecommendationsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudRecommenderV1beta1ListRecommendationsResponseSchema,
})
