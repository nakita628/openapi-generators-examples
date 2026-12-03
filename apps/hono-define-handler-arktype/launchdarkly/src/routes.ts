import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AIConfigRepSchema = type({
  key: type('string').describe('The key of the AI Config'),
  name: type('string').describe('The name of the AI Config'),
})

export type AIConfigRep = typeof AIConfigRepSchema.infer

export const ActionIdentifierSchema = type('string')

export type ActionIdentifier = typeof ActionIdentifierSchema.infer

export const ActionSpecifierSchema = type('string')

export type ActionSpecifier = typeof ActionSpecifierSchema.infer

export const AccessDeniedReasonSchema = type({
  'resources?': type('string[]').describe('Resource specifier strings'),
  'notResources?': type('string[]').describe(
    'Targeted resources are the resources NOT in this list. The <code>resources</code> and <code>notActions</code> fields must be empty to use this field.',
  ),
  'actions?': type(ActionSpecifierSchema).array().describe('Actions to perform on a resource'),
  'notActions?': type(ActionSpecifierSchema)
    .array()
    .describe(
      'Targeted actions are the actions NOT in this list. The <code>actions</code> and <code>notResources</code> fields must be empty to use this field.',
    ),
  effect: type("'allow' | 'deny'").describe(
    'Whether this statement should allow or deny actions on the resources.',
  ),
  'role_name?': 'string',
})

export type AccessDeniedReason = typeof AccessDeniedReasonSchema.infer

export const AccessDeniedSchema = type({
  action: ActionIdentifierSchema,
  reason: AccessDeniedReasonSchema,
})

export type AccessDenied = typeof AccessDeniedSchema.infer

export const AccessAllowedReasonSchema = type({
  'resources?': type('string[]').describe('Resource specifier strings'),
  'notResources?': type('string[]').describe(
    'Targeted resources are the resources NOT in this list. The <code>resources</code> and <code>notActions</code> fields must be empty to use this field.',
  ),
  'actions?': type(ActionSpecifierSchema).array().describe('Actions to perform on a resource'),
  'notActions?': type(ActionSpecifierSchema)
    .array()
    .describe(
      'Targeted actions are the actions NOT in this list. The <code>actions</code> and <code>notResources</code> fields must be empty to use this field.',
    ),
  effect: type("'allow' | 'deny'").describe(
    'Whether this statement should allow or deny actions on the resources.',
  ),
  'role_name?': 'string',
})

export type AccessAllowedReason = typeof AccessAllowedReasonSchema.infer

export const AccessAllowedRepSchema = type({
  action: ActionIdentifierSchema,
  reason: AccessAllowedReasonSchema,
})

export type AccessAllowedRep = typeof AccessAllowedRepSchema.infer

export const AccessSchema = type({
  denied: type(AccessDeniedSchema).array(),
  allowed: type(AccessAllowedRepSchema).array(),
})

export type Access = typeof AccessSchema.infer

export const StatementPostSchema = type({
  'resources?': type('string[]').describe('Resource specifier strings'),
  'notResources?': type('string[]').describe(
    'Targeted resources are the resources NOT in this list. The <code>resources</code> field must be empty to use this field.',
  ),
  'actions?': type(ActionSpecifierSchema).array().describe('Actions to perform on a resource'),
  'notActions?': type(ActionSpecifierSchema)
    .array()
    .describe(
      'Targeted actions are the actions NOT in this list. The <code>actions</code> field must be empty to use this field.',
    ),
  effect: type("'allow' | 'deny'").describe(
    'Whether this statement should allow or deny actions on the resources.',
  ),
})

export type StatementPost = typeof StatementPostSchema.infer

export const UnixMillisSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )

export type UnixMillis = typeof UnixMillisSchema.infer

export const AccessTokenPostSchema = type({
  'name?': type('string').describe('A human-friendly name for the access token'),
  'description?': type('string').describe('A description for the access token'),
  'role?': type("'reader' | 'writer' | 'admin'").describe('Base role for the token'),
  'customRoleIds?': type('string[]').describe(
    'A list of custom role IDs to use as access limits for the access token',
  ),
  'inlineRole?': type(StatementPostSchema)
    .array()
    .describe(
      'A JSON array of statements represented as JSON objects with three attributes: effect, resources, actions. May be used in place of a role.',
    ),
  'serviceToken?': type('boolean').describe('Whether the token is a service token'),
  'defaultApiVersion?': type('number.integer').describe('The default API version for this token'),
  'expiry?': UnixMillisSchema.describe(
    'Timestamp of when the access token should expire, as a Unix epoch time in milliseconds. Omit for a token that does not expire.',
  ),
})

export type AccessTokenPost = typeof AccessTokenPostSchema.infer

export const ActionInputSchema = type({
  'instructions?': type('unknown').describe(
    'An array of instructions for the stage. Each object in the array uses the semantic patch format for updating a feature flag.',
  ),
})

export type ActionInput = typeof ActionInputSchema.infer

export const InstructionSchema = type({ '[string]': 'unknown' })

export type Instruction = typeof InstructionSchema.infer

export const InstructionsSchema = type(InstructionSchema).array()

export type Instructions = typeof InstructionsSchema.infer

export const ActionOutputSchema = type({
  kind: type('string').describe('The type of action for this stage'),
  instructions: InstructionsSchema.describe(
    'An array of instructions for the stage. Each object in the array uses the semantic patch format for updating a feature flag.',
  ),
})

export type ActionOutput = typeof ActionOutputSchema.infer

export const VariationSummarySchema = type({
  rules: 'number.integer',
  nullRules: 'number.integer',
  targets: 'number.integer',
  contextTargets: 'number.integer',
  'isFallthrough?': 'boolean',
  'isOff?': 'boolean',
  'rollout?': 'number.integer',
  'bucketBy?': 'string',
})

export type VariationSummary = typeof VariationSummarySchema.infer

export const AllVariationsSummarySchema = type({ '[string]': VariationSummarySchema })

export type AllVariationsSummary = typeof AllVariationsSummarySchema.infer

export const AnalysisConfigInputSchema = type({
  'bayesianThreshold?': type('string').describe(
    'The threshold for the Probability to Beat Baseline (PBBL) and Probability to Be Best (PBB) comparisons for the Bayesian results analysis approach.',
  ),
  'significanceThreshold?': type('string').describe(
    'The significance threshold for the frequentist results analysis approach.',
  ),
  'testDirection?': type('string').describe(
    'The test sided direction for the frequentist results analysis approach.',
  ),
  'multipleComparisonCorrectionMethod?': type("'bonferroni' | 'benjamini-hochberg'").describe(
    'The method to use for multiple comparison correction.',
  ),
  'multipleComparisonCorrectionScope?': type(
    "'variations' | 'variations-and-metrics' | 'metrics'",
  ).describe('The scope of the multiple comparison correction.'),
  'sequentialTestingEnabled?': type('boolean').describe(
    'Whether sequential testing is enabled for Frequentist analysis',
  ),
})

export type AnalysisConfigInput = typeof AnalysisConfigInputSchema.infer

export const AnalysisConfigRepSchema = type({
  'bayesianThreshold?': type('string').describe(
    'The threshold for the Probability to Beat Baseline (PBBL) and Probability to Be Best (PBB) comparisons for the Bayesian results analysis approach.  Value should be between 0-100 inclusive.',
  ),
  'significanceThreshold?': type('string').describe(
    'The significance threshold for the frequentist results analysis approach. Value should be between 0.0-1.0 inclusive.',
  ),
  'testDirection?': type('string').describe(
    'The test sided direction for the frequentist results analysis approach.',
  ),
  'multipleComparisonCorrectionMethod?': type("'bonferroni' | 'benjamini-hochberg'").describe(
    'The method for multiple comparison correction.',
  ),
  'multipleComparisonCorrectionScope?': type(
    "'variations' | 'variations-and-metrics' | 'metrics'",
  ).describe('The scope for multiple comparison correction.'),
  'sequentialTestingEnabled?': type('boolean').describe(
    'Whether sequential testing is enabled for Frequentist analysis',
  ),
})

export type AnalysisConfigRep = typeof AnalysisConfigRepSchema.infer

export const LinkSchema = type({ 'href?': 'string', 'type?': 'string' })

export type Link = typeof LinkSchema.infer

export const FlagListingRepSchema = type({
  name: type('string').describe('The flag name'),
  key: type('string').describe('The flag key'),
  '_links?': type({ '[string]': LinkSchema }),
  '_site?': LinkSchema,
})

export type FlagListingRep = typeof FlagListingRepSchema.infer

export const ApplicationFlagCollectionRepSchema = type({
  'items?': type(FlagListingRepSchema)
    .array()
    .describe('A list of the flags that have been evaluated by the application'),
  'totalCount?': type('number.integer').describe(
    'The number of flags that have been evaluated by the application',
  ),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type ApplicationFlagCollectionRep = typeof ApplicationFlagCollectionRepSchema.infer

export const MemberSummarySchema = type({
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  _id: type('string').describe("The member's ID"),
  'firstName?': type('string').describe("The member's first name"),
  'lastName?': type('string').describe("The member's last name"),
  role: type('string').describe(
    "The member's base role. If the member has no additional roles, this role will be in effect.",
  ),
  email: type('string').describe("The member's email address"),
})

export type MemberSummary = typeof MemberSummarySchema.infer

export const MemberTeamSummaryRepSchema = type({
  customRoleKeys: type('string[]').describe(
    'A list of keys of the custom roles this team has access to',
  ),
  key: type('string').describe('The team key'),
  '_links?': type({ '[string]': LinkSchema }),
  name: type('string').describe('The team name'),
})

export type MemberTeamSummaryRep = typeof MemberTeamSummaryRepSchema.infer

export const ApplicationMaintainerRepSchema = type({
  'member?': MemberSummarySchema.describe('Details on the member who maintains this resource'),
  'team?': MemberTeamSummaryRepSchema.describe('Details on the team that maintains this resource'),
})

export type ApplicationMaintainerRep = typeof ApplicationMaintainerRepSchema.infer

export const ApplicationRepSchema = type({
  'flags?': ApplicationFlagCollectionRepSchema.describe(
    'Details about the flags that have been evaluated by the application',
  ),
  '_access?': AccessSchema.describe(
    'Details on the allowed and denied actions for this application',
  ),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  '_version?': type('number.integer').describe('Version of the application'),
  autoAdded: type('boolean').describe(
    'Whether the application was automatically created because it was included in a context when a LaunchDarkly SDK evaluated a feature flag, or was created through the LaunchDarkly UI or REST API.',
  ),
  'creationDate?': UnixMillisSchema.describe(
    'Timestamp of when the application version was created',
  ),
  'description?': type('string').describe('The application description'),
  key: type('string').describe('The unique identifier of this application'),
  kind: type("'browser' | 'mobile' | 'server'").describe('To distinguish the kind of application'),
  '_maintainer?': ApplicationMaintainerRepSchema.describe(
    'Associated maintainer member or team info for the application',
  ),
  name: type('string').describe('The name of the application'),
})

export type ApplicationRep = typeof ApplicationRepSchema.infer

export const ApplicationCollectionRepSchema = type({
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'items?': type(ApplicationRepSchema).array().describe('A list of applications'),
  'totalCount?': type('number.integer').describe('The number of applications'),
})

export type ApplicationCollectionRep = typeof ApplicationCollectionRepSchema.infer

export const ApplicationVersionRepSchema = type({
  '_access?': AccessSchema.describe(
    'Details on the allowed and denied actions for this application version',
  ),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  '_version?': type('number.integer').describe('Version of the application version'),
  autoAdded: type('boolean').describe(
    'Whether the application version was automatically created, because it was included in a context when a LaunchDarkly SDK evaluated a feature flag, or if the application version was created through the LaunchDarkly UI or REST API. ',
  ),
  'creationDate?': UnixMillisSchema.describe(
    'Timestamp of when the application version was created',
  ),
  key: type('string').describe('The unique identifier of this application version'),
  name: type('string').describe('The name of this version'),
  'supported?': type('boolean').describe(
    'Whether this version is supported. Only applicable if the application <code>kind</code> is <code>mobile</code>.',
  ),
})

export type ApplicationVersionRep = typeof ApplicationVersionRepSchema.infer

export const ApplicationVersionsCollectionRepSchema = type({
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'items?': type(ApplicationVersionRepSchema)
    .array()
    .describe('A list of the versions for this application'),
  'totalCount?': type('number.integer').describe('The number of versions for this application'),
})

export type ApplicationVersionsCollectionRep = typeof ApplicationVersionsCollectionRepSchema.infer

export const ApprovalRequestServiceKindSchema = type('string')

export type ApprovalRequestServiceKind = typeof ApprovalRequestServiceKindSchema.infer

export const ReviewResponseSchema = type({
  _id: type('string').describe('The approval request ID'),
  kind: type("'approve' | 'decline' | 'comment'").describe('The type of review action to take'),
  'creationDate?': UnixMillisSchema.describe('Timestamp of when the request was created'),
  'comment?': type('string').describe('A comment describing the approval response'),
  'memberId?': type('string').describe('ID of account member that reviewed request'),
  'serviceTokenId?': type('string').describe('ID of account service token that reviewed request'),
})

export type ReviewResponse = typeof ReviewResponseSchema.infer

export const ConflictSchema = type({
  'instruction?': InstructionSchema.describe(
    'Instruction in semantic patch format to be applied to the feature flag',
  ),
  'reason?': type('string').describe('Reason why the conflict exists'),
})

export type Conflict = typeof ConflictSchema.infer

export const IntegrationStatusSchema = type({ display: 'string', value: 'string' })

export type IntegrationStatus = typeof IntegrationStatusSchema.infer

export const IntegrationMetadataSchema = type({
  externalId: 'string',
  externalStatus: IntegrationStatusSchema,
  externalUrl: 'string',
  lastChecked: UnixMillisSchema,
})

export type IntegrationMetadata = typeof IntegrationMetadataSchema.infer

export const CopiedFromEnvSchema = type({
  key: type('string').describe('Key of feature flag copied'),
  'version?': type('number.integer').describe('Version of feature flag copied'),
})

export type CopiedFromEnv = typeof CopiedFromEnvSchema.infer

export const CustomWorkflowStageMetaSchema = type({
  'index?': type('number.integer').describe('The zero-based index of the workflow stage'),
  'name?': type('string').describe('The name of the workflow stage'),
})

export type CustomWorkflowStageMeta = typeof CustomWorkflowStageMetaSchema.infer

export const CustomWorkflowMetaSchema = type({
  'name?': type('string').describe(
    'The name of the workflow stage that required this approval request',
  ),
  'stage?': CustomWorkflowStageMetaSchema.describe(
    'Details on the stage of the workflow where this approval request is required',
  ),
})

export type CustomWorkflowMeta = typeof CustomWorkflowMetaSchema.infer

export const ApprovalSettingsSchema = type({
  required: type('boolean').describe('If approvals are required for this environment'),
  bypassApprovalsForPendingChanges: type('boolean').describe(
    'Whether to skip approvals for pending changes',
  ),
  minNumApprovals: type('number.integer').describe(
    'Sets the amount of approvals required before a member can apply a change. The minimum is one and the maximum is five.',
  ),
  canReviewOwnRequest: type('boolean').describe(
    'Allow someone who makes an approval request to apply their own change',
  ),
  canApplyDeclinedChanges: type('boolean').describe(
    'Allow applying the change as long as at least one person has approved',
  ),
  'autoApplyApprovedChanges?': type('boolean').describe(
    'Automatically apply changes that have been approved by all reviewers. This field is only applicable for approval services other than LaunchDarkly.',
  ),
  serviceKind: type('string').describe('Which service to use for managing approvals'),
  serviceConfig: type({ '[string]': 'unknown' }),
  requiredApprovalTags: type('string[]').describe(
    'Require approval only on flags with the provided tags. Otherwise all flags will require approval.',
  ),
  'serviceKindConfigurationId?': type('string').describe(
    'Optional field for integration configuration ID of a custom approval integration. This is an Enterprise-only feature.',
  ),
})

export type ApprovalSettings = typeof ApprovalSettingsSchema.infer

export const ApprovalRequestResponseSchema = type({
  _id: type('string').describe('The ID of this approval request'),
  _version: type('number.integer').describe('Version of the approval request'),
  creationDate: UnixMillisSchema.describe('Timestamp of when the approval request was created'),
  serviceKind: ApprovalRequestServiceKindSchema.describe(
    'The approval service for this request. May be LaunchDarkly or an external approval service, such as ServiceNow or JIRA.',
  ),
  'requestorId?': type('string').describe('The ID of the member who requested the approval'),
  'description?': type('string').describe('A human-friendly name for the approval request'),
  reviewStatus: type("'approved' | 'declined' | 'pending'").describe(
    'Current status of the review of this approval request',
  ),
  allReviews: type(ReviewResponseSchema)
    .array()
    .describe('An array of individual reviews of this approval request'),
  notifyMemberIds: type('string[]').describe(
    'An array of member IDs. These members are notified to review the approval request.',
  ),
  'notifyTeamKeys?': type('string[]').describe(
    'An array of team keys, if teams were specified when the approval request was created. The members of these teams are listed in <code>notifyMemberIds</code>, resolved when the request was made. Team membership may have changed since then.',
  ),
  'appliedDate?': UnixMillisSchema.describe('Timestamp of when the approval request was applied'),
  'appliedByMemberId?': type('string').describe(
    'The member ID of the member who applied the approval request',
  ),
  'appliedByServiceTokenId?': type('string').describe(
    'The service token ID of the service token which applied the approval request',
  ),
  status: type("'pending' | 'completed' | 'failed' | 'scheduled'").describe(
    'Current status of the approval request',
  ),
  instructions: InstructionsSchema.describe(
    'List of instructions in semantic patch format to be applied to the feature flag',
  ),
  conflicts: type(ConflictSchema).array().describe('Details on any conflicting approval requests'),
  _links: type({ '[string]': 'unknown' }).describe(
    'The location and content type of related resources',
  ),
  'executionDate?': UnixMillisSchema.describe('Timestamp for when instructions will be executed'),
  'operatingOnId?': type('string').describe('ID of scheduled change to edit or delete'),
  'integrationMetadata?': IntegrationMetadataSchema.describe(
    'Details about the object in an external service corresponding to this approval request, such as a ServiceNow change request or a JIRA ticket, if an external approval service is being used',
  ),
  'source?': CopiedFromEnvSchema.describe('Details about the source feature flag, if copied'),
  'customWorkflowMetadata?': CustomWorkflowMetaSchema.describe(
    'Details about the custom workflow, if this approval request is part of a custom workflow',
  ),
  'resourceId?': type('string').describe('String representation of a resource'),
  'approvalSettings?': ApprovalSettingsSchema.describe('The settings for this approval'),
})

export type ApprovalRequestResponse = typeof ApprovalRequestResponseSchema.infer

export const HeaderItemsSchema = type({ 'name?': 'string', 'value?': 'string' })

export type HeaderItems = typeof HeaderItemsSchema.infer

export const HMACSignatureSchema = type({
  'headerName?': 'string',
  'hmacSecretFormVariableKey?': 'string',
})

export type HMACSignature = typeof HMACSignatureSchema.infer

export const EndpointSchema = type({
  'headers?': type(HeaderItemsSchema).array(),
  'hmacSignature?': HMACSignatureSchema,
  'method?': 'string',
  'url?': 'string',
})

export type Endpoint = typeof EndpointSchema.infer

export const DynamicOptionFiltersItemsSchema = type({
  'attribute?': 'string',
  'variableKey?': 'string',
})

export type DynamicOptionFiltersItems = typeof DynamicOptionFiltersItemsSchema.infer

export const OptionsArraySchema = type({ 'label?': 'string', 'value?': 'string' })

export type OptionsArray = typeof OptionsArraySchema.infer

export const DynamicOptionsParserSchema = type({
  'optionsItems?': OptionsArraySchema,
  'optionsPath?': 'string',
})

export type DynamicOptionsParser = typeof DynamicOptionsParserSchema.infer

export const DynamicOptionsSourceSchema = type({ 'key?': 'string', 'type?': 'string' })

export type DynamicOptionsSource = typeof DynamicOptionsSourceSchema.infer

export const DynamicOptionsSchema = type({
  'allowUnknownValue?': 'boolean',
  'endpoint?': EndpointSchema,
  'filters?': type(DynamicOptionFiltersItemsSchema).array(),
  'parser?': DynamicOptionsParserSchema,
  'source?': DynamicOptionsSourceSchema,
})

export type DynamicOptions = typeof DynamicOptionsSchema.infer

export const FormVariableSchema = type({
  'key?': 'string',
  'name?': 'string',
  'type?': 'string',
  'description?': 'string',
  'placeholder?': 'string',
  'isOptional?': 'boolean',
  'defaultValue?': 'unknown',
  'allowedValues?': 'string[]',
  'dynamicOptions?': DynamicOptionsSchema,
})

export type FormVariable = typeof FormVariableSchema.infer

export const ApprovalsCapabilityConfigSchema = type({
  'additionalFormVariables?': type(FormVariableSchema)
    .array()
    .describe('The additional form variables for the approvals capability'),
})

export type ApprovalsCapabilityConfig = typeof ApprovalsCapabilityConfigSchema.infer

export const AssignedToRepSchema = type({
  'membersCount?': type('number.integer').describe(
    'The number of individual members this role is assigned to',
  ),
  'teamsCount?': type('number.integer').describe('The number of teams this role is assigned to'),
})

export type AssignedToRep = typeof AssignedToRepSchema.infer

export const AssignmentDataSourceInputSchema = type({
  key: type('string').describe('The key of the assignment data source to use for this iteration'),
  'experimentId?': type('string').describe(
    'The experiment identifier in the assignment data source. You can omit this while the experiment is a draft, but it must be set before you start the experiment.',
  ),
  'startTime?': UnixMillisSchema.describe(
    'The start of the assignment data window, in Unix milliseconds',
  ),
  'endTime?': UnixMillisSchema.describe(
    'The end of the assignment data window, in Unix milliseconds',
  ),
})

export type AssignmentDataSourceInput = typeof AssignmentDataSourceInputSchema.infer

export const EnvironmentSummarySchema = type({
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  key: type('string').describe('A project-unique key for the environment'),
  name: type('string').describe('A human-friendly name for the environment'),
  color: type('string').describe('The color used to indicate this environment in the UI'),
})

export type EnvironmentSummary = typeof EnvironmentSummarySchema.infer

export const PipelineReleaseStrategySchema = type('string')

export type PipelineReleaseStrategy = typeof PipelineReleaseStrategySchema.infer

export const PipelineReleaseGuardianConfigurationSchema = type({
  monitoringWindowMilliseconds: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The monitoring window in milliseconds'),
  rolloutWeight: type('number.integer').describe('The rollout weight percentage'),
  rollbackOnRegression: type('boolean').describe('Whether or not to roll back on regression'),
  'randomizationUnit?': type('string').describe('The randomization unit for the measured rollout'),
})

export type PipelineReleaseGuardianConfiguration =
  typeof PipelineReleaseGuardianConfigurationSchema.infer

export const AudienceConfigurationSchema = type({
  releaseStrategy: PipelineReleaseStrategySchema.describe('The release strategy'),
  requireApproval: type('boolean').describe('Whether or not the audience requires approval'),
  'notifyMemberIds?': type('string[]').describe(
    'An array of member IDs. These members are notified to review the approval request.',
  ),
  'notifyTeamKeys?': type('string[]').describe(
    'An array of team keys. The members of these teams are notified to review the approval request.',
  ),
  'releaseGuardianConfiguration?': PipelineReleaseGuardianConfigurationSchema.describe(
    'The configuration for the release guardian.',
  ),
})

export type AudienceConfiguration = typeof AudienceConfigurationSchema.infer

export const AudienceSchema = type({
  'environment?': EnvironmentSummarySchema.describe(
    'Details about the environment. When the environment has been deleted, this field is omitted.',
  ),
  name: type('string').describe('The release phase name'),
  'configuration?': AudienceConfigurationSchema.describe(
    "The configuration for the audience's rollout.",
  ),
  'segmentKeys?': type('string[]').describe('A list of segment keys'),
})

export type Audience = typeof AudienceSchema.infer

export const AudiencePostSchema = type({
  environmentKey: type('string').describe('A project-unique key for the environment.'),
  name: type('string').describe('The audience name'),
  'segmentKeys?': type('string[]').describe('Segments targeted by this audience.'),
  'configuration?': AudienceConfigurationSchema.describe(
    "The configuration for the audience's rollout.",
  ),
})

export type AudiencePost = typeof AudiencePostSchema.infer

export const AudienceStatusSchema = type('string')

export type AudienceStatus = typeof AudienceStatusSchema.infer

export const AudiencesSchema = type(AudienceSchema).array()

export type Audiences = typeof AudiencesSchema.infer

export const ResourceAccessSchema = type({
  'action?': ActionIdentifierSchema,
  'resource?': 'string',
})

export type ResourceAccess = typeof ResourceAccessSchema.infer

export const ResourceKindSchema = type('string')

export type ResourceKind = typeof ResourceKindSchema.infer

export const RelatedFlagSchema = type({ key: 'string' })

export type RelatedFlag = typeof RelatedFlagSchema.infer

export const RelatedExperimentSchema = type({ key: 'string' })

export type RelatedExperiment = typeof RelatedExperimentSchema.infer

export const RelatedAIConfigSchema = type({ key: 'string' })

export type RelatedAIConfig = typeof RelatedAIConfigSchema.infer

export const SubjectDataRepSchema = type({
  '_links?': type({ '[string]': LinkSchema }),
  'name?': type('string').describe("The subject's name"),
  'avatarUrl?': type('string').describe("The subject's avatar"),
})

export type SubjectDataRep = typeof SubjectDataRepSchema.infer

export const MemberDataRepSchema = type({
  '_links?': type({ '[string]': LinkSchema }),
  '_id?': type('string').describe('The member ID'),
  'email?': type('string').describe('The member email'),
  'firstName?': type('string').describe('The member first name'),
  'lastName?': type('string').describe('The member last name'),
})

export type MemberDataRep = typeof MemberDataRepSchema.infer

export const TokenSummarySchema = type({
  '_links?': type({ '[string]': LinkSchema }),
  '_id?': 'string',
  'name?': type('string').describe('The name of the token'),
  'ending?': type('string').describe('The last few characters of the token'),
  'serviceToken?': type('boolean').describe('Whether this is a service token'),
})

export type TokenSummary = typeof TokenSummarySchema.infer

export const AuthorizedAppDataRepSchema = type({
  '_links?': type({ '[string]': LinkSchema }),
  '_id?': type('string').describe('The ID of the authorized application'),
  'isScim?': type('boolean').describe('Whether the application is authorized through SCIM'),
  'name?': type('string').describe('The authorized application name'),
  'iconUrl?': type('string').describe('The icon for this authorized application, if it has one'),
  'maintainerName?': type('string').describe(
    'The name of the maintainer for this authorized application',
  ),
  'isAgent?': type('boolean').describe(
    'Whether this application acted on behalf of the member in this entry. When true, the member and the application are co-authors of the change rather than the member acting alone. Omitted for applications that act on their own.',
  ),
})

export type AuthorizedAppDataRep = typeof AuthorizedAppDataRepSchema.infer

export const TargetResourceRepSchema = type({
  '_links?': type({ '[string]': LinkSchema }),
  'name?': type('string').describe('The name of the resource'),
  'resources?': type('string[]').describe('The resource specifier'),
})

export type TargetResourceRep = typeof TargetResourceRepSchema.infer

export const ParentResourceRepSchema = type({
  '_links?': type({ '[string]': LinkSchema }),
  'name?': type('string').describe('The name of the parent resource'),
  'resource?': type('string').describe("The parent's resource specifier"),
})

export type ParentResourceRep = typeof ParentResourceRepSchema.infer

export const AuditLogEntryListingRepSchema = type({
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  _id: type('string').describe('The ID of the audit log entry'),
  _accountId: type('string').describe(
    'The ID of the account to which this audit log entry belongs',
  ),
  date: UnixMillisSchema.describe('Timestamp of the audit log entry'),
  accesses: type(ResourceAccessSchema)
    .array()
    .describe('Details on the actions performed and resources acted on in this audit log entry'),
  kind: ResourceKindSchema.describe('The type of resource this audit log entry refers to'),
  name: type('string').describe('The name of the resource this audit log entry refers to'),
  description: type('string').describe('Description of the change recorded in the audit log entry'),
  shortDescription: type('string').describe(
    'Shorter version of the change recorded in the audit log entry',
  ),
  'comment?': type('string').describe('Optional comment for the audit log entry'),
  'relatedFlag?': RelatedFlagSchema.describe(
    'Flag that this audit log entry updated as a side effect',
  ),
  'relatedExperiment?': RelatedExperimentSchema.describe(
    'Experiment that this audit log entry was updated as a side effect of',
  ),
  'relatedAIConfig?': RelatedAIConfigSchema.describe(
    'AgentControl config that this audit log entry updated as a side effect',
  ),
  'subject?': SubjectDataRepSchema.describe(
    'Details of the subject who initiated the action described in the audit log entry',
  ),
  'member?': MemberDataRepSchema.describe(
    'Details of the member who initiated the action described in the audit log entry',
  ),
  'token?': TokenSummarySchema.describe(
    'Details of the access token that initiated the action described in the audit log entry',
  ),
  'app?': AuthorizedAppDataRepSchema.describe(
    'Details of the authorized application that initiated the action described in the audit log entry',
  ),
  'titleVerb?': type('string').describe('The action and resource recorded in this audit log entry'),
  'title?': type('string').describe(
    'A description of what occurred, in the format <code>member</code> <code>titleVerb</code> <code>target</code>',
  ),
  'target?': TargetResourceRepSchema.describe(
    'Details of the resource acted upon in this audit log entry',
  ),
  'parent?': ParentResourceRepSchema,
})

export type AuditLogEntryListingRep = typeof AuditLogEntryListingRepSchema.infer

export const AuditLogEntryListingRepCollectionSchema = type({
  items: type(AuditLogEntryListingRepSchema).array().describe('An array of audit log entries'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type AuditLogEntryListingRepCollection = typeof AuditLogEntryListingRepCollectionSchema.infer

export const AuditLogEntryRepSchema = type({
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  _id: type('string').describe('The ID of the audit log entry'),
  _accountId: type('string').describe(
    'The ID of the account to which this audit log entry belongs',
  ),
  date: UnixMillisSchema.describe('Timestamp of the audit log entry'),
  accesses: type(ResourceAccessSchema)
    .array()
    .describe('Details on the actions performed and resources acted on in this audit log entry'),
  kind: ResourceKindSchema.describe('The type of resource this audit log entry refers to'),
  name: type('string').describe('The name of the resource this audit log entry refers to'),
  description: type('string').describe('Description of the change recorded in the audit log entry'),
  shortDescription: type('string').describe(
    'Shorter version of the change recorded in the audit log entry',
  ),
  'comment?': type('string').describe('Optional comment for the audit log entry'),
  'relatedFlag?': RelatedFlagSchema.describe(
    'Flag that this audit log entry updated as a side effect',
  ),
  'relatedExperiment?': RelatedExperimentSchema.describe(
    'Experiment that this audit log entry was updated as a side effect of',
  ),
  'relatedAIConfig?': RelatedAIConfigSchema.describe(
    'AgentControl config that this audit log entry updated as a side effect',
  ),
  'subject?': SubjectDataRepSchema.describe(
    'Details of the subject who initiated the action described in the audit log entry',
  ),
  'member?': MemberDataRepSchema.describe(
    'Details of the member who initiated the action described in the audit log entry',
  ),
  'token?': TokenSummarySchema.describe(
    'Details of the access token that initiated the action described in the audit log entry',
  ),
  'app?': AuthorizedAppDataRepSchema.describe(
    'Details of the authorized application that initiated the action described in the audit log entry',
  ),
  'titleVerb?': type('string').describe('The action and resource recorded in this audit log entry'),
  'title?': type('string').describe(
    'A description of what occurred, in the format <code>member</code> <code>titleVerb</code> <code>target</code>',
  ),
  'target?': TargetResourceRepSchema.describe(
    'Details of the resource acted upon in this audit log entry',
  ),
  'parent?': ParentResourceRepSchema,
  'delta?': type('unknown').describe(
    'If the audit log entry has been updated, this is the JSON patch body that was used in the request to update the entity',
  ),
  'triggerBody?': type('unknown').describe(
    'A JSON representation of the external trigger for this audit log entry, if any',
  ),
  'merge?': type('unknown').describe(
    'A JSON representation of the merge information for this audit log entry, if any',
  ),
  'previousVersion?': type('unknown').describe(
    'If the audit log entry has been updated, this is a JSON representation of the previous version of the entity',
  ),
  'currentVersion?': type('unknown').describe(
    'If the audit log entry has been updated, this is a JSON representation of the current version of the entity',
  ),
  'subentries?': type(AuditLogEntryListingRepSchema).array(),
})

export type AuditLogEntryRep = typeof AuditLogEntryRepSchema.infer

export const StatementPostListSchema = type(StatementPostSchema).array()

export type StatementPostList = typeof StatementPostListSchema.infer

export const AuditLogEventsHookCapabilityConfigPostSchema = type({
  'statements?': StatementPostListSchema.describe(
    'The set of resources you wish to subscribe to audit log notifications for.',
  ),
})

export type AuditLogEventsHookCapabilityConfigPost =
  typeof AuditLogEventsHookCapabilityConfigPostSchema.infer

export const StatementSchema = type({
  'resources?': type('string[]').describe('Resource specifier strings'),
  'notResources?': type('string[]').describe(
    'Targeted resources are the resources NOT in this list. The <code>resources</code> and <code>notActions</code> fields must be empty to use this field.',
  ),
  'actions?': type(ActionSpecifierSchema).array().describe('Actions to perform on a resource'),
  'notActions?': type(ActionSpecifierSchema)
    .array()
    .describe(
      'Targeted actions are the actions NOT in this list. The <code>actions</code> and <code>notResources</code> fields must be empty to use this field.',
    ),
  effect: type("'allow' | 'deny'").describe(
    'Whether this statement should allow or deny actions on the resources.',
  ),
})

export type Statement = typeof StatementSchema.infer

export const AuditLogEventsHookCapabilityConfigRepSchema = type({
  'statements?': type(StatementSchema)
    .array()
    .describe('The set of resources you wish to subscribe to audit log notifications for.'),
})

export type AuditLogEventsHookCapabilityConfigRep =
  typeof AuditLogEventsHookCapabilityConfigRepSchema.infer

export const BigSegmentStoreIntegrationLinksSchema = type({
  self: LinkSchema,
  parent: LinkSchema,
  project: LinkSchema,
  environment: LinkSchema,
})

export type BigSegmentStoreIntegrationLinks = typeof BigSegmentStoreIntegrationLinksSchema.infer

export const FormVariableConfigSchema = type({ '[string]': 'unknown' })

export type FormVariableConfig = typeof FormVariableConfigSchema.infer

export const StoreIntegrationErrorSchema = type({
  'statusCode?': 'number.integer',
  'message?': 'string',
  'timestamp?': UnixMillisSchema,
})

export type StoreIntegrationError = typeof StoreIntegrationErrorSchema.infer

export const BigSegmentStoreStatusSchema = type({
  'available?': type('boolean').describe(
    'Whether the persistent store integration is fully synchronized with the LaunchDarkly environment, and the <code>lastSync</code> occurred within a few minutes',
  ),
  'potentiallyStale?': type('boolean').describe(
    'Whether the persistent store integration may not be fully synchronized with the LaunchDarkly environment. <code>true</code> if the integration could be stale.',
  ),
  'lastSync?': UnixMillisSchema.describe(
    'Timestamp of when the most recent successful sync occurred between the persistent store integration and the LaunchDarkly environment.',
  ),
  'lastError?': UnixMillisSchema.describe(
    'Timestamp of when the most recent synchronization error occurred, if any',
  ),
  'errors?': type(StoreIntegrationErrorSchema).array(),
})

export type BigSegmentStoreStatus = typeof BigSegmentStoreStatusSchema.infer

export const BigSegmentStoreIntegrationSchema = type({
  _links: BigSegmentStoreIntegrationLinksSchema.describe(
    'The location and content type of related resources',
  ),
  _id: type('string').describe('The integration ID'),
  integrationKey: type("'redis' | 'dynamodb'").describe('The integration key'),
  projectKey: type('string').describe('The project key'),
  environmentKey: type('string').describe('The environment key'),
  config: FormVariableConfigSchema.describe(
    'The delivery configuration for the given integration provider. Only included when requesting a single integration by ID. Refer to the <code>formVariables</code> field in the corresponding <code>manifest.json</code> for a full list of fields for each integration.',
  ),
  on: type('boolean').describe('Whether the configuration is turned on'),
  tags: type('string[]').describe('List of tags for this configuration'),
  name: type('string').describe('Name of the configuration'),
  version: type('number.integer').describe('Version of the current configuration'),
  '_access?': AccessSchema.describe(
    'Details on the allowed and denied actions for this configuration',
  ),
  _status: BigSegmentStoreStatusSchema.describe(
    'Details on the connection status of the persistent store integration',
  ),
})

export type BigSegmentStoreIntegration = typeof BigSegmentStoreIntegrationSchema.infer

export const BigSegmentStoreIntegrationCollectionLinksSchema = type({
  self: LinkSchema,
  'parent?': LinkSchema,
})

export type BigSegmentStoreIntegrationCollectionLinks =
  typeof BigSegmentStoreIntegrationCollectionLinksSchema.infer

export const BigSegmentStoreIntegrationCollectionSchema = type({
  _links: BigSegmentStoreIntegrationCollectionLinksSchema.describe(
    'The location and content type of related resources',
  ),
  items: type(BigSegmentStoreIntegrationSchema)
    .array()
    .describe('An array of persistent store integration configurations'),
})

export type BigSegmentStoreIntegrationCollection =
  typeof BigSegmentStoreIntegrationCollectionSchema.infer

export const BigSegmentTargetSchema = type({
  userKey: type('string').describe('The target key'),
  included: type('boolean').describe(
    'Indicates whether the target is included.<br />Included targets are always segment members, regardless of segment rules.',
  ),
  excluded: type('boolean').describe(
    'Indicates whether the target is excluded.<br />Segment rules bypass excluded targets, so they will never be included based on rules. Excluded targets may still be included explicitly.',
  ),
})

export type BigSegmentTarget = typeof BigSegmentTargetSchema.infer

export const BooleanDefaultsSchema = type({
  'trueDisplayName?': type('string').describe(
    'The display name for the true variation, displayed in the LaunchDarkly user interface',
  ),
  'falseDisplayName?': type('string').describe(
    'The display name for the false variation, displayed in the LaunchDarkly user interface',
  ),
  'trueDescription?': type('string').describe('The description for the true variation'),
  'falseDescription?': type('string').describe('The description for the false variation'),
  'onVariation?': type('number.integer').describe(
    "The variation index of the flag variation to use for the default targeting behavior when a flag's targeting is on and the target did not match any rules",
  ),
  'offVariation?': type('number.integer').describe(
    "The variation index of the flag variation to use for the default targeting behavior when a flag's targeting is off",
  ),
})

export type BooleanDefaults = typeof BooleanDefaultsSchema.infer

export const BooleanFlagDefaultsSchema = type({
  trueDisplayName: type('string').describe(
    'The display name for the true variation, displayed in the LaunchDarkly user interface',
  ),
  falseDisplayName: type('string').describe(
    'The display name for the false variation, displayed in the LaunchDarkly user interface',
  ),
  trueDescription: type('string').describe('The description for the true variation'),
  falseDescription: type('string').describe('The description for the false variation'),
  onVariation: type('number.integer').describe(
    "The variation index of the flag variation to use for the default targeting behavior when a flag's targeting is on and the target did not match any rules",
  ),
  offVariation: type('number.integer').describe(
    "The variation index of the flag variation to use for the default targeting behavior when a flag's targeting is off",
  ),
})

export type BooleanFlagDefaults = typeof BooleanFlagDefaultsSchema.infer

export const HunkRepSchema = type({
  startingLineNumber: type('number.integer').describe(
    'Line number of beginning of code reference hunk',
  ),
  'lines?': type('string').describe(
    'Contextual lines of code that include the referenced feature flag',
  ),
  'projKey?': type('string').describe('The project key'),
  'flagKey?': type('string').describe('The feature flag key'),
  'aliases?': type('string[]').describe('An array of flag key aliases'),
})

export type HunkRep = typeof HunkRepSchema.infer

export const ReferenceRepSchema = type({
  path: type('string').describe('File path of the reference'),
  'hint?': type('string').describe('Programming language used in the file'),
  hunks: type(HunkRepSchema).array(),
})

export type ReferenceRep = typeof ReferenceRepSchema.infer

export const BranchRepSchema = type({
  name: type('string').describe('The branch name'),
  head: type('string').describe('An ID representing the branch HEAD. For example, a commit SHA.'),
  'updateSequenceId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An optional ID used to prevent older data from overwriting newer data'),
  syncTime: UnixMillisSchema.describe('A timestamp indicating when the branch was last synced'),
  'references?': type(ReferenceRepSchema)
    .array()
    .describe('An array of flag references found on the branch'),
  _links: type({ '[string]': 'unknown' }).describe(
    'The location and content type of related resources',
  ),
})

export type BranchRep = typeof BranchRepSchema.infer

export const BranchCollectionRepSchema = type({
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  items: type(BranchRepSchema).array().describe('An array of branches'),
})

export type BranchCollectionRep = typeof BranchCollectionRepSchema.infer

export const BulkEditMembersRepSchema = type({
  'members?': type('string[]').describe(
    'A list of members IDs of the members who were successfully updated.',
  ),
  'errors?': type(type({ '[string]': 'string' }))
    .array()
    .describe('A list of member IDs and errors for the members whose updates failed.'),
})

export type BulkEditMembersRep = typeof BulkEditMembersRepSchema.infer

export const BulkEditTeamsRepSchema = type({
  'memberIDs?': type('string[]').describe(
    'A list of member IDs of the members who were added to the teams.',
  ),
  'teamKeys?': type('string[]').describe(
    'A list of team keys of the teams that were successfully updated.',
  ),
  'errors?': type(type({ '[string]': 'string' }))
    .array()
    .describe('A list of team keys and errors for the teams whose updates failed.'),
})

export type BulkEditTeamsRep = typeof BulkEditTeamsRepSchema.infer

export const CallerIdentityRepSchema = type({
  'accountId?': 'string',
  'environmentId?': 'string',
  'projectId?': 'string',
  'environmentName?': 'string',
  'projectName?': 'string',
  'authKind?': 'string',
  'tokenKind?': 'string',
  'clientId?': 'string',
  'clientName?': type('string').describe(
    "The registered name of the OAuth client the access token was issued to. Only present for OAuth access tokens, and omitted when the client's name can't be resolved.",
  ),
  'audience?': type('string[]').describe(
    'The resources (RFC 8707) the OAuth access token was issued for. Only present for OAuth access tokens issued for a specific resource.',
  ),
  'expiresAt?': UnixMillisSchema.describe(
    'When the OAuth access token expires. Only present for OAuth access tokens.',
  ),
  'tokenName?': 'string',
  'tokenId?': 'string',
  'memberId?': 'string',
  'serviceToken?': 'boolean',
  'scopes?': 'string[]',
})

export type CallerIdentityRep = typeof CallerIdentityRepSchema.infer

export const CapabilityConfigPostSchema = type({
  'approvals?': ApprovalsCapabilityConfigSchema.describe(
    'The approvals capability configuration for this integration',
  ),
  'auditLogEventsHook?': AuditLogEventsHookCapabilityConfigPostSchema.describe(
    'The audit log events hook capability configuration for the integration',
  ),
})

export type CapabilityConfigPost = typeof CapabilityConfigPostSchema.infer

export const CapabilityConfigRepSchema = type({
  'approvals?': ApprovalsCapabilityConfigSchema.describe(
    'The approvals capability configuration for this integration',
  ),
  'auditLogEventsHook?': AuditLogEventsHookCapabilityConfigRepSchema.describe(
    'The audit log events hook capability configuration for the integration',
  ),
})

export type CapabilityConfigRep = typeof CapabilityConfigRepSchema.infer

export const OperatorSchema = type('string')

export type Operator = typeof OperatorSchema.infer

export const ClauseSchema = type({
  '_id?': 'string',
  attribute: 'string',
  op: OperatorSchema,
  values: 'unknown[]',
  'contextKind?': 'string',
  negate: 'boolean',
})

export type Clause = typeof ClauseSchema.infer

export const ClientSchema = type({
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  name: type('string').describe('Client name'),
  'description?': type('string').describe('Client description'),
  _accountId: type('string').describe('The account ID the client is registered under'),
  _clientId: type('string').describe("The client's unique ID"),
  '_clientSecret?': type('string').describe(
    'The client secret. This will only be shown upon creation.',
  ),
  redirectUri: type('string').describe("The client's redirect URI"),
  _creationDate: UnixMillisSchema.describe('Timestamp of client creation date'),
})

export type Client = typeof ClientSchema.infer

export const ClientCollectionSchema = type({
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  items: type(ClientSchema).array().describe('List of client objects'),
})

export type ClientCollection = typeof ClientCollectionSchema.infer

export const ClientSideAvailabilitySchema = type({
  'usingMobileKey?': 'boolean',
  'usingEnvironmentId?': 'boolean',
})

export type ClientSideAvailability = typeof ClientSideAvailabilitySchema.infer

export const ClientSideAvailabilityPostSchema = type({
  usingEnvironmentId: type('boolean').describe(
    'Whether to enable availability for client-side SDKs. Defaults to <code>false</code>.',
  ),
  usingMobileKey: type('boolean').describe(
    'Whether to enable availability for mobile SDKs. Defaults to <code>true</code>.',
  ),
})

export type ClientSideAvailabilityPost = typeof ClientSideAvailabilityPostSchema.infer

export const CompletedBySchema = type({
  'member?': MemberSummarySchema.describe(
    'The LaunchDarkly member who marked this phase as complete',
  ),
  'token?': TokenSummarySchema.describe('The service token used to mark this phase as complete'),
})

export type CompletedBy = typeof CompletedBySchema.infer

export const ScheduleKindSchema = type('string')

export type ScheduleKind = typeof ScheduleKindSchema.infer

export const DurationUnitSchema = type('string')

export type DurationUnit = typeof DurationUnitSchema.infer

export const ConditionKindSchema = type('string')

export type ConditionKind = typeof ConditionKindSchema.infer

export const ConditionInputSchema = type({
  'scheduleKind?': ScheduleKindSchema.describe(
    'Whether the scheduled execution of the workflow stage is relative or absolute. If relative, the <code>waitDuration</code> and <code>waitDurationUnit</code> specify when the execution occurs. If absolute, the <code>executionDate</code> specifies when the execution occurs.',
  ),
  'executionDate?': UnixMillisSchema.describe(
    'For workflow stages whose scheduled execution is absolute, the time, in Unix milliseconds, when the stage should start.',
  ),
  'waitDuration?': type('number.integer').describe(
    'For workflow stages whose scheduled execution is relative, how far in the future the stage should start.',
  ),
  'waitDurationUnit?': DurationUnitSchema.describe(
    'For workflow stages whose scheduled execution is relative, the unit of measure for the <code>waitDuration</code>.',
  ),
  'executeNow?': type('boolean').describe(
    'Whether the workflow stage should be executed immediately',
  ),
  'description?': type('string').describe('A description of the approval required for this stage'),
  'notifyMemberIds?': type('string[]').describe(
    'A list of member IDs for the members to request approval from for this stage',
  ),
  'notifyTeamKeys?': type('string[]').describe(
    'A list of team keys for the teams to request approval from for this stage',
  ),
  'integrationConfig?': FormVariableConfigSchema.describe(
    'Additional approval request fields for third-party integration approval systems. If you are using a third-party integration to manage approval requests, these additional fields will be described in the <code>manifest.json</code> for that integration, at https://github.com/launchdarkly/integration-framework.',
  ),
  'kind?': ConditionKindSchema.describe(
    'The type of condition to meet before executing this stage of the workflow. Use <code>schedule</code> to schedule a workflow stage. Use <code>ld-approval</code> to add an approval request to a workflow stage.',
  ),
})

export type ConditionInput = typeof ConditionInputSchema.infer

export const ExecutionOutputSchema = type({
  status: type('string').describe('The status of the execution of this workflow stage'),
  'stopDate?': UnixMillisSchema.describe('Timestamp of when the workflow was completed.'),
})

export type ExecutionOutput = typeof ExecutionOutputSchema.infer

export const ReviewOutputSchema = type({
  _id: 'string',
  kind: 'string',
  'creationDate?': UnixMillisSchema,
  'comment?': 'string',
  'memberId?': 'string',
  'serviceTokenId?': 'string',
})

export type ReviewOutput = typeof ReviewOutputSchema.infer

export const ConditionOutputSchema = type({
  _id: 'string',
  'kind?': 'string',
  _execution: ExecutionOutputSchema,
  'scheduleKind?': ScheduleKindSchema,
  'executionDate?': UnixMillisSchema,
  'waitDuration?': 'number.integer',
  'waitDurationUnit?': DurationUnitSchema,
  description: 'string',
  notifyMemberIds: 'string[]',
  allReviews: type(ReviewOutputSchema).array(),
  reviewStatus: 'string',
  'appliedDate?': UnixMillisSchema,
  'creationConfig?': FormVariableConfigSchema,
})

export type ConditionOutput = typeof ConditionOutputSchema.infer

export const ConflictOutputSchema = type({
  stageId: type('string').describe('The stage ID'),
  message: type('string').describe('Message about the conflict'),
})

export type ConflictOutput = typeof ConflictOutputSchema.infer

export const ContextAttributeNameSchema = type({
  name: type('string').describe("A context attribute's name."),
  weight: type('number.integer').describe(
    'A relative estimate of the number of contexts seen recently that have an attribute with the associated name.',
  ),
  'redacted?': type('boolean').describe(
    'Whether or not the attribute has one or more redacted values.',
  ),
})

export type ContextAttributeName = typeof ContextAttributeNameSchema.infer

export const ContextAttributeNamesSchema = type({
  kind: type('string').describe(
    'The kind associated with this collection of context attribute names.',
  ),
  names: type(ContextAttributeNameSchema)
    .array()
    .describe('A collection of context attribute names.'),
})

export type ContextAttributeNames = typeof ContextAttributeNamesSchema.infer

export const ContextAttributeNamesCollectionSchema = type({
  items: type(ContextAttributeNamesSchema)
    .array()
    .describe('A collection of context attribute name data grouped by kind.'),
})

export type ContextAttributeNamesCollection = typeof ContextAttributeNamesCollectionSchema.infer

export const ContextAttributeValueSchema = type({
  name: type('unknown').describe('A value for a context attribute.'),
  weight: type('number.integer').describe(
    'A relative estimate of the number of contexts seen recently that have a matching value for a given attribute.',
  ),
})

export type ContextAttributeValue = typeof ContextAttributeValueSchema.infer

export const ContextAttributeValuesSchema = type({
  kind: type('string').describe(
    'The kind associated with this collection of context attribute values.',
  ),
  values: type(ContextAttributeValueSchema)
    .array()
    .describe('A collection of context attribute values.'),
})

export type ContextAttributeValues = typeof ContextAttributeValuesSchema.infer

export const ContextAttributeValuesCollectionSchema = type({
  items: type(ContextAttributeValuesSchema)
    .array()
    .describe('A collection of context attribute value data grouped by kind.'),
})

export type ContextAttributeValuesCollection = typeof ContextAttributeValuesCollectionSchema.infer

export const ContextInstanceSchema = type({ '[string]': 'unknown' })

export type ContextInstance = typeof ContextInstanceSchema.infer

export const ContextInstanceEvaluationReasonSchema = type({
  kind: type('string').describe(
    'Describes the general reason that LaunchDarkly selected this variation.',
  ),
  'ruleIndex?': type('number.integer').describe(
    "The positional index of the matching rule if the kind is 'RULE_MATCH'. The index is 0-based.",
  ),
  'ruleID?': type('string').describe(
    "The unique identifier of the matching rule if the kind is 'RULE_MATCH'.",
  ),
  'prerequisiteKey?': type('string').describe(
    "The key of the flag that failed if the kind is 'PREREQUISITE_FAILED'.",
  ),
  'inExperiment?': type('boolean').describe(
    'Indicates whether the context was evaluated as part of an experiment.',
  ),
  'errorKind?': type('string').describe("The specific error type if the kind is 'ERROR'."),
})

export type ContextInstanceEvaluationReason = typeof ContextInstanceEvaluationReasonSchema.infer

export const ContextInstanceEvaluationSchema = type({
  name: type('string').describe('Name of the flag.'),
  key: type('string').describe('Key of the flag.'),
  _value: type('unknown').describe(
    'The value of the flag variation that the context receives. If there is no defined default rule, this is null.',
  ),
  'reason?': ContextInstanceEvaluationReasonSchema.describe(
    'Contains information about why that variation was selected.',
  ),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type ContextInstanceEvaluation = typeof ContextInstanceEvaluationSchema.infer

export const ContextInstanceEvaluationsSchema = type({
  items: type(ContextInstanceEvaluationSchema)
    .array()
    .describe('Details on the flag evaluations for this context instance'),
  'totalCount?': type('number.integer').describe('The number of flags'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type ContextInstanceEvaluations = typeof ContextInstanceEvaluationsSchema.infer

export const ContextInstanceSegmentMembershipSchema = type({
  name: type('string').describe('A human-friendly name for the segment'),
  key: type('string').describe('A unique key used to reference the segment'),
  description: type('string').describe("A description of the segment's purpose"),
  unbounded: type('boolean').describe(
    'Whether this is an unbounded segment. Unbounded segments, also called big segments, may be list-based segments with more than 15,000 entries, or synced segments.',
  ),
  external: type('string').describe(
    'If the segment is a synced segment, the name of the external source',
  ),
  isMember: type('boolean').describe(
    'Whether the context is a member of this segment, either by explicit inclusion or by rule matching',
  ),
  isIndividuallyTargeted: type('boolean').describe(
    'Whether the context is explicitly included in this segment',
  ),
  isRuleTargeted: type('boolean').describe(
    "Whether the context is captured by this segment's rules. The value of this field is undefined if the context is also explicitly included (<code>isIndividuallyTargeted</code> is <code>true</code>).",
  ),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type ContextInstanceSegmentMembership = typeof ContextInstanceSegmentMembershipSchema.infer

export const ContextInstanceSegmentMembershipsSchema = type({
  items: type(ContextInstanceSegmentMembershipSchema).array(),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type ContextInstanceSegmentMemberships = typeof ContextInstanceSegmentMembershipsSchema.infer

export const ContextKindCreatedFromSchema = type('string')

export type ContextKindCreatedFrom = typeof ContextKindCreatedFromSchema.infer

export const ContextKindEnvironmentObservationSchema = type({
  environmentKey: type('string').describe('The environment key'),
  lastSeen: UnixMillisSchema.describe(
    'Timestamp of when a context of this context kind was most recently observed in the environment',
  ),
})

export type ContextKindEnvironmentObservation = typeof ContextKindEnvironmentObservationSchema.infer

export const ContextKindRepSchema = type({
  key: type('string').describe('The context kind key'),
  name: type('string').describe('The context kind name'),
  description: type('string').describe('The context kind description'),
  version: type('number.integer').describe('The context kind version'),
  creationDate: UnixMillisSchema.describe('Timestamp of when the context kind was created'),
  lastModified: UnixMillisSchema.describe(
    'Timestamp of when the context kind was most recently changed',
  ),
  'lastSeen?': UnixMillisSchema.describe(
    'Timestamp of when a context of this context kind was most recently evaluated',
  ),
  'environmentObservations?': type(ContextKindEnvironmentObservationSchema)
    .array()
    .describe(
      'Recent environment observations retained from flag evaluations. This is not a complete historical record.',
    ),
  createdFrom: ContextKindCreatedFromSchema.describe('How the context kind was created'),
  'hideInTargeting?': type('boolean').describe('Alias for archived.'),
  'archived?': type('boolean').describe(
    'Whether the context kind is archived. Archived context kinds are unavailable for targeting.',
  ),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type ContextKindRep = typeof ContextKindRepSchema.infer

export const ContextKindsCollectionRepSchema = type({
  items: type(ContextKindRepSchema).array().describe('An array of context kinds'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type ContextKindsCollectionRep = typeof ContextKindsCollectionRepSchema.infer

export const ContextRecordSchema = type({
  'lastSeen?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the last time an evaluation occurred for this context'),
  'applicationId?': type('string').describe(
    "An identifier representing the application where the LaunchDarkly SDK is running. Populated when you get contexts by kind and key. Empty in search results, which return each context's most recently reported data.",
  ),
  context: type('unknown').describe('The context, including its kind and attributes'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  '_access?': AccessSchema.describe(
    'Details on the allowed and denied actions for this context instance',
  ),
  'associatedContexts?': type('number.integer').describe('Deprecated. This value is always 1.'),
})

export type ContextRecord = typeof ContextRecordSchema.infer

export const ContextSearchSchema = type({
  'filter?': type('string').describe('A collection of context filters'),
  'sort?': type('string').describe(
    'Specifies a field by which to sort. LaunchDarkly supports sorting by timestamp in ascending order by specifying <code>ts</code> for this value, or descending order by specifying <code>-ts</code>.',
  ),
  'limit?': type('number.integer').describe(
    'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
  ),
  'continuationToken?': type('string').describe(
    'Limits results to contexts with sort values after the value specified. You can use this for pagination, however, we recommend using the <code>next</code> link instead, because this value is an obfuscated string.',
  ),
})

export type ContextSearch = typeof ContextSearchSchema.infer

export const ContextsSchema = type({
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'totalCount?': type('number.integer').describe(
    'The number of matching contexts. This value is approximate and may be omitted if it is unavailable.',
  ),
  _environmentId: type('string').describe('The environment ID where the context was evaluated'),
  'continuationToken?': type('string').describe(
    'An obfuscated string that references the last context on the previous page of results. You can use this for pagination, however, we recommend using the <code>next</code> link instead.',
  ),
  items: type(ContextRecordSchema)
    .array()
    .describe(
      'A collection of contexts. Can include multiple versions of contexts that have the same <code>kind</code> and <code>key</code>, but different <code>applicationId</code>s.',
    ),
})

export type Contexts = typeof ContextsSchema.infer

export const CountBucketSchema = type({
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type CountBucket = typeof CountBucketSchema.infer

export const CountBucketsResultSchema = type({
  buckets: type(CountBucketSchema).array(),
  totalCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  bucketIntervalMs: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type CountBucketsResult = typeof CountBucketsResultSchema.infer

export const CovariateInfoRepSchema = type({
  id: type('string').describe('The ID of the covariate matrix'),
  fileName: type('string').describe('The file name of the uploaded covariate matrix'),
  createdAt: UnixMillisSchema.describe('Timestamp of when the covariate was uploaded'),
})

export type CovariateInfoRep = typeof CovariateInfoRepSchema.infer

export const CreateApprovalRequestRequestSchema = type({
  resourceId: type('string').describe('String representation of the resource specifier'),
  'comment?': type('string').describe('Optional comment describing the approval request'),
  description: type('string').describe("A brief description of the changes you're requesting"),
  instructions: InstructionsSchema.describe(
    'List of instructions in semantic patch format to be applied to the feature flag. Review the [Update feature flag](https://launchdarkly.com/docs/ld-docs/api/feature-flags/patch-feature-flag) documentation for details on available instructions.',
  ),
  'notifyMemberIds?': type('string[]').describe(
    'An array of member IDs. These members are notified to review the approval request.',
  ),
  'notifyTeamKeys?': type('string[]').describe(
    'An array of team keys. The members of these teams are notified to review the approval request.',
  ),
  'integrationConfig?': FormVariableConfigSchema.describe(
    'Additional approval request fields for third-party integration approval systems. If you are using a third-party integration to manage approval requests, these additional fields will be described in the <code>manifest.json</code> for that integration, at https://github.com/launchdarkly/integration-framework.',
  ),
})

export type CreateApprovalRequestRequest = typeof CreateApprovalRequestRequestSchema.infer

export const PhaseConfigurationSchema = type({})

export type PhaseConfiguration = typeof PhaseConfigurationSchema.infer

export const CreatePhaseInputSchema = type({
  audiences: type(AudiencePostSchema)
    .array()
    .describe(
      'An ordered list of the audiences for this release phase. Each audience corresponds to a LaunchDarkly environment.',
    ),
  name: type('string').describe('The release phase name'),
  'configuration?': PhaseConfigurationSchema.describe("The configuration for the phase's rollout."),
})

export type CreatePhaseInput = typeof CreatePhaseInputSchema.infer

export const CreatePipelineReleaseInputSchema = type({
  'releaseVariationId?': type('string').describe(
    'The variation id to release to across all phases',
  ),
  releasePipelineKey: type('string').describe(
    'The key of the release pipeline to attach the flag to',
  ),
})

export type CreatePipelineReleaseInput = typeof CreatePipelineReleaseInputSchema.infer

export const CreateReleasePipelineInputSchema = type({
  'description?': type('string').describe('The release pipeline description'),
  key: type('string').describe('The unique identifier of this release pipeline'),
  name: type('string').describe('The name of the release pipeline'),
  phases: type(CreatePhaseInputSchema)
    .array()
    .describe(
      'A logical grouping of one or more environments that share attributes for rolling out changes',
    ),
  'tags?': type('string[]').describe('A list of tags for this release pipeline'),
  'isProjectDefault?': type('boolean').describe(
    'Whether or not the newly created pipeline should be set as the default pipeline for this project',
  ),
  'isLegacy?': type('boolean').describe(
    'Whether or not the pipeline is enabled for Release Automation.',
  ),
})

export type CreateReleasePipelineInput = typeof CreateReleasePipelineInputSchema.infer

export const FeatureWorkflowIdSchema = type('string')

export type FeatureWorkflowId = typeof FeatureWorkflowIdSchema.infer

export const StageInputSchema = type({
  'name?': type('string').describe('The stage name'),
  'executeConditionsInSequence?': type('boolean').describe(
    'Whether to execute the conditions in sequence for the given stage',
  ),
  'conditions?': type(ConditionInputSchema)
    .array()
    .describe('An array of conditions for the stage'),
  'action?': ActionInputSchema.describe(
    'An <code>instructions</code> field containing an array of instructions for the stage. Each object in the array uses the semantic patch format for updating a feature flag.',
  ),
})

export type StageInput = typeof StageInputSchema.infer

export const CreateWorkflowTemplateInputSchema = type({
  key: 'string',
  'name?': 'string',
  'description?': 'string',
  'workflowId?': FeatureWorkflowIdSchema,
  'stages?': type(StageInputSchema).array(),
  'projectKey?': 'string',
  'environmentKey?': 'string',
  'flagKey?': 'string',
})

export type CreateWorkflowTemplateInput = typeof CreateWorkflowTemplateInputSchema.infer

export const CustomPropertySchema = type({
  name: type('string').describe('The name of the custom property of this type.'),
  value: type('string[]').describe(
    'An array of values for the custom property data to associate with this flag.',
  ),
})

export type CustomProperty = typeof CustomPropertySchema.infer

export const CustomPropertiesSchema = type({ '[string]': CustomPropertySchema })

export type CustomProperties = typeof CustomPropertiesSchema.infer

export const RoleTypeSchema = type('string')

export type RoleType = typeof RoleTypeSchema.infer

export const ResourceCategorySchema = type('string')

export type ResourceCategory = typeof ResourceCategorySchema.infer

export const CustomRoleSchema = type({
  _id: type('string').describe('The ID of the custom role'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  '_access?': AccessSchema.describe(
    'Details on the allowed and denied actions for this custom role',
  ),
  'description?': type('string').describe('The description of the custom role'),
  key: type('string').describe('The key of the custom role'),
  name: type('string').describe('The name of the custom role'),
  policy: type(StatementSchema)
    .array()
    .describe('An array of the policies that comprise this custom role'),
  'basePermissions?': RoleTypeSchema.describe(
    'When this field is omitted, reader is stored, and it grants read access across every project in addition to the policy. A value of no_access grants only what the policy allows.',
  ),
  'resourceCategory?': ResourceCategorySchema.describe(
    'The category of resources this role is intended to manage. Can be <code>organization</code>, <code>project</code>, or <code>any</code>. Once set, this field cannot be changed.',
  ),
  'assignedTo?': AssignedToRepSchema.describe(
    'The number of teams and members this role is assigned to',
  ),
  '_presetBundleVersion?': type('number.integer').describe(
    'If created from a preset, the preset bundle version',
  ),
  '_presetStatements?': type(StatementSchema)
    .array()
    .describe('If created from a preset, the read-only statements copied from the preset'),
})

export type CustomRole = typeof CustomRoleSchema.infer

export const CustomRolePostSchema = type({
  name: type('string').describe('A human-friendly name for the custom role'),
  key: type('string').describe('The custom role key'),
  'description?': type('string').describe('Description of custom role'),
  policy: StatementPostListSchema.describe('Resource statements for custom role'),
  'basePermissions?': RoleTypeSchema.describe(
    'When this field is omitted, reader is stored, and it grants read access across every project in addition to the policy. A value of no_access grants only what the policy allows.',
  ),
  'resourceCategory?': ResourceCategorySchema.describe(
    'The category of resources this role is intended to manage. Can be <code>organization</code>, <code>project</code>, or <code>any</code>. This field is immutable.',
  ),
})

export type CustomRolePost = typeof CustomRolePostSchema.infer

export const CustomRolesSchema = type({
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  items: type(CustomRoleSchema).array().describe('An array of custom roles'),
  'totalCount?': type('number.integer').describe('The total number of custom roles'),
})

export type CustomRoles = typeof CustomRolesSchema.infer

export const ObjectIdSchema = type('string')

export type ObjectId = typeof ObjectIdSchema.infer

export const CustomWorkflowInputSchema = type({
  'maintainerId?': ObjectIdSchema.describe(
    'The ID of the workflow maintainer. Defaults to the workflow creator.',
  ),
  name: type('string').describe('The workflow name'),
  'description?': type('string').describe('The workflow description'),
  'stages?': type(StageInputSchema).array().describe('A list of the workflow stages'),
  'templateKey?': type('string').describe('The template key'),
})

export type CustomWorkflowInput = typeof CustomWorkflowInputSchema.infer

export const StageOutputSchema = type({
  _id: type('string').describe('The ID of this stage'),
  'name?': type('string').describe('The stage name'),
  conditions: type(ConditionOutputSchema).array().describe('An array of conditions for the stage'),
  action: ActionOutputSchema.describe(
    'The type of instruction, and an array of instructions for the stage. Each object in the array uses the semantic patch format for updating a feature flag.',
  ),
  _execution: ExecutionOutputSchema.describe('Details on the execution of this stage'),
})

export type StageOutput = typeof StageOutputSchema.infer

export const RuleClauseSchema = type({
  'attribute?': type('string').describe(
    'The attribute the rule applies to, for example, last name or email address',
  ),
  'op?': type(
    "'in' | 'endsWith' | 'startsWith' | 'matches' | 'contains' | 'lessThan' | 'lessThanOrEqual' | 'greaterThan' | 'greaterThanOrEqual' | 'before' | 'after' | 'segmentMatch' | 'semVerEqual' | 'semVerLessThan' | 'semVerGreaterThan'",
  ).describe('The operator to apply to the given attribute'),
  'negate?': type('boolean').describe('Whether the operator should be negated'),
})

export type RuleClause = typeof RuleClauseSchema.infer

export const ParameterDefaultSchema = type({
  'value?': type('unknown').describe('The default value for the given parameter'),
  'booleanVariationValue?': type('boolean').describe(
    'Variation value for boolean flags. Not applicable for non-boolean flags.',
  ),
  'ruleClause?': RuleClauseSchema.describe('Metadata related to add rule instructions'),
})

export type ParameterDefault = typeof ParameterDefaultSchema.infer

export const WorkflowTemplateParameterSchema = type({
  '_id?': ObjectIdSchema.describe(
    'The ID of the condition or instruction referenced by this parameter',
  ),
  'path?': type('string').describe(
    'The path of the property to parameterize, relative to its parent condition or instruction',
  ),
  'default?': ParameterDefaultSchema.describe(
    'The default value of the parameter and other relevant metadata',
  ),
  'valid?': type('boolean').describe(
    'Whether the default value is valid for the target flag and environment',
  ),
})

export type WorkflowTemplateParameter = typeof WorkflowTemplateParameterSchema.infer

export const WorkflowTemplateMetadataSchema = type({
  'parameters?': type(WorkflowTemplateParameterSchema).array(),
})

export type WorkflowTemplateMetadata = typeof WorkflowTemplateMetadataSchema.infer

export const CustomWorkflowOutputSchema = type({
  _id: type('string').describe('The ID of the workflow'),
  _version: type('number.integer').describe('The version of the workflow'),
  _conflicts: type(ConflictOutputSchema)
    .array()
    .describe('Any conflicts that are present in the workflow stages'),
  _creationDate: UnixMillisSchema.describe('Timestamp of when the workflow was created'),
  _maintainerId: type('string').describe(
    'The member ID of the maintainer of the workflow. Defaults to the workflow creator.',
  ),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  name: type('string').describe('The name of the workflow'),
  'description?': type('string').describe('A brief description of the workflow'),
  'kind?': type('string').describe('The kind of workflow'),
  'stages?': type(StageOutputSchema)
    .array()
    .describe('The stages that make up the workflow. Each stage contains conditions and actions.'),
  _execution: ExecutionOutputSchema.describe('The current execution status of the workflow'),
  'meta?': WorkflowTemplateMetadataSchema.describe(
    'For workflows being created from a workflow template, this value holds any parameters that could potentially be incompatible with the current project, environment, or flag',
  ),
  'templateKey?': type('string').describe(
    "For workflows being created from a workflow template, this value is the template's key",
  ),
})

export type CustomWorkflowOutput = typeof CustomWorkflowOutputSchema.infer

export const CustomWorkflowsListingOutputSchema = type({
  items: type(CustomWorkflowOutputSchema).array().describe('An array of workflows'),
  totalCount: type('number.integer').describe('Total number of workflows'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type CustomWorkflowsListingOutput = typeof CustomWorkflowsListingOutputSchema.infer

export const DataExportProjectIdentityIncompleteErrorRepSchema = type({
  'code?': 'string',
  'message?': 'string',
})

export type DataExportProjectIdentityIncompleteErrorRep =
  typeof DataExportProjectIdentityIncompleteErrorRepSchema.infer

export const SeriesMetadataRepSchema = type({ '[string]': 'unknown' })

export type SeriesMetadataRep = typeof SeriesMetadataRepSchema.infer

export const SeriesTimeSliceRepSchema = type({
  '[string]': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type SeriesTimeSliceRep = typeof SeriesTimeSliceRepSchema.infer

export const DataExportSeriesListRepSchema = type({
  _links: type({ '[string]': 'unknown' }).describe(
    'The location and content type of related resources',
  ),
  metadata: type(SeriesMetadataRepSchema).array().describe('Metadata about each series'),
  series: type(SeriesTimeSliceRepSchema)
    .array()
    .describe(
      "An array of data points with timestamps. Each element of the array is an object with a 'time' field, whose value is the timestamp, and one or more key fields. If there are multiple key fields, they are labeled '0', '1', and so on, and are explained in the <code>metadata</code>.",
    ),
  'dataThrough?': type('string').describe(
    "The end of the latest hour written by this source's usage pipeline, as an RFC 3339 UTC timestamp. It is measured across all accounts, not only yours, and usage after this time is not counted yet. Omitted when the watermark is unavailable.",
  ),
  'delayed?': type('boolean').describe(
    "Whether this source's usage pipeline is late: it wrote every hour of the 24 hours ending at <code>dataThrough</code>, and more than three hours have passed since <code>dataThrough</code>. Always <code>false</code> for a source with gaps in those 24 hours, where gaps usually mean no usage rather than a stalled pipeline. Omitted when <code>dataThrough</code> is omitted.",
  ),
})

export type DataExportSeriesListRep = typeof DataExportSeriesListRepSchema.infer

export const DateVersionSchema = type('number.integer')

export type DateVersion = typeof DateVersionSchema.infer

export const DefaultClientSideAvailabilitySchema = type({
  usingMobileKey: type('boolean').describe('Whether to enable availability for mobile SDKs'),
  usingEnvironmentId: type('boolean').describe(
    'Whether to enable availability for client-side SDKs',
  ),
})

export type DefaultClientSideAvailability = typeof DefaultClientSideAvailabilitySchema.infer

export const DefaultClientSideAvailabilityPostSchema = type({
  usingEnvironmentId: type('boolean').describe(
    'Whether to enable availability for client-side SDKs.',
  ),
  usingMobileKey: type('boolean').describe('Whether to enable availability for mobile SDKs.'),
})

export type DefaultClientSideAvailabilityPost = typeof DefaultClientSideAvailabilityPostSchema.infer

export const DefaultsSchema = type({
  onVariation: type('number.integer').describe(
    'The index, from the array of variations for this flag, of the variation to serve by default when targeting is on.',
  ),
  offVariation: type('number.integer').describe(
    'The index, from the array of variations for this flag, of the variation to serve by default when targeting is off.',
  ),
})

export type Defaults = typeof DefaultsSchema.infer

export const MetricDataSourceRefRepSchema = type({
  key: 'string',
  'environmentKey?': 'string',
  '_name?': 'string',
  '_integrationKey?': 'string',
})

export type MetricDataSourceRefRep = typeof MetricDataSourceRefRepSchema.infer

export const EventFilterSchema = type({
  type: type('string').describe('Filter type. One of [contextAttribute, eventProperty, group]'),
  'attribute?': type('string').describe(
    'If not a group node, the context attribute name or event property name to filter on',
  ),
  op: OperatorSchema.describe('The function to perform'),
  values: type('unknown[]').describe(
    'The context attribute / event property values or group member nodes. Numeric values must not exceed 14 decimal places.',
  ),
  'contextKind?': type('string').describe('For context attribute filters, the context kind.'),
  negate: type('boolean').describe(
    "If set, then take the inverse of the operator. 'in' becomes 'not in'.",
  ),
})

export type EventFilter = typeof EventFilterSchema.infer

export const DenominatorPostSchema = type({
  'eventName?': type('string').describe(
    'The warehouse event column for the denominator. Required.',
  ),
  'isNumeric?': type('boolean').describe('Whether the denominator aggregates a numeric value'),
  'dataSource?': MetricDataSourceRefRepSchema.describe(
    "Warehouse data source for the denominator events. Omit or use 'launchdarkly-hosted' for SDK-tracked events.",
  ),
  'unitAggregationType?': type('string').describe(
    'How individual unit values are aggregated. One of: average, sum, count_distinct',
  ),
  'unitAggregationField?': type('string').describe(
    'The warehouse column to use for counting distinct values. Required when the unitAggregationType is count_distinct.',
  ),
  'valueColumn?': type('string').describe(
    'For a numeric denominator, the column holding the numeric value. Overrides the value column mapped on the denominator data source.',
  ),
  'filters?': EventFilterSchema.describe(
    'Optional filters to narrow which denominator events are included',
  ),
  'windowStartOffset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Start of the measurement window in milliseconds'),
  'windowEndOffset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('End of the measurement window in milliseconds'),
  'winsorLowerPercentile?': type('number').describe(
    'Lower winsorization percentile in the open interval (0, 100)',
  ),
  'winsorUpperPercentile?': type('number').describe(
    'Upper winsorization percentile in the open interval (0, 100)',
  ),
  'winsorIncludeImputed?': type('boolean').describe(
    'When true, includes imputed zeros in the percentile bound calculation',
  ),
})

export type DenominatorPost = typeof DenominatorPostSchema.infer

export const DependentExperimentRepSchema = type({
  key: type('string').describe('The experiment key'),
  name: type('string').describe('The experiment name'),
  environmentId: type('string').describe('The environment ID'),
  environmentKey: type('string').describe('The environment key'),
  creationDate: UnixMillisSchema.describe('Timestamp of when the experiment was created'),
  'archivedDate?': UnixMillisSchema.describe('Timestamp of when the experiment was archived'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type DependentExperimentRep = typeof DependentExperimentRepSchema.infer

export const DependentExperimentListRepSchema = type(DependentExperimentRepSchema).array()

export type DependentExperimentListRep = typeof DependentExperimentListRepSchema.infer

export const DependentFlagSchema = type({
  'name?': type('string').describe('The flag name'),
  key: type('string').describe('The flag key'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  _site: LinkSchema.describe(
    'A link to access the dependent flag in the LaunchDarkly UI. The href is an opaque URL; do not parse or rely on its structure.',
  ),
})

export type DependentFlag = typeof DependentFlagSchema.infer

export const DependentFlagEnvironmentSchema = type({
  'name?': type('string').describe('The environment name'),
  key: type('string').describe('The environment key'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  _site: LinkSchema.describe(
    'A link to access the dependent flag in this environment in the LaunchDarkly UI. The href is an opaque URL; do not parse or rely on its structure.',
  ),
})

export type DependentFlagEnvironment = typeof DependentFlagEnvironmentSchema.infer

export const DependentFlagsByEnvironmentSchema = type({
  items: type(DependentFlagSchema)
    .array()
    .describe(
      'A list of dependent flags, which are flags that use the requested flag as a prerequisite',
    ),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  _site: LinkSchema.describe(
    'A link to access the prerequisite flag in the LaunchDarkly UI. The href is an opaque URL; do not parse or rely on its structure.',
  ),
})

export type DependentFlagsByEnvironment = typeof DependentFlagsByEnvironmentSchema.infer

export const DependentMetricGroupRepSchema = type({
  key: type('string').describe('A unique key to reference the metric group'),
  name: type('string').describe('A human-friendly name for the metric group'),
  kind: type("'funnel' | 'standard'").describe('The type of the metric group'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type DependentMetricGroupRep = typeof DependentMetricGroupRepSchema.infer

export const MetricInGroupRepSchema = type({
  key: type('string').describe('The metric key'),
  '_versionId?': type('string').describe('The version ID of the metric'),
  name: type('string').describe('The metric name'),
  kind: type("'pageview' | 'click' | 'custom' | 'trace'").describe(
    'The kind of event the metric tracks',
  ),
  'isNumeric?': type('boolean').describe(
    'For custom metrics, whether to track numeric changes in value against a baseline (<code>true</code>) or to track a conversion when an end user takes an action (<code>false</code>).',
  ),
  'unitAggregationType?': type("'sum' | 'average' | 'count_distinct'").describe(
    'The type of unit aggregation to use for the metric',
  ),
  'analysisType?': type("'mean' | 'percentile'").describe('The method for analyzing metric events'),
  'eventKey?': type('string').describe(
    'The event key sent with the metric. Only relevant for custom metrics.',
  ),
  'analysisUnit?': type('string').describe(
    'The context kind used as the analysis unit for this metric in the experiment iteration',
  ),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'nameInGroup?': type('string').describe(
    'Name of the metric when used within the associated metric group. Can be different from the original name of the metric. Required if and only if the metric group is a <code>funnel</code>.',
  ),
  'randomizationUnits?': type('string[]').describe(
    'Deprecated, use <code>analysisUnits</code> instead.',
  ),
  'analysisUnits?': type('string[]').describe(
    'An array of analysis units allowed for this metric.',
  ),
})

export type MetricInGroupRep = typeof MetricInGroupRepSchema.infer

export const DependentMetricGroupRepWithMetricsSchema = type({
  key: type('string').describe('A unique key to reference the metric group'),
  name: type('string').describe('A human-friendly name for the metric group'),
  kind: type("'funnel' | 'standard'").describe('The type of the metric group'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'metrics?': type(MetricInGroupRepSchema).array().describe('The metrics in the metric group'),
})

export type DependentMetricGroupRepWithMetrics =
  typeof DependentMetricGroupRepWithMetricsSchema.infer

export const DependentMetricOrMetricGroupRepSchema = type({
  key: type('string').describe('A unique key to reference the metric or metric group'),
  _versionId: type('string').describe('The version ID of the metric or metric group'),
  name: type('string').describe('A human-friendly name for the metric or metric group'),
  kind: type("'pageview' | 'click' | 'custom' | 'trace' | 'funnel' | 'standard'").describe(
    'If this is a metric, then it represents the kind of event the metric tracks. If this is a metric group, then it represents the group type',
  ),
  'isNumeric?': type('boolean').describe(
    'For custom and trace metrics, whether to track numeric changes in value against a baseline (<code>true</code>) or to track a conversion when an end user takes an action (<code>false</code>).',
  ),
  'eventKey?': type('string').describe(
    'The event key sent with the metric. Only relevant for custom metrics.',
  ),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  isGroup: type('boolean').describe('Whether this is a metric group or a metric'),
  'metrics?': type(MetricInGroupRepSchema)
    .array()
    .describe('An ordered list of the metrics in this metric group'),
  'analysisType?': type("'mean' | 'percentile'").describe(
    'The method for analyzing metric events. Only set for individual metrics, not metric groups.',
  ),
  'analysisUnit?': type('string').describe(
    "The context kind chosen as the analysis unit for this metric in the iteration. If null, analysis uses the iteration's randomization unit.",
  ),
})

export type DependentMetricOrMetricGroupRep = typeof DependentMetricOrMetricGroupRepSchema.infer

export const DependentReleasePhaseRepSchema = type({
  _id: type('string').describe('The guarded rollout release phase ID'),
  flagKey: type('string').describe('The guarded rollout flag key '),
  flagName: type('string').describe('The guarded rollout flag name '),
  'flagPurpose?': type('string').describe('The guarded rollout flag purpose'),
  environmentKey: type('string').describe('The guarded rollout environment key'),
  environmentName: type('string').describe('The guarded rollout environment name'),
  status: type('string').describe('The guarded rollout status'),
  creationDate: UnixMillisSchema.describe('Timestamp of when the guarded rollout was created'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type DependentReleasePhaseRep = typeof DependentReleasePhaseRepSchema.infer

export const RedshiftDataExportCompletedArtifactsRepSchema = type({
  'sqlSetupScript?': type('string').describe(
    "The SQL setup script originally run against the Redshift cluster, rehydrated from the destination's persisted custom names.",
  ),
  's3BucketName?': type('string').describe(
    'The S3 staging bucket name used by the destination. This is the customer-supplied bucket name, or the auto-generated name for destinations that did not set one.',
  ),
})

export type RedshiftDataExportCompletedArtifactsRep =
  typeof RedshiftDataExportCompletedArtifactsRepSchema.infer

export const DestinationSchema = type({
  '_id?': type('string').describe('The ID of this Data Export destination'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'name?': type('string').describe('A human-readable name for your Data Export destination'),
  'kind?': type(
    "'google-pubsub' | 'kinesis' | 'mparticle' | 'segment' | 'azure-event-hubs' | 'snowflake-v2' | 'databricks' | 'bigquery' | 'redshift'",
  ).describe('The type of Data Export destination'),
  'version?': 'number',
  'config?': type('unknown').describe(
    'An object with the configuration parameters required for the destination type',
  ),
  'on?': type('boolean').describe(
    'Whether the export is on, that is, the status of the integration',
  ),
  'createdAt?': UnixMillisSchema.describe(
    'Timestamp of when the Data Export destination was created (as Unix milliseconds since epoch)',
  ),
  'maintainerId?': type('string').describe(
    'The ID of the member who maintains this Data Export destination',
  ),
  '_access?': AccessSchema.describe(
    'Details on the allowed and denied actions for this Data Export destination',
  ),
  'completedArtifacts?': RedshiftDataExportCompletedArtifactsRepSchema.describe(
    'For completed Redshift Data Export destinations, the SQL setup script and S3 staging bucket name rehydrated from the persisted config. Omitted otherwise.',
  ),
})

export type Destination = typeof DestinationSchema.infer

export const DestinationPostSchema = type({
  'name?': type('string').describe('A human-readable name for your Data Export destination'),
  'kind?': type(
    "'google-pubsub' | 'kinesis' | 'mparticle' | 'segment' | 'azure-event-hubs' | 'snowflake-v2' | 'databricks' | 'bigquery' | 'redshift'",
  ).describe('The type of Data Export destination'),
  'config?': type('unknown').describe(
    'An object with the configuration parameters required for the destination type',
  ),
  'on?': type('boolean').describe(
    'Whether the export is on. Displayed as the integration status in the LaunchDarkly UI.',
  ),
})

export type DestinationPost = typeof DestinationPostSchema.infer

export const DestinationsSchema = type({
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'items?': type(DestinationSchema).array().describe('An array of Data Export destinations'),
})

export type Destinations = typeof DestinationsSchema.infer

export const EnvironmentSchema = type({
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  _id: type('string').describe(
    'The ID for the environment. Use this as the client-side ID for authorization in some client-side SDKs, and to associate LaunchDarkly environments with CDN integrations in edge SDKs.',
  ),
  key: type('string').describe('A project-unique key for the new environment'),
  name: type('string').describe('A human-friendly name for the new environment'),
  apiKey: type('string').describe(
    'The SDK key for the environment. Use this for authorization in server-side SDKs.',
  ),
  mobileKey: type('string').describe(
    'The mobile key for the environment. Use this for authorization in mobile SDKs.',
  ),
  color: type('string').describe('The color used to indicate this environment in the UI'),
  defaultTtl: type('number.integer').describe(
    'The default time (in minutes) that the PHP SDK can cache feature flag rules locally',
  ),
  secureMode: type('boolean').describe(
    'Ensures that one end user of the client-side SDK cannot inspect the variations for another end user',
  ),
  '_access?': AccessSchema,
  defaultTrackEvents: type('boolean').describe(
    "The initial value of trackEvents for flags created in this environment. Does not affect existing flags. Required for Data Export, but doesn't enable Data Export on its own.",
  ),
  requireComments: type('boolean').describe(
    'Whether members who modify flags and segments through the LaunchDarkly user interface are required to add a comment',
  ),
  confirmChanges: type('boolean').describe(
    'Whether members who modify flags and segments through the LaunchDarkly user interface are required to confirm those changes',
  ),
  tags: type('string[]').describe('A list of tags for this environment'),
  'approvalSettings?': ApprovalSettingsSchema.describe(
    'Details about the approval settings for flags in this environment',
  ),
  'resourceApprovalSettings?': type({ '[string]': ApprovalSettingsSchema }).describe(
    'Details about the approval settings for other resources in this environment, organized by resource kind (for example, "aiconfig" and "segment")',
  ),
  critical: type('boolean').describe('Whether the environment is critical'),
})

export type Environment = typeof EnvironmentSchema.infer

export const SourceEnvSchema = type({
  'key?': type('string').describe('The key of the source environment to clone from'),
  'version?': type('number.integer').describe(
    '(Optional) The version number of the source environment to clone from. Used for optimistic locking',
  ),
})

export type SourceEnv = typeof SourceEnvSchema.infer

export const EnvironmentPostSchema = type({
  name: type('string').describe('A human-friendly name for the new environment'),
  key: type('string').describe('A project-unique key for the new environment'),
  color: type('string').describe('A color to indicate this environment in the UI'),
  'defaultTtl?': type('number.integer').describe(
    'The default time (in minutes) that the PHP SDK can cache feature flag rules locally',
  ),
  'secureMode?': type('boolean').describe(
    'Ensures that one end user of the client-side SDK cannot inspect the variations for another end user',
  ),
  'defaultTrackEvents?': type('boolean').describe(
    "The initial value of trackEvents for flags created in this environment. Does not affect existing flags. Required for Data Export, but doesn't enable Data Export on its own.",
  ),
  'confirmChanges?': type('boolean').describe(
    'Requires confirmation for all flag and segment changes via the UI in this environment',
  ),
  'requireComments?': type('boolean').describe(
    'Requires comments for all flag and segment changes via the UI in this environment',
  ),
  'tags?': type('string[]').describe('Tags to apply to the new environment'),
  'source?': SourceEnvSchema.describe(
    'Indicates that the new environment created will be cloned from the provided source environment',
  ),
  'critical?': type('boolean').describe('Whether the environment is critical'),
})

export type EnvironmentPost = typeof EnvironmentPostSchema.infer

export const EnvironmentsSchema = type({
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'totalCount?': type('number.integer').describe('The number of environments returned'),
  items: type(EnvironmentSchema).array().describe('An array of environments'),
})

export type Environments = typeof EnvironmentsSchema.infer

export const EvaluationReasonSchema = type({
  kind: type('string').describe(
    'Describes the general reason that LaunchDarkly selected this variation.',
  ),
  'ruleIndex?': type('number.integer').describe(
    "The positional index of the matching rule if the kind is 'RULE_MATCH'. The index is 0-based.",
  ),
  'ruleID?': type('string').describe(
    "The unique identifier of the matching rule if the kind is 'RULE_MATCH'.",
  ),
  'prerequisiteKey?': type('string').describe(
    "The key of the flag that failed if the kind is 'PREREQUISITE_FAILED'.",
  ),
  'inExperiment?': type('boolean').describe(
    'Indicates whether the evaluation occurred as part of an experiment.',
  ),
  'errorKind?': type('string').describe("The specific error type if the kind is 'ERROR'."),
})

export type EvaluationReason = typeof EvaluationReasonSchema.infer

export const ProjectSchema = type({
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  _id: type('string').describe('The ID of this project'),
  key: type('string').describe('The key of this project'),
  includeInSnippetByDefault: type('boolean').describe(
    'Whether or not flags created in this project are made available to the client-side JavaScript SDK by default',
  ),
  'defaultClientSideAvailability?': ClientSideAvailabilitySchema.describe(
    'Describes which client-side SDKs can use new flags by default',
  ),
  name: type('string').describe('A human-friendly name for the project'),
  '_access?': AccessSchema.describe('Details on the allowed and denied actions for this project'),
  tags: type('string[]').describe('A list of tags for the project'),
  'defaultReleasePipelineKey?': type('string').describe(
    'The key of the default release pipeline for this project',
  ),
  'environments?': EnvironmentsSchema.describe(
    'A paginated list of environments for the project. By default this field is omitted unless expanded by the client.',
  ),
})

export type Project = typeof ProjectSchema.infer

export const VariationSchema = type({
  '_id?': type('string').describe(
    'The ID of the variation. Leave empty when you are creating a flag.',
  ),
  value: type('unknown').describe(
    'The value of the variation. For boolean flags, this must be <code>true</code> or <code>false</code>. For multivariate flags, this may be a string, number, or JSON object.',
  ),
  'valueHash?': type('string').describe(
    'A deterministic hash of the canonicalized variation <code>value</code>. Computed server-side; ignored if supplied in request bodies.',
  ),
  'description?': type('string').describe(
    'Description of the variation. Defaults to an empty string, but is omitted from the response if not set.',
  ),
  'name?': type('string').describe(
    'A human-friendly name for the variation. Defaults to an empty string, but is omitted from the response if not set.',
  ),
})

export type Variation = typeof VariationSchema.infer

export const ExpandedFlagRepSchema = type({
  name: type('string').describe('A human-friendly name for the feature flag'),
  kind: type("'boolean' | 'multivariate'").describe('Kind of feature flag'),
  'description?': type('string').describe('Description of the feature flag'),
  key: type('string').describe('A unique key used to reference the flag in your code'),
  _version: type('number.integer').describe('Version of the feature flag'),
  creationDate: UnixMillisSchema.describe('Timestamp of flag creation date'),
  'includeInSnippet?': type('boolean').describe(
    'Deprecated, use <code>clientSideAvailability</code>. Whether this flag should be made available to the client-side JavaScript SDK',
  ),
  'clientSideAvailability?': ClientSideAvailabilitySchema.describe(
    'Which type of client-side SDKs the feature flag is available to',
  ),
  variations: type(VariationSchema)
    .array()
    .describe('An array of possible variations for the flag'),
  temporary: type('boolean').describe('Whether the flag is a temporary flag'),
  tags: type('string[]').describe('Tags for the feature flag'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'maintainerId?': type('string').describe('The ID of the member who maintains the flag'),
  '_maintainer?': MemberSummarySchema.describe(
    'Details on the member who maintains this feature flag',
  ),
  customProperties: CustomPropertiesSchema.describe(
    'Metadata attached to the feature flag, in the form of the property key associated with a name and array of values for the metadata to associate with this flag. Typically used to store data related to an integration.',
  ),
  archived: type('boolean').describe('Boolean indicating if the feature flag is archived'),
  'archivedDate?': UnixMillisSchema.describe('If archived is true, date of archive'),
  'defaults?': DefaultsSchema.describe(
    'The indices, from the array of variations, for the variations to serve by default when targeting is on and when targeting is off. These variations will be used for this flag in new environments. If omitted, the first and last variation will be used.',
  ),
})

export type ExpandedFlagRep = typeof ExpandedFlagRepSchema.infer

export const ExpandedExperimentRepSchema = type({
  key: type('string').describe('The key of the experiment'),
  name: type('string').describe('The name of the experiment'),
  '_access?': AccessSchema,
})

export type ExpandedExperimentRep = typeof ExpandedExperimentRepSchema.infer

export const SegmentTargetSchema = type({ 'values?': 'string[]', 'contextKind?': 'string' })

export type SegmentTarget = typeof SegmentTargetSchema.infer

export const UserSegmentRuleSchema = type({
  '_id?': 'string',
  clauses: type(ClauseSchema).array(),
  'weight?': 'number.integer',
  'rolloutContextKind?': 'string',
  'bucketBy?': 'string',
  'description?': 'string',
})

export type UserSegmentRule = typeof UserSegmentRuleSchema.infer

export const SegmentIdSchema = type('string')

export type SegmentId = typeof SegmentIdSchema.infer

export const SegmentMetadataSchema = type({
  'envId?': 'string',
  'segmentId?': SegmentIdSchema,
  'version?': 'number.integer',
  'includedCount?': 'number.integer',
  'excludedCount?': 'number.integer',
  'lastModified?': UnixMillisSchema,
  'deleted?': 'boolean',
})

export type SegmentMetadata = typeof SegmentMetadataSchema.infer

export const UserSegmentSchema = type({
  name: type('string').describe('A human-friendly name for the segment.'),
  'description?': type('string').describe(
    "A description of the segment's purpose. Defaults to <code>null</code> and is omitted in the response if not provided.",
  ),
  tags: type('string[]').describe('Tags for the segment. Defaults to an empty array.'),
  creationDate: UnixMillisSchema.describe('Timestamp of when the segment was created'),
  lastModifiedDate: UnixMillisSchema.describe('Timestamp of when the segment was last modified'),
  key: type('string').describe('A unique key used to reference the segment'),
  'included?': type('string[]').describe(
    'An array of keys for included targets. Included individual targets are always segment members, regardless of segment rules. For list-based segments over 15,000 entries, also called big segments, this array is either empty or omitted.',
  ),
  'excluded?': type('string[]').describe(
    'An array of keys for excluded targets. Segment rules bypass individual excluded targets, so they will never be included based on rules. Excluded targets may still be included explicitly. This value is omitted for list-based segments over 15,000 entries, also called big segments.',
  ),
  'includedContexts?': type(SegmentTargetSchema).array(),
  'excludedContexts?': type(SegmentTargetSchema).array(),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  rules: type(UserSegmentRuleSchema)
    .array()
    .describe('An array of the targeting rules for this segment.'),
  version: type('number.integer').describe('Version of the segment'),
  deleted: type('boolean').describe('Whether the segment has been deleted'),
  '_access?': AccessSchema,
  '_flags?': type(FlagListingRepSchema)
    .array()
    .describe(
      'A list of flags targeting this segment. Only included when getting a single segment, using the <code>getSegment</code> endpoint.',
    ),
  'unbounded?': type('boolean').describe(
    'Whether this is a standard segment (<code>false</code>) or a big segment (<code>true</code>). Standard segments include rule-based segments and smaller list-based segments. Big segments include larger list-based segments and synced segments. If omitted, the segment is a standard segment.',
  ),
  'unboundedContextKind?': type('string').describe('For big segments, the targeted context kind.'),
  generation: type('number.integer').describe(
    'For big segments, how many times this segment has been created.',
  ),
  '_unboundedMetadata?': SegmentMetadataSchema.describe(
    'Details on the external data store backing this segment. Only applies to big segments.',
  ),
  '_external?': type('string').describe(
    'The external data store backing this segment. Only applies to synced segments.',
  ),
  '_externalLink?': type('string').describe(
    'The URL for the external data store backing this segment. Only applies to synced segments.',
  ),
  '_importInProgress?': type('boolean').describe(
    'Whether an import is currently in progress for the specified segment. Only applies to big segments.',
  ),
})

export type UserSegment = typeof UserSegmentSchema.infer

export const ExpandedResourceRepSchema = type({
  kind: type('string').describe('The type of resource'),
  'aiConfig?': AIConfigRepSchema,
  'experiment?': ExpandedExperimentRepSchema,
  'flag?': ExpandedFlagRepSchema,
  'segment?': UserSegmentSchema,
})

export type ExpandedResourceRep = typeof ExpandedResourceRepSchema.infer

export const ExpandableApprovalRequestResponseSchema = type({
  _id: type('string').describe('The ID of this approval request'),
  _version: type('number.integer').describe('Version of the approval request'),
  creationDate: UnixMillisSchema.describe('Timestamp of when the approval request was created'),
  serviceKind: ApprovalRequestServiceKindSchema.describe(
    'The approval service for this request. May be LaunchDarkly or an external approval service, such as ServiceNow or JIRA.',
  ),
  'requestorId?': type('string').describe('The ID of the member who requested the approval'),
  'description?': type('string').describe('A human-friendly name for the approval request'),
  reviewStatus: type("'approved' | 'declined' | 'pending'").describe(
    'Current status of the review of this approval request',
  ),
  allReviews: type(ReviewResponseSchema)
    .array()
    .describe('An array of individual reviews of this approval request'),
  notifyMemberIds: type('string[]').describe(
    'An array of member IDs. These members are notified to review the approval request.',
  ),
  'notifyTeamKeys?': type('string[]').describe(
    'An array of team keys, if teams were specified when the approval request was created. The members of these teams are listed in <code>notifyMemberIds</code>, resolved when the request was made. Team membership may have changed since then.',
  ),
  'appliedDate?': UnixMillisSchema.describe('Timestamp of when the approval request was applied'),
  'appliedByMemberId?': type('string').describe(
    'The member ID of the member who applied the approval request',
  ),
  'appliedByServiceTokenId?': type('string').describe(
    'The service token ID of the service token which applied the approval request',
  ),
  status: type("'pending' | 'completed' | 'failed' | 'scheduled'").describe(
    'Current status of the approval request',
  ),
  instructions: InstructionsSchema.describe(
    'List of instructions in semantic patch format to be applied to the feature flag',
  ),
  conflicts: type(ConflictSchema).array().describe('Details on any conflicting approval requests'),
  _links: type({ '[string]': 'unknown' }).describe(
    'The location and content type of related resources',
  ),
  'executionDate?': UnixMillisSchema.describe('Timestamp for when instructions will be executed'),
  'operatingOnId?': type('string').describe('ID of scheduled change to edit or delete'),
  'integrationMetadata?': IntegrationMetadataSchema.describe(
    'Details about the object in an external service corresponding to this approval request, such as a ServiceNow change request or a JIRA ticket, if an external approval service is being used',
  ),
  'source?': CopiedFromEnvSchema.describe('Details about the source feature flag, if copied'),
  'customWorkflowMetadata?': CustomWorkflowMetaSchema.describe(
    'Details about the custom workflow, if this approval request is part of a custom workflow',
  ),
  'resourceId?': type('string').describe('String representation of a resource'),
  'approvalSettings?': ApprovalSettingsSchema.describe('The settings for this approval'),
  'project?': ProjectSchema.describe('Project the approval request belongs to'),
  'environments?': type(EnvironmentSchema)
    .array()
    .describe('List of environments the approval impacts'),
  'flag?': ExpandedFlagRepSchema.describe('Flag the approval request belongs to'),
  'resource?': ExpandedResourceRepSchema.describe('Resource the approval request belongs to'),
})

export type ExpandableApprovalRequestResponse = typeof ExpandableApprovalRequestResponseSchema.infer

export const ExpandableApprovalRequestsResponseSchema = type({
  items: type(ExpandableApprovalRequestResponseSchema)
    .array()
    .describe('An array of approval requests'),
  totalCount: type('number.integer').describe('Total number of approval requests'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type ExpandableApprovalRequestsResponse =
  typeof ExpandableApprovalRequestsResponseSchema.infer

export const FlagRepSchema = type({
  'targetingRule?': type('string').describe('The targeting rule'),
  'targetingRuleDescription?': type('string').describe('The rule description'),
  'targetingRuleClauses?': type('unknown[]').describe(
    'An array of clauses used for individual targeting based on attributes',
  ),
  'flagConfigVersion?': type('number.integer').describe('The flag version'),
  'notInExperimentVariationId?': type('string').describe(
    'The ID of the variation to route traffic not part of the experiment analysis to',
  ),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type FlagRep = typeof FlagRepSchema.infer

export const MetricV2RepSchema = type({
  key: type('string').describe('The metric key'),
  '_versionId?': type('string').describe('The version ID of the metric'),
  name: type('string').describe('The metric name'),
  kind: type("'pageview' | 'click' | 'custom' | 'trace'").describe(
    'The kind of event the metric tracks',
  ),
  'isNumeric?': type('boolean').describe(
    'For custom metrics, whether to track numeric changes in value against a baseline (<code>true</code>) or to track a conversion when an end user takes an action (<code>false</code>).',
  ),
  'unitAggregationType?': type("'sum' | 'average' | 'count_distinct'").describe(
    'The type of unit aggregation to use for the metric',
  ),
  'analysisType?': type("'mean' | 'percentile'").describe('The method for analyzing metric events'),
  'eventKey?': type('string').describe(
    'The event key sent with the metric. Only relevant for custom metrics.',
  ),
  'analysisUnit?': type('string').describe(
    'The context kind used as the analysis unit for this metric in the experiment iteration',
  ),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type MetricV2Rep = typeof MetricV2RepSchema.infer

export const ParameterRepSchema = type({ 'variationId?': 'string', 'flagKey?': 'string' })

export type ParameterRep = typeof ParameterRepSchema.infer

export const TreatmentRepSchema = type({
  '_id?': type('string').describe('The treatment ID. This is the variation ID from the flag.'),
  name: type('string').describe('The treatment name. This is the variation name from the flag.'),
  allocationPercent: type('string').describe(
    'The percentage of traffic allocated to this treatment during the iteration',
  ),
  'baseline?': type('boolean').describe(
    'Whether this treatment is the baseline to compare other treatments against',
  ),
  'parameters?': type(ParameterRepSchema)
    .array()
    .describe('Details on the flag and variation used for this treatment'),
  'assignmentVariantId?': type('string').describe(
    'The variant identifier in the warehouse-native assignment source that maps to this treatment',
  ),
})

export type TreatmentRep = typeof TreatmentRepSchema.infer

export const LayerSnapshotRepSchema = type({
  key: type('string').describe('Key of the layer the experiment was part of'),
  name: type('string').describe('Layer name at the time this experiment iteration was stopped'),
  reservationPercent: type('number.integer').describe(
    'Percent of layer traffic that was reserved in the layer for this experiment iteration',
  ),
  otherReservationPercent: type('number.integer').describe(
    'Percent of layer traffic that was reserved for other experiments in the same environment, when this experiment iteration was stopped',
  ),
})

export type LayerSnapshotRep = typeof LayerSnapshotRepSchema.infer

export const IterationAssignmentDataSourceRepSchema = type({
  key: type('string').describe('The key of the assignment data source used for this iteration'),
  name: type('string').describe('The display name of the assignment data source'),
  experimentId: type('string').describe('The experiment identifier in the assignment data source'),
  'startTime?': UnixMillisSchema.describe(
    'The start of the assignment data window, in Unix milliseconds',
  ),
  'endTime?': UnixMillisSchema.describe(
    'The end of the assignment data window, in Unix milliseconds',
  ),
})

export type IterationAssignmentDataSourceRep = typeof IterationAssignmentDataSourceRepSchema.infer

export const IterationRepSchema = type({
  '_id?': type('string').describe('The iteration ID'),
  hypothesis: type('string').describe('The expected outcome of this experiment'),
  status: type("'not_started' | 'running' | 'stopped'").describe(
    'The status of the iteration: <code>not_started</code>, <code>running</code>, <code>stopped</code>',
  ),
  createdAt: UnixMillisSchema.describe('Timestamp of when the iteration was created'),
  'startedAt?': UnixMillisSchema.describe('Timestamp of when the iteration started'),
  'endedAt?': UnixMillisSchema.describe('Timestamp of when the iteration ended'),
  'winningTreatmentId?': type('string').describe(
    'The ID of the treatment chosen when the experiment stopped',
  ),
  'winningReason?': type('string').describe('The reason you stopped the experiment'),
  'canReshuffleTraffic?': type('boolean').describe(
    'Whether the experiment may reassign traffic to different variations when the experiment audience changes (true) or must keep all traffic assigned to its initial variation (false).',
  ),
  'flags?': type({ '[string]': FlagRepSchema }).describe(
    'Details on the flag used in this experiment',
  ),
  'reallocationFrequencyMillis?': type('number.integer').describe(
    'The cadence (in milliseconds) to update the allocation. Only present for multi-armed bandits.',
  ),
  'version?': type('number.integer').describe('The current version that the iteration is on'),
  'primaryMetric?': DependentMetricOrMetricGroupRepSchema.describe(
    'Deprecated, use <code>primarySingleMetric</code> and <code>primaryFunnel</code> instead. Details on the primary metric for this experiment.',
  ),
  'primarySingleMetric?': MetricV2RepSchema.describe(
    'Details on the primary metric for this experiment',
  ),
  'primaryFunnel?': DependentMetricGroupRepWithMetricsSchema.describe(
    'Details on the primary funnel group for this experiment',
  ),
  'randomizationUnit?': type('string').describe('The unit of randomization for this iteration'),
  'attributes?': type('string[]').describe(
    'The attributes this iteration slices results by, whose values come from flag evaluation events.',
  ),
  'treatments?': type(TreatmentRepSchema)
    .array()
    .describe('Details on the variations you are testing in the experiment'),
  'secondaryMetrics?': type(MetricV2RepSchema)
    .array()
    .describe(
      'Deprecated, use <code>metrics</code> instead. Details on the secondary metrics for this experiment.',
    ),
  'metrics?': type(DependentMetricOrMetricGroupRepSchema)
    .array()
    .describe('Details on the metrics for this experiment'),
  'layerSnapshot?': LayerSnapshotRepSchema.describe(
    'Snapshot of the layer state on iteration stop, if part of a layer. Otherwise omitted.',
  ),
  'covariateInfo?': CovariateInfoRepSchema.describe(
    'Details of the covariate file for stratified sampling',
  ),
  'assignmentDataSource?': IterationAssignmentDataSourceRepSchema.describe(
    'The custom assignment data source configuration for this iteration',
  ),
})

export type IterationRep = typeof IterationRepSchema.infer

export const FieldActionSchema = type('string')

export type FieldAction = typeof FieldActionSchema.infer

export const MutableFieldsByStatusRepSchema = type({
  'not_started?': type({ '[string]': type(FieldActionSchema).array() }),
  'running?': type({ '[string]': type(FieldActionSchema).array() }),
  'stopped?': type({ '[string]': type(FieldActionSchema).array() }),
})

export type MutableFieldsByStatusRep = typeof MutableFieldsByStatusRepSchema.infer

export const ExperimentSchema = type({
  '_id?': type('string').describe('The experiment ID'),
  key: type('string').describe('The experiment key'),
  name: type('string').describe('The experiment name'),
  'description?': type('string').describe('The experiment description'),
  _maintainerId: type('string').describe('The ID of the member who maintains this experiment.'),
  _creationDate: UnixMillisSchema.describe('Timestamp of when the experiment was created'),
  environmentKey: 'string',
  'methodology?': type("'bayesian' | 'frequentist' | 'export_only'").describe(
    'The results analysis approach.',
  ),
  'dataSource?': type("'launchdarkly' | 'snowflake'").describe(
    'The source of metric data in order to analyze results. Defaults to "launchdarkly" when not provided.',
  ),
  'assignmentSourceType?': type(
    "'launchdarkly' | 'snowflake' | 'databricks' | 'redshift' | 'bigquery' | 'clickhouse'",
  ).describe(
    'The source of assignment data for this experiment. Defaults to "launchdarkly" when not provided.',
  ),
  'archivedDate?': UnixMillisSchema.describe('Timestamp of when the experiment was archived'),
  'tags?': type('string[]').describe('Tags for the experiment'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'holdoutId?': type('string').describe('The holdout ID'),
  'currentIteration?': IterationRepSchema.describe('Details on the current iteration'),
  'type?': type('string').describe('The experiment type'),
  '_access?': AccessSchema.describe(
    'Details on the allowed and denied actions for this experiment',
  ),
  'draftIteration?': IterationRepSchema.describe(
    'Details on the current iteration. This iteration may be already started, or may still be a draft.',
  ),
  'previousIterations?': type(IterationRepSchema)
    .array()
    .describe('Details on the previous iterations for this experiment.'),
  'analysisConfig?': AnalysisConfigRepSchema.describe(
    'Details of the Analysis Configuration for this experiment.',
  ),
  'mutableFieldsByStatus?': MutableFieldsByStatusRepSchema.describe(
    'Fields that can be changed for each iteration status.',
  ),
})

export type Experiment = typeof ExperimentSchema.infer

export const ExperimentAllocationRepSchema = type({
  defaultVariation: 'number.integer',
  canReshuffle: 'boolean',
})

export type ExperimentAllocationRep = typeof ExperimentAllocationRepSchema.infer

export const ExperimentCollectionRepSchema = type({
  items: type(ExperimentSchema).array().describe('An array of experiments'),
  'total_count?': type('number.integer').describe(
    'The total number of experiments in this project and environment. Does not include legacy experiments.',
  ),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type ExperimentCollectionRep = typeof ExperimentCollectionRepSchema.infer

export const ExperimentEnabledPeriodRepSchema = type({
  'startDate?': UnixMillisSchema,
  'stopDate?': UnixMillisSchema,
})

export type ExperimentEnabledPeriodRep = typeof ExperimentEnabledPeriodRepSchema.infer

export const ExperimentEnvironmentSettingRepSchema = type({
  'startDate?': UnixMillisSchema,
  'stopDate?': UnixMillisSchema,
  'enabledPeriods?': type(ExperimentEnabledPeriodRepSchema).array(),
})

export type ExperimentEnvironmentSettingRep = typeof ExperimentEnvironmentSettingRepSchema.infer

export const ModificationSchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type Modification = typeof ModificationSchema.infer

export const FilterSchema = type({
  type: type("'group' | 'contextAttribute' | 'eventProperty'").describe(
    'Filter type. One of [contextAttribute, eventProperty, group]',
  ),
  'attribute?': type('string').describe(
    'If not a group node, the context attribute name or event property name to filter on',
  ),
  op: OperatorSchema.describe('The function to perform'),
  values: type('unknown[]').describe(
    'The context attribute / event property values or group member nodes',
  ),
  'contextKind?': type('string').describe('For context attribute filters, the context kind.'),
  negate: type('boolean').describe(
    "If set, then take the inverse of the operator. 'in' becomes 'not in'.",
  ),
})

export type Filter = typeof FilterSchema.infer

export const MetricEventDefaultRepSchema = type({
  'disabled?': type('boolean').describe(
    'Whether to disable defaulting missing unit events when calculating results. Defaults to false',
  ),
  'value?': type('number').describe(
    'The default value applied to missing unit events. Set to 0 when <code>disabled</code> is false. No other values are currently supported.',
  ),
})

export type MetricEventDefaultRep = typeof MetricEventDefaultRepSchema.infer

export const UrlMatcherSchema = type({ '[string]': 'unknown' })

export type UrlMatcher = typeof UrlMatcherSchema.infer

export const UrlMatchersSchema = type(UrlMatcherSchema).array()

export type UrlMatchers = typeof UrlMatchersSchema.infer

export const MetricDenominatorRepSchema = type({
  'eventName?': type('string').describe('The warehouse event column for the denominator'),
  'isNumeric?': type('boolean').describe('Whether the denominator aggregates a numeric value'),
  'unitAggregationType?': type('string').describe(
    'How individual unit values are aggregated for the denominator',
  ),
  'unitAggregationField?': type('string').describe(
    'The column to count distinct values of; required when unitAggregationType is count_distinct',
  ),
  'valueColumn?': type('string').describe(
    'For a numeric denominator, the column holding the numeric value',
  ),
  'dataSource?': MetricDataSourceRefRepSchema.describe(
    "The data source for the denominator events. Uses 'launchdarkly-hosted' for SDK-tracked events.",
  ),
  'filters?': FilterSchema.describe(
    'Optional filters to narrow which denominator events are included',
  ),
  'windowStartOffset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Start of the measurement window in milliseconds'),
  'windowEndOffset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('End of the measurement window in milliseconds'),
  'winsorLowerPercentile?': type('number').describe(
    'Lower winsorization percentile in the open interval (0, 100)',
  ),
  'winsorUpperPercentile?': type('number').describe(
    'Upper winsorization percentile in the open interval (0, 100)',
  ),
  'winsorIncludeImputed?': type('boolean').describe(
    'When true, the percentile bound calculation includes imputed zeros',
  ),
})

export type MetricDenominatorRep = typeof MetricDenominatorRepSchema.infer

export const MetricListingRepSchema = type({
  'experimentCount?': type('number.integer').describe(
    'The number of experiments using this metric',
  ),
  'metricGroupCount?': type('number.integer').describe(
    'The number of metric groups using this metric',
  ),
  'activeExperimentCount?': type('number.integer').describe(
    'The number of active experiments using this metric',
  ),
  'activeGuardedRolloutCount?': type('number.integer').describe(
    'The number of active guarded rollouts using this metric',
  ),
  _id: type('string').describe('The ID of this metric'),
  _versionId: type('string').describe('The version ID of the metric'),
  '_version?': type('number.integer').describe('Version of the metric'),
  key: type('string').describe('A unique key to reference the metric'),
  name: type('string').describe('A human-friendly name for the metric'),
  kind: type("'pageview' | 'click' | 'custom' | 'trace'").describe(
    'The kind of event the metric tracks',
  ),
  '_attachedFlagCount?': type('number.integer').describe(
    'The number of feature flags currently attached to this metric',
  ),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  '_site?': LinkSchema.describe('Details on how to access the metric in the LaunchDarkly UI'),
  '_access?': AccessSchema.describe('Details on the allowed and denied actions for this metric'),
  tags: type('string[]').describe('Tags for the metric'),
  _creationDate: UnixMillisSchema.describe('Timestamp of when the metric was created'),
  'lastModified?': ModificationSchema,
  'maintainerId?': type('string').describe('The ID of the member who maintains this metric'),
  '_maintainer?': MemberSummarySchema.describe('Details on the member who maintains this metric'),
  'description?': type('string').describe('Description of the metric'),
  'category?': type('string').describe('The category of the metric'),
  'isNumeric?': type('boolean').describe(
    'For custom and trace metrics, whether to track numeric changes in value against a baseline (<code>true</code>) or to track a conversion when an end user takes an action (<code>false</code>).',
  ),
  'successCriteria?': type("'HigherThanBaseline' | 'LowerThanBaseline'").describe(
    'For custom and trace metrics, the success criteria',
  ),
  'unit?': type('string').describe('For numeric custom and trace metrics, the unit of measure'),
  'eventKey?': type('string').describe('For custom metrics, the event key to use in your code'),
  'randomizationUnits?': type('string[]').describe(
    'Deprecated, use <code>analysisUnits</code> instead.',
  ),
  'analysisUnits?': type('string[]').describe(
    'An array of analysis units allowed for this metric.',
  ),
  'filters?': FilterSchema.describe(
    'The filters narrowing down the audience based on context attributes or event properties.',
  ),
  'unitAggregationType?': type("'average' | 'sum' | 'count_distinct'").describe(
    'The method by which multiple unit event values are aggregated',
  ),
  'analysisType?': type("'mean' | 'percentile'").describe('The method for analyzing metric events'),
  'percentileValue?': type('number.integer').describe(
    'The percentile for the analysis method. An integer denoting the target percentile between 0 and 100. Required when <code>analysisType</code> is <code>percentile</code>.',
  ),
  'eventDefault?': MetricEventDefaultRepSchema,
  dataSource: MetricDataSourceRefRepSchema,
  'lastSeen?': UnixMillisSchema.describe(
    'Timestamp of most recent data for this metric, at one-hour fidelity',
  ),
  'archived?': type('boolean').describe('Whether the metric version is archived'),
  'archivedAt?': UnixMillisSchema.describe('Timestamp when the metric version was archived'),
  'selector?': type('string').describe('For click metrics, the CSS selectors'),
  'urls?': UrlMatchersSchema.describe('For click and pageview metrics, the target URLs'),
  'windowStartOffset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "Not yet implemented - The start of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
    ),
  'windowEndOffset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "Not yet implemented - The end of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
    ),
  'winsorLowerPercentile?': type('number').describe(
    'Lower winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, defines a two-sided clamp range. Otherwise lower-only winsorization.',
  ),
  'winsorUpperPercentile?': type('number').describe(
    'Upper winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, must be greater than winsorLowerPercentile.',
  ),
  'winsorIncludeImputed?': type('boolean').describe(
    "When true, the percentile bound calculation includes imputed zeros. Only meaningful when at least one bound is set and the metric includes units that didn't send events.",
  ),
  'traceQuery?': type('string').describe(
    'For trace metrics, the trace query to use for the metric.',
  ),
  'traceValueLocation?': type('string').describe(
    'For trace metrics, the location in the trace to use for numeric values.',
  ),
  'unitAggregationField?': type('string').describe(
    'For count_distinct metrics, the column to count distinct values of',
  ),
  'denominator?': MetricDenominatorRepSchema.describe(
    'For ratio metrics, the denominator event configuration',
  ),
})

export type MetricListingRep = typeof MetricListingRepSchema.infer

export const LegacyExperimentRepSchema = type({
  'metricKey?': 'string',
  '_metric?': MetricListingRepSchema,
  'environments?': 'string[]',
  '_environmentSettings?': type({ '[string]': ExperimentEnvironmentSettingRepSchema }),
})

export type LegacyExperimentRep = typeof LegacyExperimentRepSchema.infer

export const ExperimentInfoRepSchema = type({
  baselineIdx: 'number.integer',
  items: type(LegacyExperimentRepSchema).array(),
})

export type ExperimentInfoRep = typeof ExperimentInfoRepSchema.infer

export const ExperimentPatchInputSchema = type({
  'comment?': type('string').describe('Optional comment describing the update'),
  instructions: InstructionsSchema.describe(
    'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element.',
  ),
})

export type ExperimentPatchInput = typeof ExperimentPatchInputSchema.infer

export const MetricInputSchema = type({
  key: type('string').describe('The metric key'),
  'isGroup?': type('boolean').describe(
    'Whether this is a metric group (true) or a metric (false). Defaults to false',
  ),
  'primary?': type('boolean').describe(
    'Deprecated, use <code>primarySingleMetricKey</code> and <code>primaryFunnelKey</code>. Whether this is a primary metric (true) or a secondary metric (false)',
  ),
  'analysisUnit?': type('string').describe(
    "The analysis unit to use for this metric. If omitted, analysis uses the iteration's randomization unit.",
  ),
})

export type MetricInput = typeof MetricInputSchema.infer

export const MetricsInputSchema = type(MetricInputSchema).array()

export type MetricsInput = typeof MetricsInputSchema.infer

export const TreatmentParameterInputSchema = type({
  flagKey: type('string').describe('The flag key'),
  variationId: type('string').describe('The ID of the flag variation'),
})

export type TreatmentParameterInput = typeof TreatmentParameterInputSchema.infer

export const TreatmentInputSchema = type({
  name: type('string').describe('The treatment name'),
  baseline: type('boolean').describe(
    'Whether this treatment is the baseline to compare other treatments against',
  ),
  allocationPercent: type('string').describe(
    'The percentage of traffic allocated to this treatment during the iteration',
  ),
  parameters: type(TreatmentParameterInputSchema)
    .array()
    .describe('Details on the flag and variation to use for this treatment'),
  'assignmentVariantId?': type('string').describe(
    'The variant identifier in the warehouse-native assignment source that maps to this treatment',
  ),
})

export type TreatmentInput = typeof TreatmentInputSchema.infer

export const TreatmentsInputSchema = type(TreatmentInputSchema).array()

export type TreatmentsInput = typeof TreatmentsInputSchema.infer

export const FlagInputSchema = type({
  ruleId: type('string').describe(
    'The ID of the variation or rollout of the flag to use. Use "fallthrough" for the default targeting behavior when the flag is on.',
  ),
  flagConfigVersion: type('number.integer').describe('The flag version'),
  'notInExperimentVariationId?': type('string').describe(
    'The ID of the variation to route traffic not part of the experiment analysis to. Defaults to variation ID of baseline treatment, if set.',
  ),
})

export type FlagInput = typeof FlagInputSchema.infer

export const FlagsInputSchema = type({ '[string]': FlagInputSchema })

export type FlagsInput = typeof FlagsInputSchema.infer

export const IterationInputSchema = type({
  hypothesis: type('string').describe('The expected outcome of this experiment'),
  'canReshuffleTraffic?': type('boolean').describe(
    'Whether to allow the experiment to reassign traffic to different variations when you increase or decrease the traffic in your experiment audience (true) or keep all traffic assigned to its initial variation (false). Defaults to true.',
  ),
  metrics: MetricsInputSchema.describe('Details on the metrics for this experiment'),
  'primarySingleMetricKey?': type('string').describe(
    'The key of the primary metric for this experiment. Either <code>primarySingleMetricKey</code> or <code>primaryFunnelKey</code> must be present.',
  ),
  'primaryFunnelKey?': type('string').describe(
    'The key of the primary funnel group for this experiment. Either <code>primarySingleMetricKey</code> or <code>primaryFunnelKey</code> must be present.',
  ),
  treatments: TreatmentsInputSchema.describe(
    'Details on the variations you are testing in the experiment. You establish these variations in feature flags, and then reuse them in experiments.',
  ),
  flags: FlagsInputSchema.describe(
    'Details on the feature flag and targeting rules for this iteration',
  ),
  'assignmentDataSource?': AssignmentDataSourceInputSchema.describe(
    'Details on the custom assignment data source configuration for this iteration',
  ),
  'randomizationUnit?': type('string').describe(
    'The unit of randomization for this iteration. Defaults to user.',
  ),
  'reallocationFrequencyMillis?': type('number.integer').describe(
    'The cadence (in milliseconds) to update the allocation.',
  ),
  'covariateId?': type('string').describe('The ID of the covariate CSV'),
  'attributes?': type('string[]').describe(
    "The attributes that this iteration's results can be sliced by, whose values come from flag evaluation events",
  ),
})

export type IterationInput = typeof IterationInputSchema.infer

export const ExperimentPostSchema = type({
  name: type('string').describe('The experiment name'),
  'description?': type('string').describe('The experiment description'),
  'maintainerId?': type('string').describe('The ID of the member who maintains this experiment'),
  key: type('string').describe('The experiment key'),
  iteration: IterationInputSchema.describe('Details on the construction of the initial iteration'),
  'holdoutId?': type('string').describe('The ID of the holdout'),
  'tags?': type('string[]').describe('Tags for the experiment'),
  'methodology?': type("'bayesian' | 'frequentist' | 'export_only'").describe(
    'The results analysis approach. Defaults to "frequentist" when not provided, or "bayesian" for multi-armed bandit experiments.',
  ),
  'analysisConfig?': AnalysisConfigInputSchema.describe(
    'Details of the Analysis Configuration for this experiment',
  ),
  'dataSource?': type("'launchdarkly' | 'snowflake'").describe(
    'The source of metric data in order to analyze results. Defaults to "launchdarkly" when not provided.',
  ),
  'type?': type("'experiment' | 'mab' | 'holdout'").describe('The type of experiment.'),
})

export type ExperimentPost = typeof ExperimentPostSchema.infer

export const ResourceIdSchema = type({
  'environmentKey?': type('string').describe('The environment key'),
  'flagKey?': type('string').describe('Deprecated, use <code>key</code> instead'),
  'key?': type('string').describe('The key of the flag or segment'),
  'kind?': ResourceKindSchema.describe(
    'The type of resource, <code>flag</code> or <code>segment</code>',
  ),
  'projectKey?': type('string').describe('The project key'),
})

export type ResourceId = typeof ResourceIdSchema.infer

export const ExpiringTargetSchema = type({
  _id: type('string').describe('The ID of this expiring target'),
  _version: type('number.integer').describe('The version of this expiring target'),
  expirationDate: UnixMillisSchema.describe('A timestamp for when the target expires'),
  contextKind: type('string').describe('The context kind of the context to be removed'),
  contextKey: type('string').describe('A unique key used to represent the context to be removed'),
  'targetType?': type('string').describe(
    "A segment's target type, <code>included</code> or <code>excluded</code>. Included when expiring targets are updated on a segment.",
  ),
  'variationId?': type('string').describe(
    'A unique ID used to represent the flag variation. Included when expiring targets are updated on a feature flag.',
  ),
  _resourceId: ResourceIdSchema.describe(
    'Details on the segment or flag this expiring target belongs to, its environment, and its project',
  ),
})

export type ExpiringTarget = typeof ExpiringTargetSchema.infer

export const ExpiringTargetErrorSchema = type({
  instructionIndex: type('number.integer').describe(
    'The index of the PATCH instruction where the error occurred',
  ),
  message: type('string').describe('The error message related to a failed PATCH instruction'),
})

export type ExpiringTargetError = typeof ExpiringTargetErrorSchema.infer

export const ExpiringTargetGetResponseSchema = type({
  items: type(ExpiringTargetSchema).array().describe('A list of expiring targets'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type ExpiringTargetGetResponse = typeof ExpiringTargetGetResponseSchema.infer

export const ExpiringTargetPatchResponseSchema = type({
  items: type(ExpiringTargetSchema).array().describe('A list of the results from each instruction'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'totalInstructions?': 'number.integer',
  'successfulInstructions?': 'number.integer',
  'failedInstructions?': 'number.integer',
  'errors?': type(ExpiringTargetErrorSchema).array(),
})

export type ExpiringTargetPatchResponse = typeof ExpiringTargetPatchResponseSchema.infer

export const ResourceIDResponseSchema = type({
  'kind?': 'string',
  'projectKey?': 'string',
  'environmentKey?': 'string',
  'flagKey?': 'string',
  'key?': 'string',
})

export type ResourceIDResponse = typeof ResourceIDResponseSchema.infer

export const ExpiringUserTargetItemSchema = type({
  _id: type('string').describe('The ID of this expiring user target'),
  _version: type('number.integer').describe('The version of this expiring user target'),
  expirationDate: UnixMillisSchema.describe('A timestamp for when the user target expires'),
  userKey: type('string').describe('A unique key used to represent the user'),
  'targetType?': type('string').describe(
    "A segment's target type. Included when expiring user targets are updated on a segment.",
  ),
  'variationId?': type('string').describe(
    'A unique key used to represent the flag variation. Included when expiring user targets are updated on a feature flag.',
  ),
  _resourceId: ResourceIDResponseSchema.describe(
    'Details on the resource from which the user is expiring',
  ),
})

export type ExpiringUserTargetItem = typeof ExpiringUserTargetItemSchema.infer

export const ExpiringUserTargetGetResponseSchema = type({
  items: type(ExpiringUserTargetItemSchema).array().describe('An array of expiring user targets'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type ExpiringUserTargetGetResponse = typeof ExpiringUserTargetGetResponseSchema.infer

export const ExpiringUserTargetPatchResponseSchema = type({
  items: type(ExpiringUserTargetItemSchema).array().describe('An array of expiring user targets'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'totalInstructions?': type('number.integer').describe(
    'The total count of instructions sent in the PATCH request',
  ),
  'successfulInstructions?': type('number.integer').describe(
    'The total count of successful instructions sent in the PATCH request',
  ),
  'failedInstructions?': type('number.integer').describe(
    'The total count of the failed instructions sent in the PATCH request',
  ),
  'errors?': type(ExpiringTargetErrorSchema)
    .array()
    .describe('An array of error messages for the failed instructions'),
})

export type ExpiringUserTargetPatchResponse = typeof ExpiringUserTargetPatchResponseSchema.infer

export const InitiatorRepSchema = type({
  'name?': type('string').describe('The name of the member who initiated the export'),
  'email?': type('string').describe('The email address of the member who initiated the export'),
})

export type InitiatorRep = typeof InitiatorRepSchema.infer

export const ExportSchema = type({
  id: type('string').describe('The export ID'),
  segmentKey: type('string').describe('The segment key'),
  creationTime: UnixMillisSchema.describe('Timestamp of when this export was created'),
  status: type('string').describe('The export status'),
  sizeBytes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The export size, in bytes'),
  size: type('string').describe('The export size, with units'),
  initiator: InitiatorRepSchema.describe('Details on the member who initiated the export'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources, including the location of the exported file',
  ),
})

export type Export = typeof ExportSchema.infer

export const ExtinctionSchema = type({
  revision: type('string').describe(
    'The identifier for the revision where flag became extinct. For example, a commit SHA.',
  ),
  message: type('string').describe(
    'Description of the extinction. For example, the commit message for the revision.',
  ),
  time: UnixMillisSchema.describe('Time of extinction'),
  flagKey: type('string').describe('The feature flag key'),
  projKey: type('string').describe('The project key'),
})

export type Extinction = typeof ExtinctionSchema.infer

export const ExtinctionCollectionRepSchema = type({
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  items: type({ '[string]': type(ExtinctionSchema).array() }).describe(
    'An array of extinction events',
  ),
})

export type ExtinctionCollectionRep = typeof ExtinctionCollectionRepSchema.infer

export const ExtinctionListPostSchema = type(ExtinctionSchema).array()

export type ExtinctionListPost = typeof ExtinctionListPostSchema.infer

export const MaintainerTeamSchema = type({
  key: type('string').describe('The key of the maintainer team'),
  name: type('string').describe('A human-friendly name for the maintainer team'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type MaintainerTeam = typeof MaintainerTeamSchema.infer

export const FlagMigrationSettingsRepSchema = type({
  'contextKind?': type('string').describe(
    'The context kind targeted by this migration flag. Only applicable for six-stage migrations.',
  ),
  'stageCount?': type('number.integer').describe('The number of stages for this migration flag'),
})

export type FlagMigrationSettingsRep = typeof FlagMigrationSettingsRepSchema.infer

export const StaleFlagDataSchema = type({
  'readyForCodeRemoval?': type('boolean').describe('Whether the flag is ready for code removal'),
  'readyToArchive?': type('boolean').describe('Whether the flag is ready to be archived'),
  'cleanupId?': type('string').describe(
    'If a third-party system helps clean up the flag, the ID from that system',
  ),
})

export type StaleFlagData = typeof StaleFlagDataSchema.infer

export const TargetSchema = type({
  values: type('string[]').describe(
    'A list of the keys for targets that will receive this variation because of individual targeting',
  ),
  variation: type('number.integer').describe(
    'The index, from the array of variations for this flag, of the variation to serve this list of targets',
  ),
  'contextKind?': type('string').describe('The context kind of the individual target'),
})

export type Target = typeof TargetSchema.infer

export const WeightedVariationSchema = type({
  variation: 'number.integer',
  weight: 'number.integer',
  '_untracked?': 'boolean',
})

export type WeightedVariation = typeof WeightedVariationSchema.infer

export const RolloutSchema = type({
  variations: type(WeightedVariationSchema).array(),
  'experimentAllocation?': ExperimentAllocationRepSchema,
  'seed?': 'number.integer',
  'bucketBy?': 'string',
  'contextKind?': 'string',
})

export type Rollout = typeof RolloutSchema.infer

export const RuleSchema = type({
  '_id?': type('string').describe('The flag rule ID'),
  'disabled?': type('boolean').describe('Whether the rule is disabled'),
  'variation?': type('number.integer').describe(
    'The index of the variation, from the array of variations for this flag',
  ),
  'rollout?': RolloutSchema.describe('Details on the percentage rollout, if it exists'),
  clauses: type(ClauseSchema)
    .array()
    .describe('An array of clauses used for individual targeting based on attributes'),
  trackEvents: type('boolean').describe(
    "Whether the SDK sends a detailed event for every evaluation of this rule, instead of only summary counts. Required for Data Export, but doesn't enable Data Export on its own.",
  ),
  'description?': type('string').describe('The rule description'),
  'ref?': 'string',
})

export type Rule = typeof RuleSchema.infer

export const VariationOrRolloutRepSchema = type({
  'variation?': type('number.integer').describe(
    'The index of the variation, from the array of variations for this flag',
  ),
  'rollout?': RolloutSchema.describe('Details on the percentage rollout, if it exists'),
})

export type VariationOrRolloutRep = typeof VariationOrRolloutRepSchema.infer

export const PrerequisiteSchema = type({ key: 'string', variation: 'number.integer' })

export type Prerequisite = typeof PrerequisiteSchema.infer

export const FlagSummarySchema = type({
  variations: AllVariationsSummarySchema.describe('A summary of the variations for this flag'),
  prerequisites: type('number.integer').describe('The number of prerequisites for this flag'),
})

export type FlagSummary = typeof FlagSummarySchema.infer

export const FlagConfigEvaluationSchema = type({ 'contextKinds?': 'string[]' })

export type FlagConfigEvaluation = typeof FlagConfigEvaluationSchema.infer

export const FlagConfigMigrationSettingsRepSchema = type({ 'checkRatio?': 'number.integer' })

export type FlagConfigMigrationSettingsRep = typeof FlagConfigMigrationSettingsRepSchema.infer

export const FeatureFlagConfigSchema = type({
  on: type('boolean').describe('Whether the flag is on'),
  archived: type('boolean').describe('Boolean indicating if the feature flag is archived'),
  salt: 'string',
  sel: 'string',
  lastModified: UnixMillisSchema.describe(
    'Timestamp of when the flag configuration was most recently modified',
  ),
  version: type('number.integer').describe('Version of the feature flag'),
  'targets?': type(TargetSchema)
    .array()
    .describe(
      "An array of the individual targets that will receive a specific variation based on their key. Individual targets with a context kind of 'user' are included here.",
    ),
  'contextTargets?': type(TargetSchema)
    .array()
    .describe(
      "An array of the individual targets that will receive a specific variation based on their key. Individual targets with context kinds other than 'user' are included here.",
    ),
  'rules?': type(RuleSchema)
    .array()
    .describe(
      'An array of the rules for how to serve a variation to specific targets based on their attributes',
    ),
  'fallthrough?': VariationOrRolloutRepSchema.describe(
    "Details on the variation or rollout to serve as part of the flag's default rule",
  ),
  'offVariation?': type('number.integer').describe(
    'The ID of the variation to serve when the flag is off',
  ),
  'prerequisites?': type(PrerequisiteSchema)
    .array()
    .describe(
      'An array of the prerequisite flags and their variations that are required before this flag takes effect',
    ),
  _site: LinkSchema.describe(
    'A link to access the flag configuration in the LaunchDarkly UI. The href is an opaque URL; do not parse or rely on its structure. Use resource keys or _links for programmatic navigation.',
  ),
  '_access?': AccessSchema.describe('Details on the allowed and denied actions for this flag'),
  _environmentName: type('string').describe('The environment name'),
  trackEvents: type('boolean').describe(
    "Whether the SDK sends a detailed event for every evaluation of this flag, across all rules, instead of only summary counts. Required for Data Export, but doesn't enable Data Export on its own.",
  ),
  trackEventsFallthrough: type('boolean').describe(
    "Whether the SDK sends a detailed event for every evaluation of this flag's default rule, instead of only summary counts. Required for Data Export, but doesn't enable Data Export on its own.",
  ),
  '_debugEventsUntilDate?': UnixMillisSchema,
  '_summary?': FlagSummarySchema.describe(
    'A summary of the prerequisites and variations for this flag',
  ),
  'evaluation?': FlagConfigEvaluationSchema.describe('Evaluation information for the flag'),
  'migrationSettings?': FlagConfigMigrationSettingsRepSchema.describe(
    'Migration-related settings for the flag configuration',
  ),
})

export type FeatureFlagConfig = typeof FeatureFlagConfigSchema.infer

export const FeatureFlagSchema = type({
  name: type('string').describe('A human-friendly name for the feature flag'),
  kind: type("'boolean' | 'multivariate'").describe('Kind of feature flag'),
  'description?': type('string').describe('Description of the feature flag'),
  key: type('string').describe('A unique key used to reference the flag in your code'),
  _version: type('number.integer').describe('Version of the feature flag'),
  creationDate: UnixMillisSchema.describe('Timestamp of flag creation date'),
  'includeInSnippet?': type('boolean').describe(
    'Deprecated, use <code>clientSideAvailability</code>. Whether this flag should be made available to the client-side JavaScript SDK',
  ),
  'clientSideAvailability?': ClientSideAvailabilitySchema.describe(
    'Which type of client-side SDKs the feature flag is available to',
  ),
  variations: type(VariationSchema)
    .array()
    .describe('An array of possible variations for the flag'),
  temporary: type('boolean').describe('Whether the flag is a temporary flag'),
  tags: type('string[]').describe('Tags for the feature flag'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'maintainerId?': type('string').describe('Associated maintainerId for the feature flag'),
  '_maintainer?': MemberSummarySchema.describe(
    'Associated maintainer member info for the feature flag',
  ),
  'maintainerTeamKey?': type('string').describe(
    'The key of the associated team that maintains this feature flag',
  ),
  '_maintainerTeam?': MaintainerTeamSchema.describe(
    'Associated maintainer team info for the feature flag',
  ),
  'goalIds?': type('string[]').describe('Deprecated, use <code>experiments</code> instead'),
  experiments: ExperimentInfoRepSchema.describe('Experimentation data for the feature flag'),
  customProperties: CustomPropertiesSchema.describe(
    'Metadata attached to the feature flag, in the form of the property key associated with a name and array of values for the metadata to associate with this flag. Typically used to store data related to an integration.',
  ),
  archived: type('boolean').describe('Boolean indicating if the feature flag is archived'),
  'archivedDate?': UnixMillisSchema.describe('If archived is true, date of archive'),
  'deprecated?': type('boolean').describe('Boolean indicating if the feature flag is deprecated'),
  'deprecatedDate?': UnixMillisSchema.describe('If deprecated is true, date of deprecation'),
  'defaults?': DefaultsSchema.describe(
    'The indices, from the array of variations, for the variations to serve by default when targeting is on and when targeting is off. These variations will be used for this flag in new environments. If omitted, the first and last variation will be used.',
  ),
  '_purpose?': 'string',
  'migrationSettings?': FlagMigrationSettingsRepSchema.describe(
    'Migration-related settings for the flag',
  ),
  'stale?': StaleFlagDataSchema.describe("Information about a flag's stale states"),
  'environments?': type({ '[string]': FeatureFlagConfigSchema }).describe(
    'Details on the environments for this flag. Only returned if the request is filtered by environment, using the <code>filterEnv</code> query parameter.',
  ),
})

export type FeatureFlag = typeof FeatureFlagSchema.infer

export const MigrationFlagStageCountSchema = type('number.integer')

export type MigrationFlagStageCount = typeof MigrationFlagStageCountSchema.infer

export const MigrationSettingsPostSchema = type({
  'contextKind?': type('string').describe(
    'Context kind for a migration with 6 stages, where data is being moved',
  ),
  stageCount: MigrationFlagStageCountSchema,
})

export type MigrationSettingsPost = typeof MigrationSettingsPostSchema.infer

export const FlagPrerequisitePostSchema = type({
  key: type('string').describe('Flag key of the prerequisite flag'),
  variationId: type('string').describe('ID of a variation of the prerequisite flag'),
})

export type FlagPrerequisitePost = typeof FlagPrerequisitePostSchema.infer

export const FeatureFlagBodySchema = type({
  name: type('string').describe('A human-friendly name for the feature flag'),
  key: type('string').describe('A unique key used to reference the flag in your code'),
  'description?': type('string').describe(
    'Description of the feature flag. Defaults to an empty string.',
  ),
  'includeInSnippet?': type('boolean').describe(
    'Deprecated, use <code>clientSideAvailability</code>. Whether this flag should be made available to the client-side JavaScript SDK. Defaults to <code>false</code>.',
  ),
  'clientSideAvailability?': ClientSideAvailabilityPostSchema.describe(
    'Which type of client-side SDKs the feature flag is available to',
  ),
  'variations?': type(VariationSchema)
    .array()
    .describe(
      'An array of possible variations for the flag. The variation values must be unique. If omitted, two boolean variations of <code>true</code> and <code>false</code> will be used.',
    ),
  'temporary?': type('boolean').describe(
    'Whether the flag is a temporary flag. Defaults to <code>true</code>.',
  ),
  'tags?': type('string[]').describe('Tags for the feature flag. Defaults to an empty array.'),
  'customProperties?': CustomPropertiesSchema.describe(
    'Metadata attached to the feature flag, in the form of the property key associated with a name and array of values for the metadata to associate with this flag. Typically used to store data related to an integration.',
  ),
  'defaults?': DefaultsSchema.describe(
    'The indices, from the array of variations, for the variations to serve by default when targeting is on and when targeting is off. These variations will be used for this flag in new environments. If omitted, the first and last variation will be used.',
  ),
  'purpose?': type("'migration' | 'holdout'").describe('Purpose of the flag'),
  'migrationSettings?': MigrationSettingsPostSchema.describe(
    'Settings relevant to flags where <code>purpose</code> is <code>migration</code>',
  ),
  'maintainerId?': type('string').describe('The ID of the member who maintains this feature flag'),
  'maintainerTeamKey?': type('string').describe(
    'The key of the team that maintains this feature flag',
  ),
  'initialPrerequisites?': type(FlagPrerequisitePostSchema)
    .array()
    .describe('Initial set of prerequisite flags for all environments'),
  'isFlagOn?': type('boolean').describe(
    'Whether to automatically turn the flag on across all environments at creation. Defaults to <code>false</code>.',
  ),
})

export type FeatureFlagBody = typeof FeatureFlagBodySchema.infer

export const FeatureFlagScheduledChangeSchema = type({
  _id: FeatureWorkflowIdSchema.describe('The ID of this scheduled change'),
  _creationDate: UnixMillisSchema.describe('Timestamp of when the scheduled change was created'),
  _maintainerId: type('string').describe('The ID of the scheduled change maintainer'),
  '_maintainerServiceTokenId?': type('string').describe(
    'The ID of the service token that created or updated this scheduled change',
  ),
  _version: type('number.integer').describe('Version of the scheduled change'),
  executionDate: UnixMillisSchema.describe('When the scheduled changes should be executed'),
  instructions: InstructionsSchema.describe(
    'The actions to perform on the execution date for these scheduled changes',
  ),
  'conflicts?': type('unknown').describe('Details on any conflicting scheduled changes'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type FeatureFlagScheduledChange = typeof FeatureFlagScheduledChangeSchema.infer

export const FeatureFlagScheduledChangesSchema = type({
  items: type(FeatureFlagScheduledChangeSchema).array().describe('Array of scheduled changes'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type FeatureFlagScheduledChanges = typeof FeatureFlagScheduledChangesSchema.infer

export const FeatureFlagStatusSchema = type({
  name: type("'new' | 'inactive' | 'active' | 'launched'").describe('Status of the flag'),
  'lastRequested?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of last time flag was requested'),
  'default?': type('unknown').describe('Default value seen from code'),
})

export type FeatureFlagStatus = typeof FeatureFlagStatusSchema.infer

export const FeatureFlagStatusAcrossEnvironmentsSchema = type({
  environments: type({ '[string]': FeatureFlagStatusSchema }).describe(
    'Flag status for environment.',
  ),
  key: type('string').describe('feature flag key'),
  _links: type({ '[string]': LinkSchema }),
})

export type FeatureFlagStatusAcrossEnvironments =
  typeof FeatureFlagStatusAcrossEnvironmentsSchema.infer

export const FlagStatusRepSchema = type({
  name: type("'new' | 'inactive' | 'active' | 'launched'").describe('Status of the flag'),
  'lastRequested?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of last time flag was requested'),
  'default?': type('unknown').describe('Default value seen from code'),
  _links: type({ '[string]': LinkSchema }),
})

export type FlagStatusRep = typeof FlagStatusRepSchema.infer

export const FeatureFlagStatusesSchema = type({
  _links: type({ '[string]': LinkSchema }),
  'items?': type(FlagStatusRepSchema).array(),
})

export type FeatureFlagStatuses = typeof FeatureFlagStatusesSchema.infer

export const FeatureFlagsSchema = type({
  items: type(FeatureFlagSchema).array().describe('An array of feature flags'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'totalCount?': type('number.integer').describe('The total number of flags'),
  'totalCountWithDifferences?': type('number.integer').describe(
    'The number of flags that have differences between environments. Only shown when query parameter <code>compare</code> is <code>true</code>.',
  ),
})

export type FeatureFlags = typeof FeatureFlagsSchema.infer

export const FileRepSchema = type({
  'filename?': type('string').describe('The imported file name, including the extension'),
  'status?': type('string').describe('The imported file status'),
})

export type FileRep = typeof FileRepSchema.infer

export const FlagConfigApprovalRequestResponseSchema = type({
  _id: type('string').describe('The ID of this approval request'),
  _version: type('number.integer').describe('Version of the approval request'),
  creationDate: UnixMillisSchema.describe('Timestamp of when the approval request was created'),
  serviceKind: ApprovalRequestServiceKindSchema.describe(
    'The approval service for this request. May be LaunchDarkly or an external approval service, such as ServiceNow or JIRA.',
  ),
  'requestorId?': type('string').describe('The ID of the member who requested the approval'),
  'description?': type('string').describe('A human-friendly name for the approval request'),
  reviewStatus: type("'approved' | 'declined' | 'pending'").describe(
    'Current status of the review of this approval request',
  ),
  allReviews: type(ReviewResponseSchema)
    .array()
    .describe('An array of individual reviews of this approval request'),
  notifyMemberIds: type('string[]').describe(
    'An array of member IDs. These members are notified to review the approval request.',
  ),
  'notifyTeamKeys?': type('string[]').describe(
    'An array of team keys, if teams were specified when the approval request was created. The members of these teams are listed in <code>notifyMemberIds</code>, resolved when the request was made. Team membership may have changed since then.',
  ),
  'appliedDate?': UnixMillisSchema.describe('Timestamp of when the approval request was applied'),
  'appliedByMemberId?': type('string').describe(
    'The member ID of the member who applied the approval request',
  ),
  'appliedByServiceTokenId?': type('string').describe(
    'The service token ID of the service token which applied the approval request',
  ),
  status: type("'pending' | 'completed' | 'failed' | 'scheduled'").describe(
    'Current status of the approval request',
  ),
  instructions: InstructionsSchema.describe(
    'List of instructions in semantic patch format to be applied to the feature flag',
  ),
  conflicts: type(ConflictSchema).array().describe('Details on any conflicting approval requests'),
  _links: type({ '[string]': 'unknown' }).describe(
    'The location and content type of related resources',
  ),
  'executionDate?': UnixMillisSchema.describe('Timestamp for when instructions will be executed'),
  'operatingOnId?': type('string').describe('ID of scheduled change to edit or delete'),
  'integrationMetadata?': IntegrationMetadataSchema.describe(
    'Details about the object in an external service corresponding to this approval request, such as a ServiceNow change request or a JIRA ticket, if an external approval service is being used',
  ),
  'source?': CopiedFromEnvSchema.describe('Details about the source feature flag, if copied'),
  'customWorkflowMetadata?': CustomWorkflowMetaSchema.describe(
    'Details about the custom workflow, if this approval request is part of a custom workflow',
  ),
})

export type FlagConfigApprovalRequestResponse = typeof FlagConfigApprovalRequestResponseSchema.infer

export const FlagConfigApprovalRequestsResponseSchema = type({
  items: type(FlagConfigApprovalRequestResponseSchema)
    .array()
    .describe('An array of approval requests'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type FlagConfigApprovalRequestsResponse =
  typeof FlagConfigApprovalRequestsResponseSchema.infer

export const FlagCopyConfigEnvironmentSchema = type({
  key: type('string').describe('The environment key'),
  'currentVersion?': type('number.integer').describe(
    'Optional flag version. If you include this, the operation only succeeds if the current flag version in the environment matches this version.',
  ),
})

export type FlagCopyConfigEnvironment = typeof FlagCopyConfigEnvironmentSchema.infer

export const FlagCopyConfigPostSchema = type({
  source: FlagCopyConfigEnvironmentSchema.describe('The source environment'),
  target: FlagCopyConfigEnvironmentSchema.describe('The target environment'),
  'comment?': type('string').describe('Optional comment'),
  'includedActions?': type(
    "'updateOn' | 'updateRules' | 'updateFallthrough' | 'updateOffVariation' | 'updatePrerequisites' | 'updateTargets' | 'updateFlagConfigMigrationSettings'",
  )
    .array()
    .describe(
      'Optional list of the flag changes to copy from the source environment to the target environment. You may include either <code>includedActions</code> or <code>excludedActions</code>, but not both. If you include neither, then all flag changes will be copied.',
    ),
  'excludedActions?': type(
    "'updateOn' | 'updateRules' | 'updateFallthrough' | 'updateOffVariation' | 'updatePrerequisites' | 'updateTargets' | 'updateFlagConfigMigrationSettings'",
  )
    .array()
    .describe(
      'Optional list of the flag changes NOT to copy from the source environment to the target environment. You may include either  <code>includedActions</code> or <code>excludedActions</code>, but not both. If you include neither, then all flag changes will be copied.',
    ),
})

export type FlagCopyConfigPost = typeof FlagCopyConfigPostSchema.infer

export const FollowFlagMemberSchema = type({
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  _id: type('string').describe("The member's ID"),
  'firstName?': type('string').describe("The member's first name"),
  'lastName?': type('string').describe("The member's last name"),
  role: type('string').describe(
    "The member's base role. If the member has no additional roles, this role will be in effect.",
  ),
  email: type('string').describe("The member's email address"),
})

export type FollowFlagMember = typeof FollowFlagMemberSchema.infer

export const FollowersPerFlagSchema = type({
  'flagKey?': type('string').describe('The flag key'),
  'followers?': type(FollowFlagMemberSchema)
    .array()
    .describe('A list of members who are following this flag'),
})

export type FollowersPerFlag = typeof FollowersPerFlagSchema.infer

export const FlagFollowersByProjEnvGetRepSchema = type({
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'items?': type(FollowersPerFlagSchema).array().describe('An array of flags and their followers'),
})

export type FlagFollowersByProjEnvGetRep = typeof FlagFollowersByProjEnvGetRepSchema.infer

export const FlagFollowersGetRepSchema = type({
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  items: type(FollowFlagMemberSchema)
    .array()
    .describe('An array of members who are following this flag'),
})

export type FlagFollowersGetRep = typeof FlagFollowersGetRepSchema.infer

export const FlagImportConfigurationPostSchema = type({
  config: FormVariableConfigSchema.describe(
    'The global configuration settings, as specified by the <code>formVariables</code> in the <code>manifest.json</code> for this configuration.',
  ),
  'tags?': type('string[]').describe('Tags to associate with the configuration'),
  'name?': type('string').describe('Name to identify the configuration'),
})

export type FlagImportConfigurationPost = typeof FlagImportConfigurationPostSchema.infer

export const FlagImportIntegrationLinksSchema = type({
  self: LinkSchema,
  parent: LinkSchema,
  project: LinkSchema,
})

export type FlagImportIntegrationLinks = typeof FlagImportIntegrationLinksSchema.infer

export const StatusResponseSchema = type({
  'integrationId?': 'string',
  'message?': 'string',
  'statusCode?': 'number.integer',
  'timestamp?': UnixMillisSchema,
})

export type StatusResponse = typeof StatusResponseSchema.infer

export const FlagImportStatusSchema = type({
  'status?': type("'complete' | 'importing' | 'pending' | 'failed' | 'partial'").describe(
    'The current status of the import integrations related import job',
  ),
  'lastImport?': UnixMillisSchema.describe(
    'Timestamp of when the most recent successful import occurred.',
  ),
  'lastError?': UnixMillisSchema.describe(
    'Timestamp of when the most recent import error occurred, if any',
  ),
  'errors?': type(StatusResponseSchema).array(),
})

export type FlagImportStatus = typeof FlagImportStatusSchema.infer

export const FlagImportIntegrationSchema = type({
  _links: FlagImportIntegrationLinksSchema.describe(
    'The location and content type of related resources',
  ),
  _id: type('string').describe('The integration ID'),
  integrationKey: type("'split' | 'unleash'").describe('The integration key'),
  projectKey: type('string').describe('The project key'),
  config: FormVariableConfigSchema.describe(
    'The configuration for the given import integration. Only included when requesting a single integration by ID. Refer to the <code>formVariables</code> field in the corresponding <code>manifest.json</code> for a full list of fields for each integration.',
  ),
  tags: type('string[]').describe('List of tags for this configuration'),
  name: type('string').describe('Name of the configuration'),
  version: type('number.integer').describe('Version of the current configuration'),
  '_access?': AccessSchema.describe(
    'Details on the allowed and denied actions for this configuration',
  ),
  _status: FlagImportStatusSchema.describe('Details on the status of the import job'),
})

export type FlagImportIntegration = typeof FlagImportIntegrationSchema.infer

export const FlagImportIntegrationCollectionLinksSchema = type({
  self: LinkSchema,
  'parent?': LinkSchema,
})

export type FlagImportIntegrationCollectionLinks =
  typeof FlagImportIntegrationCollectionLinksSchema.infer

export const FlagImportIntegrationCollectionSchema = type({
  _links: FlagImportIntegrationCollectionLinksSchema.describe(
    'The location and content type of related resources',
  ),
  items: type(FlagImportIntegrationSchema)
    .array()
    .describe('An array of flag import configurations'),
})

export type FlagImportIntegrationCollection = typeof FlagImportIntegrationCollectionSchema.infer

export const TimestampRepSchema = type({
  'milliseconds?': UnixMillisSchema,
  'seconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'rfc3339?': 'string',
  'simple?': 'string',
})

export type TimestampRep = typeof TimestampRepSchema.infer

export const FlagLinkMemberSchema = type({
  _links: type({ '[string]': LinkSchema }),
  _id: 'string',
  'firstName?': 'string',
  'lastName?': 'string',
})

export type FlagLinkMember = typeof FlagLinkMemberSchema.infer

export const FlagLinkRepSchema = type({
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  '_key?': type('string').describe('The flag link key'),
  '_integrationKey?': type('string').describe(
    'The integration key for an integration whose <code>manifest.json</code> includes the <code>flagLink</code> capability, if this is a flag link for an existing integration',
  ),
  _id: type('string').describe('The ID of this flag link'),
  _deepLink: type('string').describe('The URL for the external resource the flag is linked to'),
  _timestamp: TimestampRepSchema.describe(
    'The time to mark this flag link as associated with the external URL. Defaults to the creation time of the flag link, but can be set to another time during creation.',
  ),
  'title?': type('string').describe('The title of the flag link'),
  'description?': type('string').describe('The description of the flag link'),
  '_metadata?': type({ '[string]': 'string' }).describe(
    "The metadata required by this integration in order to create a flag link, if this is a flag link for an existing integration. Defined in the integration's <code>manifest.json</code> file under <code>flagLink</code>.",
  ),
  _createdAt: UnixMillisSchema.describe('Timestamp of when the flag link was created'),
  '_member?': FlagLinkMemberSchema.describe('Details on the member associated with this flag link'),
})

export type FlagLinkRep = typeof FlagLinkRepSchema.infer

export const FlagLinkCollectionRepSchema = type({
  items: type(FlagLinkRepSchema).array().describe('An array of flag links'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type FlagLinkCollectionRep = typeof FlagLinkCollectionRepSchema.infer

export const FlagScheduledChangesInputSchema = type({
  'comment?': type('string').describe(
    'Optional comment describing the update to the scheduled changes',
  ),
  instructions: InstructionsSchema.describe(
    'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element.',
  ),
})

export type FlagScheduledChangesInput = typeof FlagScheduledChangesInputSchema.infer

export const FlagTriggerInputSchema = type({
  'comment?': type('string').describe('Optional comment describing the update'),
  'instructions?': type(InstructionSchema)
    .array()
    .describe(
      'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "trigger_action"}</code>.',
    ),
})

export type FlagTriggerInput = typeof FlagTriggerInputSchema.infer

export const ForbiddenErrorRepSchema = type({
  code: type('string').describe('Specific error code encountered'),
  message: type('string').describe('Description of the error'),
})

export type ForbiddenErrorRep = typeof ForbiddenErrorRepSchema.infer

export const TrustPolicyStatementSchema = type({
  'Effect?': type('string').describe('The effect of trust policy statement'),
  'Action?': type('string[]').describe('The action of trust policy statement'),
  'Principal?': type('unknown').describe('The principal of trust policy statement'),
  'Condition?': type('unknown').describe('The condition of trust policy statement'),
})

export type TrustPolicyStatement = typeof TrustPolicyStatementSchema.infer

export const TrustPolicyDetailsSchema = type({
  'Version?': type('string').describe('The version of the trust policy'),
  'Statement?': type(TrustPolicyStatementSchema)
    .array()
    .describe('The statements of the trust policy'),
})

export type TrustPolicyDetails = typeof TrustPolicyDetailsSchema.infer

export const GenerateTrustPolicyPostRepSchema = type({
  'awsTrustPolicy?': TrustPolicyDetailsSchema.describe('The AWS trust policy'),
})

export type GenerateTrustPolicyPostRep = typeof GenerateTrustPolicyPostRepSchema.infer

export const GenerateWarehouseDestinationKeyPairPostRepSchema = type({
  'public_key?': type('string').describe('The public key used by LaunchDarkly'),
  'public_key_pkcs8?': type('string').describe(
    'The public key to assign in your Snowflake worksheet',
  ),
})

export type GenerateWarehouseDestinationKeyPairPostRep =
  typeof GenerateWarehouseDestinationKeyPairPostRepSchema.infer

export const HoldoutDetailRepSchema = type({
  _id: 'string',
  status: "'created' | 'enabled' | 'running' | 'ended'",
  'description?': 'string',
  holdoutAmount: type('string').describe('The percentage of traffic allocated to this holdout.'),
  'isDirty?': type('boolean').describe(
    'Indicates if the holdout experiment is running and if any related experiments are running.',
  ),
  createdAt: UnixMillisSchema,
  updatedAt: UnixMillisSchema,
  baseExperiment: ExperimentSchema,
  'relatedExperiments?': type(ExperimentSchema).array(),
})

export type HoldoutDetailRep = typeof HoldoutDetailRepSchema.infer

export const HoldoutPatchInputSchema = type({
  'comment?': type('string').describe('Optional comment describing the update'),
  instructions: InstructionsSchema.describe(
    'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element.',
  ),
})

export type HoldoutPatchInput = typeof HoldoutPatchInputSchema.infer

export const HoldoutPostRequestSchema = type({
  'name?': type('string').describe('A human-friendly name for the holdout'),
  'key?': type('string').describe('A key that identifies the holdout'),
  'description?': type('string').describe('Description of the holdout'),
  'randomizationunit?': type('string').describe(
    'The chosen randomization unit for the holdout base experiment',
  ),
  'attributes?': type('string[]').describe(
    "The attributes that the holdout iteration's results can be sliced by",
  ),
  'holdoutamount?': type('string').describe('Audience allocation for the holdout'),
  'primarymetrickey?': type('string').describe('The key of the primary metric for this holdout'),
  'metrics?': type(MetricInputSchema)
    .array()
    .describe('Details on the metrics for this experiment'),
  'prerequisiteflagkey?': type('string').describe(
    'The key of the flag that the holdout is dependent on',
  ),
  'maintainerId?': type('string').describe('Maintainer id'),
})

export type HoldoutPostRequest = typeof HoldoutPostRequestSchema.infer

export const RelatedExperimentRepSchema = type({
  'key?': 'string',
  'name?': 'string',
  'environment?': 'string',
})

export type RelatedExperimentRep = typeof RelatedExperimentRepSchema.infer

export const HoldoutRepSchema = type({
  _id: 'string',
  status: "'created' | 'enabled' | 'running' | 'ended'",
  'description?': 'string',
  holdoutAmount: type('string').describe('The percentage of traffic allocated to this holdout.'),
  createdAt: UnixMillisSchema,
  updatedAt: UnixMillisSchema,
  baseExperiment: ExperimentSchema,
  'experiments?': type(RelatedExperimentRepSchema).array(),
})

export type HoldoutRep = typeof HoldoutRepSchema.infer

export const SimpleHoldoutRepSchema = type({
  '_id?': 'string',
  'key?': 'string',
  'name?': 'string',
  'status?': 'string',
  'createdAt?': UnixMillisSchema,
  'updatedAt?': UnixMillisSchema,
  'experiments?': type(RelatedExperimentRepSchema).array(),
})

export type SimpleHoldoutRep = typeof SimpleHoldoutRepSchema.infer

export const HoldoutsCollectionRepSchema = type({
  'items?': type(SimpleHoldoutRepSchema).array(),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'total_count?': type('number.integer').describe(
    'The total number of holdouts in this project and environment.',
  ),
})

export type HoldoutsCollectionRep = typeof HoldoutsCollectionRepSchema.infer

export const ImportSchema = type({
  id: type('string').describe('The import ID'),
  segmentKey: type('string').describe('The segment key'),
  creationTime: UnixMillisSchema.describe('Timestamp of when this import was created'),
  mode: type('string').describe(
    'The import mode used, either <code>merge</code> or <code>replace</code>',
  ),
  status: type(
    "'preparing' | 'pending_approval' | 'ready' | 'in_progress' | 'complete' | 'stopped'",
  ).describe('The import status'),
  'files?': type(FileRepSchema).array().describe('The imported files and their status'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type Import = typeof ImportSchema.infer

export const IntegrationStatusRepSchema = type({
  'statusCode?': 'number.integer',
  'responseBody?': 'string',
  'timestamp?': UnixMillisSchema,
})

export type IntegrationStatusRep = typeof IntegrationStatusRepSchema.infer

export const IntegrationSubscriptionStatusRepSchema = type({
  'successCount?': 'number.integer',
  'lastSuccess?': UnixMillisSchema,
  'lastError?': UnixMillisSchema,
  'errorCount?': 'number.integer',
  'errors?': type(IntegrationStatusRepSchema).array(),
})

export type IntegrationSubscriptionStatusRep = typeof IntegrationSubscriptionStatusRepSchema.infer

export const IntegrationSchema = type({
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  '_id?': type('string').describe('The ID for this integration audit log subscription'),
  'kind?': type('string').describe('The type of integration'),
  'name?': type('string').describe('A human-friendly name for the integration'),
  'config?': type({ '[string]': 'unknown' }).describe(
    'Details on configuration for an integration of this type. Refer to the <code>formVariables</code> field in the corresponding <code>manifest.json</code> for a full list of fields for each integration.',
  ),
  'statements?': type(StatementSchema)
    .array()
    .describe(
      'Represents a Custom role policy, defining a resource kinds filter the integration audit log subscription responds to.',
    ),
  'on?': type('boolean').describe('Whether the integration is currently active'),
  'tags?': type('string[]').describe('An array of tags for this integration'),
  '_access?': AccessSchema.describe(
    'Details on the allowed and denied actions for this subscription',
  ),
  '_status?': IntegrationSubscriptionStatusRepSchema.describe(
    'Details on the most recent successes and errors for this integration',
  ),
  'url?': type('string').describe(
    'Slack webhook receiver URL. Only used for legacy Slack webhook integrations.',
  ),
  'apiKey?': type('string').describe(
    'Datadog API key. Only used for legacy Datadog webhook integrations.',
  ),
})

export type Integration = typeof IntegrationSchema.infer

export const IntegrationConfigurationsRepSchema = type({
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  _id: type('string').describe('The unique identifier for this integration configuration'),
  name: type('string').describe('A human-friendly name for the integration'),
  '_createdAt?': UnixMillisSchema.describe('The time the integration configuration was created'),
  '_integrationKey?': type('string').describe('The type of integration'),
  'tags?': type('string[]').describe('An array of tags for this integration'),
  'enabled?': type('boolean').describe('Whether the integration is currently active'),
  '_access?': AccessSchema.describe(
    'Details on the allowed and denied actions for this integration configuration',
  ),
  'configValues?': type({ '[string]': 'unknown' }).describe(
    'Details on configuration for an integration of this type. Refer to the <code>formVariables</code> field in the corresponding <code>manifest.json</code> for a full list of fields for each integration.',
  ),
  'capabilityConfig?': CapabilityConfigRepSchema.describe(
    'The capability configuration for the integration',
  ),
  'snowflakeSetupScript?': type('string').describe(
    'Consolidated SQL script for Snowflake Warehouse Native Experimentation setup. Present only for setup endpoint responses.',
  ),
  'redshiftSetupScripts?': type('string[]').describe(
    'SQL setup scripts (4 parts) for Redshift native Experimentation setup. Present on setup endpoint responses and, rehydrated from the persisted config, on active (finalized) Redshift native Experimentation configurations.',
  ),
  'redshiftIAMPermissionsPolicy?': type('string').describe(
    "IAM permissions policy JSON for the customer's Redshift IAM role. Present only for setup endpoint responses.",
  ),
  'redshiftIAMTrustPolicy?': type('string').describe(
    "IAM trust policy JSON for the customer's Redshift IAM role. Present only for setup endpoint responses.",
  ),
  'clickHouseSetupScript?': type('string').describe(
    'SQL setup script for ClickHouse native Experimentation. On setup endpoint responses it also creates the experimentation user with the submitted password. When the two-step setup flow is enabled, it is rehydrated from the persisted config on other responses with only the grants, never the password.',
  ),
  '_maintainerId?': type('string').describe(
    'The ID of the member who maintains this integration configuration. Defaults to the member who created it.',
  ),
})

export type IntegrationConfigurationsRep = typeof IntegrationConfigurationsRepSchema.infer

export const IntegrationConfigurationCollectionRepSchema = type({
  items: type(IntegrationConfigurationsRepSchema)
    .array()
    .describe('An array of integration configurations'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type IntegrationConfigurationCollectionRep =
  typeof IntegrationConfigurationCollectionRepSchema.infer

export const IntegrationConfigurationPostSchema = type({
  name: type('string').describe('The name of the integration configuration'),
  'enabled?': type('boolean').describe(
    'Whether the integration configuration is enabled. If omitted, defaults to true',
  ),
  'tags?': type('string[]').describe('Tags for the integration'),
  configValues: type({ '[string]': 'unknown' }).describe(
    'The unique set of fields required to configure the integration. Refer to the <code>formVariables</code> field in the corresponding <code>manifest.json</code> at https://github.com/launchdarkly/integration-framework/tree/main/integrations for a full list of fields for the integration you wish to configure.',
  ),
  'capabilityConfig?': CapabilityConfigPostSchema.describe(
    'The capability configuration for the integration',
  ),
})

export type IntegrationConfigurationPost = typeof IntegrationConfigurationPostSchema.infer

export const IntegrationDeliveryConfigurationLinksSchema = type({
  self: LinkSchema,
  parent: LinkSchema,
  project: LinkSchema,
  environment: LinkSchema,
})

export type IntegrationDeliveryConfigurationLinks =
  typeof IntegrationDeliveryConfigurationLinksSchema.infer

export const IntegrationDeliveryConfigurationStatusSchema = type({
  available: type('boolean').describe('Whether the latest sync succeeded'),
  potentiallyStale: type('boolean').describe(
    'Whether the feature store may be missing flag data from a failed or in-progress sync',
  ),
  'lastSync?': UnixMillisSchema.describe('Timestamp of the most recent successful sync'),
  'lastError?': UnixMillisSchema.describe('Timestamp of the most recent sync error, if any'),
  'errors?': type(StoreIntegrationErrorSchema)
    .array()
    .describe(
      'Recent failed sync responses. Successful (200) and in-progress (202) responses are omitted. Included only when fetching a single configuration by ID.',
    ),
})

export type IntegrationDeliveryConfigurationStatus =
  typeof IntegrationDeliveryConfigurationStatusSchema.infer

export const IntegrationDeliveryConfigurationSchema = type({
  _links: IntegrationDeliveryConfigurationLinksSchema.describe(
    'The location and content type of related resources',
  ),
  _id: type('string').describe('The integration ID'),
  integrationKey: type('string').describe('The integration key'),
  projectKey: type('string').describe('The project key'),
  environmentKey: type('string').describe('The environment key'),
  config: FormVariableConfigSchema.describe(
    'The delivery configuration for the given integration provider. Only included when requesting a single integration by ID. Refer to the <code>formVariables</code> field in the corresponding <code>manifest.json</code> for a full list of fields for each integration.',
  ),
  on: type('boolean').describe('Whether the configuration is turned on'),
  tags: type('string[]').describe('List of tags for this configuration'),
  name: type('string').describe('Name of the configuration'),
  version: type('number.integer').describe('Version of the current configuration'),
  '_access?': AccessSchema.describe(
    'Details on the allowed and denied actions for this configuration',
  ),
  '_status?': IntegrationDeliveryConfigurationStatusSchema.describe(
    'Sync status for this feature store. Recent error bodies are included only when fetching a single configuration.',
  ),
})

export type IntegrationDeliveryConfiguration = typeof IntegrationDeliveryConfigurationSchema.infer

export const IntegrationDeliveryConfigurationCollectionLinksSchema = type({
  self: LinkSchema,
  'parent?': LinkSchema,
})

export type IntegrationDeliveryConfigurationCollectionLinks =
  typeof IntegrationDeliveryConfigurationCollectionLinksSchema.infer

export const IntegrationDeliveryConfigurationCollectionSchema = type({
  _links: IntegrationDeliveryConfigurationCollectionLinksSchema.describe(
    'The location and content type of related resources',
  ),
  items: type(IntegrationDeliveryConfigurationSchema)
    .array()
    .describe('An array of integration delivery configurations'),
})

export type IntegrationDeliveryConfigurationCollection =
  typeof IntegrationDeliveryConfigurationCollectionSchema.infer

export const IntegrationDeliveryConfigurationPostSchema = type({
  'on?': type('boolean').describe(
    'Whether the integration configuration is active. Default value is false.',
  ),
  config: FormVariableConfigSchema.describe(
    'The global integration settings, as specified by the <code>formVariables</code> in the <code>manifest.json</code> for this integration.',
  ),
  'tags?': type('string[]').describe('Tags to associate with the integration'),
  'name?': type('string').describe('Name to identify the integration'),
})

export type IntegrationDeliveryConfigurationPost =
  typeof IntegrationDeliveryConfigurationPostSchema.infer

export const IntegrationDeliveryConfigurationResponseSchema = type({
  'statusCode?': type('number.integer').describe('The status code returned by the validation'),
  'error?': 'string',
  'timestamp?': UnixMillisSchema.describe('Timestamp of when the validation was performed'),
  'responseBody?': type('string').describe('JSON response to the validation request'),
})

export type IntegrationDeliveryConfigurationResponse =
  typeof IntegrationDeliveryConfigurationResponseSchema.infer

export const IntegrationsSchema = type({
  '_links?': type({ '[string]': LinkSchema }),
  'items?': type(IntegrationSchema).array(),
  'key?': 'string',
})

export type Integrations = typeof IntegrationsSchema.infer

export const InvalidRequestErrorRepSchema = type({
  code: type('string').describe('Specific error code encountered'),
  message: type('string').describe('Description of the error'),
})

export type InvalidRequestErrorRep = typeof InvalidRequestErrorRepSchema.infer

export const PatchOperationSchema = type({
  op: type('string').describe('The type of operation to perform'),
  path: type('string').describe(
    'A JSON Pointer string specifying the part of the document to operate on',
  ),
  'value?': type('unknown').describe(
    'A JSON value used in "add", "replace", and "test" operations',
  ),
})

export type PatchOperation = typeof PatchOperationSchema.infer

export const JSONPatchSchema = type(PatchOperationSchema).array()

export type JSONPatch = typeof JSONPatchSchema.infer

export const LastSeenMetadataSchema = type({
  'tokenId?': type('string').describe("The ID of the token used in the member's last session"),
})

export type LastSeenMetadata = typeof LastSeenMetadataSchema.infer

export const LayerReservationRepSchema = type({
  experimentKey: type('string').describe('The key of the experiment'),
  flagKey: type('string').describe('The key of the flag'),
  reservationPercent: type('number.integer').describe(
    'The percentage of traffic reserved for the experiment',
  ),
})

export type LayerReservationRep = typeof LayerReservationRepSchema.infer

export const LayerConfigurationRepSchema = type({
  reservations: type(LayerReservationRepSchema)
    .array()
    .describe('The experiment reservations for the layer'),
})

export type LayerConfigurationRep = typeof LayerConfigurationRepSchema.infer

export const LayerRepSchema = type({
  key: type('string').describe('The key of the layer'),
  name: type('string').describe('The name of the layer'),
  description: type('string').describe('The description of the layer'),
  createdAt: UnixMillisSchema.describe('The date and time when the layer was created'),
  'randomizationUnit?': type('string').describe('The unit of randomization for the layer'),
  'environments?': type({ '[string]': LayerConfigurationRepSchema }).describe(
    'The layer configurations for each requested environment',
  ),
})

export type LayerRep = typeof LayerRepSchema.infer

export const LayerCollectionRepSchema = type({
  items: type(LayerRepSchema).array().describe('The layers in the project'),
  totalCount: type('number.integer').describe('The total number of layers in the project'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type LayerCollectionRep = typeof LayerCollectionRepSchema.infer

export const LayerPatchInputSchema = type({
  'comment?': type('string').describe('Optional comment describing the update'),
  'environmentKey?': type('string').describe(
    'The environment key used for making environment specific updates. For example, updating the reservation of an experiment',
  ),
  instructions: InstructionsSchema.describe(
    'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element.',
  ),
})

export type LayerPatchInput = typeof LayerPatchInputSchema.infer

export const LayerPostSchema = type({
  key: type('string').describe('Unique identifier for the layer'),
  name: type('string').describe('Layer name'),
  description: type('string').describe('The checkout flow for the application'),
})

export type LayerPost = typeof LayerPostSchema.infer

export const MaintainerRepSchema = type({
  key: type('string').describe(
    'The ID of the maintainer member, or the key of the maintainer team',
  ),
  kind: type("'member' | 'team'").describe('The type of the maintainer'),
  '_member?': MemberSummarySchema.describe('Details on the member who maintains this resource'),
  '_team?': MemberTeamSummaryRepSchema.describe('Details on the team that maintains this resource'),
})

export type MaintainerRep = typeof MaintainerRepSchema.infer

export const MemberPermissionGrantSummaryRepSchema = type({
  'actionSet?': type('string').describe(
    'The name of the group of related actions to allow. A permission grant may have either an <code>actionSet</code> or a list of <code>actions</code> but not both at the same time.',
  ),
  'actions?': type('string[]').describe(
    'A list of actions to allow. A permission grant may have either an <code>actionSet</code> or a list of <code>actions</code> but not both at the same time.',
  ),
  resource: type('string').describe('The resource for which the actions are allowed'),
})

export type MemberPermissionGrantSummaryRep = typeof MemberPermissionGrantSummaryRepSchema.infer

export const OAuthProviderKindSchema = type('string')

export type OAuthProviderKind = typeof OAuthProviderKindSchema.infer

export const RoleAttributeValuesSchema = type('string[]')

export type RoleAttributeValues = typeof RoleAttributeValuesSchema.infer

export const RoleAttributeMapSchema = type({ '[string]': RoleAttributeValuesSchema })

export type RoleAttributeMap = typeof RoleAttributeMapSchema.infer

export const MemberSchema = type({
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  _id: type('string').describe("The member's ID"),
  'firstName?': type('string').describe("The member's first name"),
  'lastName?': type('string').describe("The member's last name"),
  role: type('string').describe(
    "The member's base role. If the member has no additional roles, this role will be in effect.",
  ),
  email: type('string').describe("The member's email address"),
  _pendingInvite: type('boolean').describe('Whether the member has a pending invitation'),
  _verified: type('boolean').describe("Whether the member's email address has been verified"),
  '_pendingEmail?': type('string').describe(
    "The member's email address before it has been verified, for accounts where email verification is required",
  ),
  customRoles: type('string[]').describe(
    'The set of additional roles, besides the base role, assigned to the member',
  ),
  mfa: type('string').describe('Whether multi-factor authentication is enabled for this member'),
  'excludedDashboards?': type('string[]').describe(
    'Default dashboards that the member has chosen to ignore',
  ),
  _lastSeen: UnixMillisSchema.describe(
    "The member's last session date (as Unix milliseconds since epoch)",
  ),
  '_lastSeenMetadata?': LastSeenMetadataSchema.describe(
    "Additional metadata associated with the member's last session, for example, whether a token was used",
  ),
  '_integrationMetadata?': IntegrationMetadataSchema.describe(
    'Details on the member account in an external source, if this member is provisioned externally',
  ),
  'teams?': type(MemberTeamSummaryRepSchema)
    .array()
    .describe('Details on the teams this member is assigned to'),
  'permissionGrants?': type(MemberPermissionGrantSummaryRepSchema)
    .array()
    .describe(
      'A list of permission grants. Permission grants allow a member to have access to a specific action, without having to create or update a custom role.',
    ),
  creationDate: UnixMillisSchema.describe('Timestamp of when the member was created'),
  'oauthProviders?': type(OAuthProviderKindSchema).array().describe('A list of OAuth providers'),
  'hasPassword?': type('boolean').describe(
    'Whether the member has a password set (basic auth). False for OAuth-only or SCIM-provisioned members without a password.',
  ),
  'version?': type('number.integer').describe('Version of the current configuration'),
  'roleAttributes?': RoleAttributeMapSchema.describe('The role attributes for the member'),
  'mfaEnforced?': 'boolean',
  'mfaGracePeriodExpiresAt?': UnixMillisSchema.describe(
    "When the member's grace period for enrolling in multi-factor authentication (MFA) ends. Only present for a member who has not enrolled, while their grace period is running: after it has started and before it has ended.",
  ),
  'mfaGracePeriodPending?': type('boolean').describe(
    'True when multi-factor authentication (MFA) is required for the member, the member has not enrolled, and their grace period has not started. Omitted otherwise, including when the member has no grace period.',
  ),
})

export type Member = typeof MemberSchema.infer

export const MemberImportItemSchema = type({
  'message?': type('string').describe(
    'An error message, including CSV line number, if the <code>status</code> is <code>error</code>',
  ),
  status: type('string').describe(
    'Whether this member can be successfully imported (<code>success</code>) or not (<code>error</code>). Even if the status is <code>success</code>, members are only added to a team on a <code>201</code> response.',
  ),
  value: type('string').describe(
    "The email address for the member requested to be added to this team. May be blank or an error, such as 'invalid email format', if the email address cannot be found or parsed.",
  ),
})

export type MemberImportItem = typeof MemberImportItemSchema.infer

export const MemberTeamsPostInputSchema = type({
  teamKeys: type('string[]').describe('List of team keys'),
})

export type MemberTeamsPostInput = typeof MemberTeamsPostInputSchema.infer

export const MembersSchema = type({
  items: type(MemberSchema).array().describe('An array of members'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'totalCount?': type('number.integer').describe('The number of members returned'),
})

export type Members = typeof MembersSchema.infer

export const MethodNotAllowedErrorRepSchema = type({
  code: type('string').describe('Specific error code encountered'),
  message: type('string').describe('Description of the error'),
})

export type MethodNotAllowedErrorRep = typeof MethodNotAllowedErrorRepSchema.infer

export const MetricCollectionRepSchema = type({
  'items?': type(MetricListingRepSchema).array().describe('An array of metrics'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'totalCount?': 'number.integer',
})

export type MetricCollectionRep = typeof MetricCollectionRepSchema.infer

export const MetricGroupRepSchema = type({
  _id: type('string').describe('The ID of this metric group'),
  key: type('string').describe('A unique key to reference the metric group'),
  name: type('string').describe('A human-friendly name for the metric group'),
  kind: type("'funnel' | 'standard'").describe('The type of the metric group'),
  'description?': type('string').describe('Description of the metric group'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  '_access?': AccessSchema.describe(
    'Details on the allowed and denied actions for this metric group',
  ),
  tags: type('string[]').describe('Tags for the metric group'),
  _creationDate: UnixMillisSchema.describe('Timestamp of when the metric group was created'),
  _lastModified: UnixMillisSchema.describe('Timestamp of when the metric group was last modified'),
  maintainer: MaintainerRepSchema.describe('The maintainer of this metric'),
  metrics: type(MetricInGroupRepSchema)
    .array()
    .describe('An ordered list of the metrics in this metric group'),
  _version: type('number.integer').describe('The version of this metric group'),
  'experiments?': DependentExperimentListRepSchema.describe(
    'Experiments that use this metric group. Only included if specified in the <code>expand</code> query parameter in a <code>getMetricGroup</code> request.',
  ),
  'experimentCount?': type('number.integer').describe(
    'The number of experiments using this metric group',
  ),
  'activeExperimentCount?': type('number.integer').describe(
    'The number of active experiments using this metric group',
  ),
  'activeGuardedRolloutCount?': type('number.integer').describe(
    'The number of active guarded rollouts using this metric group',
  ),
})

export type MetricGroupRep = typeof MetricGroupRepSchema.infer

export const MetricGroupCollectionRepSchema = type({
  items: type(MetricGroupRepSchema).array().describe('An array of metric groups'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'totalCount?': 'number.integer',
})

export type MetricGroupCollectionRep = typeof MetricGroupCollectionRepSchema.infer

export const MetricInMetricGroupInputSchema = type({
  key: type('string').describe('The metric key'),
  nameInGroup: type('string').describe(
    'Name of the metric when used within the associated metric group. Can be different from the original name of the metric',
  ),
})

export type MetricInMetricGroupInput = typeof MetricInMetricGroupInputSchema.infer

export const MetricGroupPostSchema = type({
  key: type('string').describe('A unique key to reference the metric group'),
  name: type('string').describe('A human-friendly name for the metric group'),
  kind: type("'funnel' | 'standard'").describe('The type of the metric group'),
  'description?': type('string').describe('Description of the metric group'),
  maintainerId: type('string').describe('The ID of the member who maintains this metric group'),
  tags: type('string[]').describe('Tags for the metric group'),
  metrics: type(MetricInMetricGroupInputSchema)
    .array()
    .describe('An ordered list of the metrics in this metric group'),
})

export type MetricGroupPost = typeof MetricGroupPostSchema.infer

export const UrlPostSchema = type({
  'kind?': "'exact' | 'canonical' | 'substring' | 'regex'",
  'url?': 'string',
  'substring?': 'string',
  'pattern?': 'string',
})

export type UrlPost = typeof UrlPostSchema.infer

export const MetricPostSchema = type({
  key: type('string').describe('A unique key to reference the metric'),
  'name?': type('string').describe('A human-friendly name for the metric'),
  'description?': type('string').describe('Description of the metric'),
  kind: type("'pageview' | 'click' | 'custom' | 'trace'").describe(
    'The kind of event your metric will track',
  ),
  'selector?': type('string').describe(
    'One or more CSS selectors. Required for click metrics only.',
  ),
  'urls?': type(UrlPostSchema)
    .array()
    .describe('One or more target URLs. Required for click and pageview metrics only.'),
  'isNumeric?': type('boolean').describe(
    'Whether to track numeric changes in value against a baseline (<code>true</code>) or to track a conversion when an end user takes an action (<code>false</code>). Required for custom and trace metrics only.',
  ),
  'unit?': type('string').describe(
    'The unit of measure. Applicable for numeric custom and trace metrics only.',
  ),
  'eventKey?': type('string').describe(
    'The event key to use in your code. Required for custom conversion/binary and custom numeric metrics only.',
  ),
  'successCriteria?': type("'HigherThanBaseline' | 'LowerThanBaseline'").describe(
    'Success criteria. Required for custom and trace numeric metrics, optional for custom and trace conversion metrics.',
  ),
  'tags?': type('string[]').describe('Tags for the metric'),
  'randomizationUnits?': type('string[]').describe(
    'Deprecated, use <code>analysisUnits</code> instead.',
  ),
  'analysisUnits?': type('string[]').describe(
    'An array of analysis units allowed for this metric.',
  ),
  'maintainerId?': type('string').describe('The ID of the member who maintains this metric'),
  'unitAggregationType?': type("'average' | 'sum' | 'count_distinct'").describe(
    'The method by which multiple unit event values are aggregated',
  ),
  'analysisType?': type('string').describe('The method for analyzing metric events'),
  'percentileValue?': type('number.integer').describe(
    'The percentile for the analysis method. An integer denoting the target percentile between 0 and 100. Required when <code>analysisType</code> is <code>percentile</code>.',
  ),
  'eventDefault?': MetricEventDefaultRepSchema,
  'dataSource?': MetricDataSourceRefRepSchema,
  'filters?': EventFilterSchema.describe(
    'Filters for the metric to exclude certain events from being included. This is only supported for custom metrics.',
  ),
  'windowStartOffset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "Not yet implemented - The start of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
    ),
  'windowEndOffset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "Not yet implemented - The end of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
    ),
  'winsorLowerPercentile?': type('number').describe(
    'Lower winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, defines a two-sided clamp range. Otherwise lower-only winsorization.',
  ),
  'winsorUpperPercentile?': type('number').describe(
    'Upper winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, must be greater than winsorLowerPercentile.',
  ),
  'winsorIncludeImputed?': type('boolean').describe(
    "When true, the percentile bound calculation includes imputed zeros. Only meaningful when at least one bound is set and the metric includes units that didn't send events.",
  ),
  'traceQuery?': type('string').describe(
    'The trace query to use for the metric. Required for trace metrics.',
  ),
  'traceValueLocation?': type('string').describe(
    'The location in the trace to use for numeric values. Required for numeric trace metrics.',
  ),
  'unitAggregationField?': type('string').describe(
    'The warehouse column to use for counting distinct values. Required when the unitAggregationType is count_distinct.',
  ),
  'valueColumn?': type('string').describe(
    'For numeric warehouse-native metrics, the column holding the numeric value. Overrides the value column mapped on the data source.',
  ),
  'denominator?': DenominatorPostSchema.describe(
    'For ratio metrics, the denominator event configuration. Only supported for warehouse native custom metrics.',
  ),
})

export type MetricPost = typeof MetricPostSchema.infer

export const MetricRepSchema = type({
  'experimentCount?': type('number.integer').describe(
    'The number of experiments using this metric',
  ),
  'metricGroupCount?': type('number.integer').describe(
    'The number of metric groups using this metric',
  ),
  'activeExperimentCount?': type('number.integer').describe(
    'The number of active experiments using this metric',
  ),
  'activeGuardedRolloutCount?': type('number.integer').describe(
    'The number of active guarded rollouts using this metric',
  ),
  _id: type('string').describe('The ID of this metric'),
  _versionId: type('string').describe('The version ID of the metric'),
  '_version?': type('number.integer').describe('Version of the metric'),
  key: type('string').describe('A unique key to reference the metric'),
  name: type('string').describe('A human-friendly name for the metric'),
  kind: type("'pageview' | 'click' | 'custom' | 'trace'").describe(
    'The kind of event the metric tracks',
  ),
  '_attachedFlagCount?': type('number.integer').describe(
    'The number of feature flags currently attached to this metric',
  ),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  '_site?': LinkSchema.describe('Details on how to access the metric in the LaunchDarkly UI'),
  '_access?': AccessSchema.describe('Details on the allowed and denied actions for this metric'),
  tags: type('string[]').describe('Tags for the metric'),
  _creationDate: UnixMillisSchema.describe('Timestamp of when the metric was created'),
  'lastModified?': ModificationSchema,
  'maintainerId?': type('string').describe('The ID of the member who maintains this metric'),
  '_maintainer?': MemberSummarySchema.describe('Details on the member who maintains this metric'),
  'description?': type('string').describe('Description of the metric'),
  'category?': type('string').describe('The category of the metric'),
  'isNumeric?': type('boolean').describe(
    'For custom and trace metrics, whether to track numeric changes in value against a baseline (<code>true</code>) or to track a conversion when an end user takes an action (<code>false</code>).',
  ),
  'successCriteria?': type("'HigherThanBaseline' | 'LowerThanBaseline'").describe(
    'For custom and trace metrics, the success criteria',
  ),
  'unit?': type('string').describe('For numeric custom and trace metrics, the unit of measure'),
  'eventKey?': type('string').describe('For custom metrics, the event key to use in your code'),
  'randomizationUnits?': type('string[]').describe(
    'Deprecated, use <code>analysisUnits</code> instead.',
  ),
  'analysisUnits?': type('string[]').describe(
    'An array of analysis units allowed for this metric.',
  ),
  'filters?': FilterSchema.describe(
    'The filters narrowing down the audience based on context attributes or event properties.',
  ),
  'unitAggregationType?': type("'average' | 'sum' | 'count_distinct'").describe(
    'The method by which multiple unit event values are aggregated',
  ),
  'analysisType?': type("'mean' | 'percentile'").describe('The method for analyzing metric events'),
  'percentileValue?': type('number.integer').describe(
    'The percentile for the analysis method. An integer denoting the target percentile between 0 and 100. Required when <code>analysisType</code> is <code>percentile</code>.',
  ),
  'eventDefault?': MetricEventDefaultRepSchema,
  dataSource: MetricDataSourceRefRepSchema,
  'lastSeen?': UnixMillisSchema.describe(
    'Timestamp of most recent data for this metric, at one-hour fidelity',
  ),
  'archived?': type('boolean').describe('Whether the metric version is archived'),
  'archivedAt?': UnixMillisSchema.describe('Timestamp when the metric version was archived'),
  'selector?': type('string').describe('For click metrics, the CSS selectors'),
  'urls?': UrlMatchersSchema.describe('For click and pageview metrics, the target URLs'),
  'windowStartOffset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "Not yet implemented - The start of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
    ),
  'windowEndOffset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "Not yet implemented - The end of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
    ),
  'winsorLowerPercentile?': type('number').describe(
    'Lower winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, defines a two-sided clamp range. Otherwise lower-only winsorization.',
  ),
  'winsorUpperPercentile?': type('number').describe(
    'Upper winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, must be greater than winsorLowerPercentile.',
  ),
  'winsorIncludeImputed?': type('boolean').describe(
    "When true, the percentile bound calculation includes imputed zeros. Only meaningful when at least one bound is set and the metric includes units that didn't send events.",
  ),
  'traceQuery?': type('string').describe(
    'For trace metrics, the trace query to use for the metric.',
  ),
  'traceValueLocation?': type('string').describe(
    'For trace metrics, the location in the trace to use for numeric values.',
  ),
  'unitAggregationField?': type('string').describe(
    'For count_distinct metrics, the column to count distinct values of',
  ),
  'denominator?': MetricDenominatorRepSchema.describe(
    'For ratio metrics, the denominator event configuration',
  ),
  'experiments?': DependentExperimentListRepSchema.describe(
    'Experiments that use this metric, including those using a metric group that contains this metric',
  ),
  'metricGroups?': type(DependentMetricGroupRepSchema)
    .array()
    .describe('Metric groups that use this metric'),
  'lastUsedInExperiment?': DependentExperimentRepSchema.describe(
    'The most recent experiment that used this metric',
  ),
  'lastUsedInGuardedRollout?': DependentReleasePhaseRepSchema.describe(
    'The most recent guarded rollout that used this metric',
  ),
  'isActive?': type('boolean').describe('Whether the metric is active'),
  '_attachedFeatures?': type(FlagListingRepSchema)
    .array()
    .describe('Details on the flags attached to this metric'),
})

export type MetricRep = typeof MetricRepSchema.infer

export const MigrationSafetyIssueRepSchema = type({
  'causingRuleId?': type('string').describe('The ID of the rule which caused this issue'),
  'affectedRuleIds?': type('string[]').describe(
    'A list of the IDs of the rules which are affected by this issue. <code>fallthrough</code> is a sentinel value for the default rule.',
  ),
  'issue?': type('string').describe(
    'A description of the issue that <code>causingRuleId</code> has caused for <code>affectedRuleIds</code>.',
  ),
  'oldSystemAffected?': type('boolean').describe(
    'Whether the changes caused by <code>causingRuleId</code> bring inconsistency to the old system',
  ),
})

export type MigrationSafetyIssueRep = typeof MigrationSafetyIssueRepSchema.infer

export const MultiEnvironmentDependentFlagSchema = type({
  'name?': type('string').describe('The flag name'),
  key: type('string').describe('The flag key'),
  environments: type(DependentFlagEnvironmentSchema)
    .array()
    .describe('A list of environments in which the dependent flag appears'),
})

export type MultiEnvironmentDependentFlag = typeof MultiEnvironmentDependentFlagSchema.infer

export const MultiEnvironmentDependentFlagsSchema = type({
  items: type(MultiEnvironmentDependentFlagSchema)
    .array()
    .describe('An array of dependent flags with their environment information'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  _site: LinkSchema.describe(
    'A link to access the prerequisite flag in the LaunchDarkly UI. The href is an opaque URL; do not parse or rely on its structure.',
  ),
})

export type MultiEnvironmentDependentFlags = typeof MultiEnvironmentDependentFlagsSchema.infer

export const NamingConventionSchema = type({
  'case?': type(
    "'camelCase' | 'upperCamelCase' | 'snakeCase' | 'kebabCase' | 'constantCase'",
  ).describe('The casing convention to enforce for new flag keys in this project'),
  'prefix?': type('string').describe('The prefix to enforce for new flag keys in this project'),
})

export type NamingConvention = typeof NamingConventionSchema.infer

export const NewMemberFormSchema = type({
  email: type('string').describe("The member's email"),
  'password?': type('string').describe("The member's password"),
  'firstName?': type('string').describe("The member's first name"),
  'lastName?': type('string').describe("The member's last name"),
  'role?': type("'reader' | 'writer' | 'admin' | 'no_access'").describe(
    "The member's initial role, if you are using a base role for the initial role",
  ),
  'customRoles?': type('string[]').describe(
    "An array of the member's initial roles, if you are using custom roles or preset roles provided by LaunchDarkly",
  ),
  'teamKeys?': type('string[]').describe("An array of the member's teams"),
  'roleAttributes?': RoleAttributeMapSchema.describe('An object of role attributes for the member'),
})

export type NewMemberForm = typeof NewMemberFormSchema.infer

export const NewMemberFormListPostSchema = type(NewMemberFormSchema).array()

export type NewMemberFormListPost = typeof NewMemberFormListPostSchema.infer

export const NotFoundErrorRepSchema = type({
  code: type('string').describe('Specific error code encountered'),
  message: type('string').describe('Description of the error'),
})

export type NotFoundErrorRep = typeof NotFoundErrorRepSchema.infer

export const PatchFailedErrorRepSchema = type({
  code: type('string').describe('Specific error code encountered'),
  message: type('string').describe('Description of the error'),
})

export type PatchFailedErrorRep = typeof PatchFailedErrorRepSchema.infer

export const PatchWithCommentSchema = type({
  patch: JSONPatchSchema.describe('A JSON patch representation of the change to make'),
  'comment?': type('string').describe('Optional comment'),
})

export type PatchWithComment = typeof PatchWithCommentSchema.infer

export const PhaseSchema = type({
  id: type('string').describe('The phase ID'),
  audiences: AudiencesSchema.describe(
    'An ordered list of the audiences for this release phase. Each audience corresponds to a LaunchDarkly environment.',
  ),
  name: type('string').describe('The release phase name'),
  'configuration?': PhaseConfigurationSchema.describe("The configuration for the phase's rollout."),
})

export type Phase = typeof PhaseSchema.infer

export const PhaseInfoSchema = type({
  _id: type('string').describe('The phase ID'),
  name: type('string').describe('The release phase name'),
  releaseCount: type('number.integer').describe('The number of active releases in this phase'),
})

export type PhaseInfo = typeof PhaseInfoSchema.infer

export const PhaseStatusSchema = type('string')

export type PhaseStatus = typeof PhaseStatusSchema.infer

export const PipelineReleaseAudienceSchema = type({
  _id: type('string').describe('The audience ID'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'environment?': EnvironmentSummarySchema.describe(
    'Details about the environment. If the environment is deleted, this field will be omitted.',
  ),
  name: type('string').describe('The release phase name'),
  'configuration?': AudienceConfigurationSchema.describe('The audience configuration'),
  'segmentKeys?': type('string[]').describe('A list of segment keys'),
  'status?': AudienceStatusSchema.describe('The audience status'),
  '_ruleIds?': type('string[]').describe('The rules IDs added or updated by this audience'),
})

export type PipelineReleaseAudience = typeof PipelineReleaseAudienceSchema.infer

export const PipelineReleasePhaseSchema = type({
  _id: type('string').describe('The phase ID'),
  _name: type('string').describe('The release phase name'),
  complete: type('boolean').describe('Whether this phase is complete'),
  _creationDate: UnixMillisSchema.describe('Timestamp of when the release phase was created'),
  '_completionDate?': UnixMillisSchema.describe(
    'Timestamp of when the release phase was completed',
  ),
  '_completedBy?': CompletedBySchema.describe(
    'Details about how this phase was marked as complete',
  ),
  _audiences: type(PipelineReleaseAudienceSchema)
    .array()
    .describe(
      'A logical grouping of one or more environments that share attributes for rolling out changes',
    ),
  'status?': PhaseStatusSchema.describe('Status of the phase'),
  'started?': type('boolean').describe('Whether or not this phase has started'),
  '_startedDate?': UnixMillisSchema.describe('Timestamp of when the release phase was started'),
  'configuration?': PhaseConfigurationSchema.describe('The phase configuration'),
})

export type PipelineReleasePhase = typeof PipelineReleasePhaseSchema.infer

export const PipelineReleaseSchema = type({
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  name: type('string').describe('The release pipeline name'),
  releasePipelineKey: type('string').describe('The release pipeline key'),
  releasePipelineDescription: type('string').describe('The release pipeline description'),
  phases: type(PipelineReleasePhaseSchema)
    .array()
    .describe('An ordered list of the release pipeline phases'),
  _version: type('number.integer').describe('The release version'),
  '_releaseVariationId?': type('string').describe(
    'The chosen release variation ID to use across all phases of a release',
  ),
  '_canceledAt?': UnixMillisSchema.describe('Timestamp of when the release was canceled'),
})

export type PipelineRelease = typeof PipelineReleaseSchema.infer

export const PipelineReleaseGuardianConfigurationInputSchema = type({
  'monitoringWindowMilliseconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The monitoring window in milliseconds'),
  'rolloutWeight?': type('number.integer').describe('The rollout weight'),
  'rollbackOnRegression?': type('boolean').describe('Whether or not to rollback on regression'),
  'randomizationUnit?': type('string').describe('The randomization unit for the measured rollout'),
})

export type PipelineReleaseGuardianConfigurationInput =
  typeof PipelineReleaseGuardianConfigurationInputSchema.infer

export const PipelineReleaseAudienceConfigInputSchema = type({
  'audienceId?': type('string').describe('UUID of the audience.'),
  'releaseGuardianConfiguration?': PipelineReleaseGuardianConfigurationInputSchema.describe(
    "Optional configuration details for the specified audience. Will default to the release pipeline's audience configuration if omitted.",
  ),
  'notifyMemberIds?': type('string[]').describe(
    'An array of member IDs. These members are notified to review the approval request.',
  ),
  'notifyTeamKeys?': type('string[]').describe(
    'An array of team keys. The members of these teams are notified to review the approval request.',
  ),
})

export type PipelineReleaseAudienceConfigInput =
  typeof PipelineReleaseAudienceConfigInputSchema.infer

export const PipelineReleaseProgressionSchema = type({
  _createdAt: UnixMillisSchema.describe('Timestamp of when the release was created'),
  '_completedAt?': UnixMillisSchema.describe('Timestamp of when the release was completed'),
  flagKey: type('string').describe('The flag key'),
  'activePhaseId?': type('string').describe('The ID of the currently active release phase'),
  'activePhaseStatus?': PhaseStatusSchema.describe(
    'The status of the currently active release phase, for example, whether it is ready to start or has started',
  ),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type PipelineReleaseProgression = typeof PipelineReleaseProgressionSchema.infer

export const PipelineReleaseProgressionCollectionSchema = type({
  activeCount: type('number.integer').describe('The number of active releases'),
  completedCount: type('number.integer').describe('The number of completed releases'),
  items: type(PipelineReleaseProgressionSchema)
    .array()
    .describe('A list of details for each release, across all flags, for this release pipeline'),
  phases: type(PhaseInfoSchema)
    .array()
    .describe('A list of details for each phase, across all releases, for this release pipeline'),
  totalCount: type('number.integer').describe(
    'The total number of releases for this release pipeline',
  ),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type PipelineReleaseProgressionCollection =
  typeof PipelineReleaseProgressionCollectionSchema.infer

export const PostFlagScheduledChangesInputSchema = type({
  'comment?': type('string').describe('Optional comment describing the scheduled changes'),
  executionDate: UnixMillisSchema.describe('When the scheduled changes should be executed'),
  instructions: InstructionsSchema.describe(
    'The actions to perform on the execution date for these scheduled changes. This should be an array with a single object that looks like <code>{"kind": "scheduled_action"}</code>. Supported scheduled actions include any semantic patch instructions available when updating a feature flag.',
  ),
})

export type PostFlagScheduledChangesInput = typeof PostFlagScheduledChangesInputSchema.infer

export const ProjectPostSchema = type({
  name: type('string').describe('A human-friendly name for the project.'),
  key: type('string').describe('A unique key used to reference the project in your code.'),
  'includeInSnippetByDefault?': type('boolean').describe(
    'Whether or not flags created in this project are made available to the client-side JavaScript SDK by default.',
  ),
  'defaultClientSideAvailability?': DefaultClientSideAvailabilityPostSchema.describe(
    'Controls which client-side SDKs can use new flags by default.',
  ),
  'tags?': type('string[]').describe('Tags for the project'),
  'environments?': type(EnvironmentPostSchema)
    .array()
    .describe(
      'Creates the provided environments for this project. If omitted default environments will be created instead.',
    ),
  'namingConvention?': NamingConventionSchema.describe(
    "The flag key convention for this project. Omit this field if you don't want to enforce any conventions for flag keys.",
  ),
})

export type ProjectPost = typeof ProjectPostSchema.infer

export const ProjectRepSchema = type({
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  _id: type('string').describe('The ID of this project'),
  key: type('string').describe('The key of this project'),
  includeInSnippetByDefault: type('boolean').describe(
    'Whether or not flags created in this project are made available to the client-side JavaScript SDK by default',
  ),
  'defaultClientSideAvailability?': ClientSideAvailabilitySchema.describe(
    'Describes which client-side SDKs can use new flags by default',
  ),
  name: type('string').describe('A human-friendly name for the project'),
  '_access?': AccessSchema.describe('Details on the allowed and denied actions for this project'),
  tags: type('string[]').describe('A list of tags for the project'),
  'defaultReleasePipelineKey?': type('string').describe(
    'The key of the default release pipeline for this project',
  ),
  environments: type(EnvironmentSchema).array().describe('A list of environments for the project'),
})

export type ProjectRep = typeof ProjectRepSchema.infer

export const ProjectSummarySchema = type({
  _id: type('string').describe('The ID of this project'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  key: type('string').describe('The project key'),
  name: type('string').describe('The project name'),
})

export type ProjectSummary = typeof ProjectSummarySchema.infer

export const ProjectsSchema = type({
  _links: type({ '[string]': LinkSchema }).describe('A link to this resource.'),
  items: type(ProjectSchema).array().describe('List of projects.'),
  'totalCount?': 'number.integer',
})

export type Projects = typeof ProjectsSchema.infer

export const RandomizationUnitInputSchema = type({
  randomizationUnit: type('string').describe(
    'The unit of randomization. Must match the key of an existing context kind in this project.',
  ),
  'default?': type('boolean').describe(
    'If true, any experiment iterations created within this project will default to using this randomization unit. A project can only have one default randomization unit.',
  ),
  'standardRandomizationUnit?': type('string').describe(
    '(deprecated) This field is deprecated and will be removed. Use randomizationUnit instead.',
  ),
})

export type RandomizationUnitInput = typeof RandomizationUnitInputSchema.infer

export const RandomizationSettingsPutSchema = type({
  randomizationUnits: type(RandomizationUnitInputSchema)
    .array()
    .describe('An array of randomization units allowed for this project.'),
})

export type RandomizationSettingsPut = typeof RandomizationSettingsPutSchema.infer

export const RandomizationUnitRepSchema = type({
  'randomizationUnit?': type('string').describe('The unit of randomization. Defaults to user.'),
  'default?': type('boolean').describe(
    'Whether this randomization unit is the default for experiments',
  ),
  '_hidden?': 'boolean',
  '_displayName?': type('string').describe(
    'The display name for the randomization unit, displayed in the LaunchDarkly user interface.',
  ),
})

export type RandomizationUnitRep = typeof RandomizationUnitRepSchema.infer

export const RandomizationSettingsRepSchema = type({
  '_projectId?': type('string').describe('The project ID'),
  '_projectKey?': type('string').describe('The project key'),
  'randomizationUnits?': type(RandomizationUnitRepSchema)
    .array()
    .describe('An array of the randomization units in this project'),
  '_creationDate?': UnixMillisSchema.describe('Timestamp of when the experiment was created'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type RandomizationSettingsRep = typeof RandomizationSettingsRepSchema.infer

export const RateLimitedErrorRepSchema = type({
  code: type('string').describe('Specific error code encountered'),
  message: type('string').describe('Description of the error'),
})

export type RateLimitedErrorRep = typeof RateLimitedErrorRepSchema.infer

export const RecentTriggerBodySchema = type({
  'timestamp?': UnixMillisSchema.describe('Timestamp of the incoming trigger webhook'),
  'jsonBody?': type({ '[string]': 'unknown' }).describe(
    'The marshalled JSON request body for the incoming trigger webhook. If this is empty or contains invalid JSON, the timestamp is recorded but this field will be empty.',
  ),
})

export type RecentTriggerBody = typeof RecentTriggerBodySchema.infer

export const RelayAutoConfigRepSchema = type({
  _id: ObjectIdSchema.describe('The ID of the Relay Proxy configuration'),
  '_creator?': MemberSummarySchema.describe(
    'Details on the member who created this Relay Proxy configuration',
  ),
  '_access?': AccessSchema.describe(
    'Details on the allowed and denied actions for this Relay Proxy configuration',
  ),
  name: type('string').describe('A human-friendly name for the Relay Proxy configuration'),
  policy: type(StatementSchema)
    .array()
    .describe(
      'A description of what environments and projects the Relay Proxy should include or exclude',
    ),
  'fullKey?': type('string').describe('The Relay Proxy configuration key'),
  displayKey: type('string').describe(
    'The last few characters of the Relay Proxy configuration key, displayed in the LaunchDarkly UI',
  ),
  creationDate: UnixMillisSchema.describe(
    'Timestamp of when the Relay Proxy configuration was created',
  ),
  lastModified: UnixMillisSchema.describe(
    'Timestamp of when the Relay Proxy configuration was most recently modified',
  ),
})

export type RelayAutoConfigRep = typeof RelayAutoConfigRepSchema.infer

export const RelayAutoConfigCollectionRepSchema = type({
  items: type(RelayAutoConfigRepSchema).array().describe('An array of Relay Proxy configurations'),
})

export type RelayAutoConfigCollectionRep = typeof RelayAutoConfigCollectionRepSchema.infer

export const RelayAutoConfigPostSchema = type({
  name: type('string').describe('A human-friendly name for the Relay Proxy configuration'),
  policy: type(StatementSchema)
    .array()
    .describe(
      'A description of what environments and projects the Relay Proxy should include or exclude. To learn more, read [Write an inline policy](https://launchdarkly.com/docs/sdk/relay-proxy/automatic-configuration#write-an-inline-policy).',
    ),
})

export type RelayAutoConfigPost = typeof RelayAutoConfigPostSchema.infer

export const ReleasePipelineSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the release pipeline was created'),
  'description?': type('string').describe('The release pipeline description'),
  key: type('string').describe('The release pipeline key'),
  name: type('string').describe('The release pipeline name'),
  phases: type(PhaseSchema)
    .array()
    .describe(
      'An ordered list of the release pipeline phases. Each phase is a logical grouping of one or more environments that share attributes for rolling out changes.',
    ),
  'tags?': type('string[]').describe("A list of the release pipeline's tags"),
  '_version?': type('number.integer').describe('The release pipeline version'),
  '_access?': AccessSchema.describe(
    'Details on the allowed and denied actions for this release pipeline',
  ),
  'isProjectDefault?': type('boolean').describe(
    'Whether this release pipeline is the default pipeline for the project',
  ),
  '_isLegacy?': type('boolean').describe('Whether this release pipeline is a legacy pipeline'),
})

export type ReleasePipeline = typeof ReleasePipelineSchema.infer

export const ReleasePipelineCollectionSchema = type({
  items: type(ReleasePipelineSchema).array().describe('An array of release pipelines'),
  totalCount: type('number.integer').describe('Total number of release pipelines'),
})

export type ReleasePipelineCollection = typeof ReleasePipelineCollectionSchema.infer

export const RepositoryRepSchema = type({
  name: type('string').describe('The repository name'),
  'sourceLink?': type('string').describe('A URL to access the repository'),
  'commitUrlTemplate?': type('string').describe(
    'A template for constructing a valid URL to view the commit',
  ),
  'hunkUrlTemplate?': type('string').describe(
    'A template for constructing a valid URL to view the hunk',
  ),
  type: type("'bitbucket' | 'custom' | 'github' | 'gitlab'").describe('The type of repository'),
  defaultBranch: type('string').describe("The repository's default branch"),
  enabled: type('boolean').describe(
    'Whether or not a repository is enabled for code reference scanning',
  ),
  version: type('number.integer').describe("The version of the repository's saved information"),
  'branches?': type(BranchRepSchema)
    .array()
    .describe("An array of the repository's branches that have been scanned for code references"),
  _links: type({ '[string]': 'unknown' }),
  '_access?': AccessSchema,
})

export type RepositoryRep = typeof RepositoryRepSchema.infer

export const RepositoryCollectionRepSchema = type({
  _links: type({ '[string]': LinkSchema }),
  items: type(RepositoryRepSchema).array().describe('An array of repositories'),
})

export type RepositoryCollectionRep = typeof RepositoryCollectionRepSchema.infer

export const RootResponseSchema = type({ links: type({ '[string]': LinkSchema }) })

export type RootResponse = typeof RootResponseSchema.infer

export const SdkListRepSchema = type({
  _links: type({ '[string]': 'unknown' }).describe(
    'The location and content type of related resources',
  ),
  sdks: type('string[]').describe('The list of SDK names'),
})

export type SdkListRep = typeof SdkListRepSchema.infer

export const SdkVersionDetailsRepSchema = type({
  'name?': 'string',
  'version?': 'string',
  'type?': 'string',
  'projectId?': 'string',
  'projectKey?': 'string',
  'projectName?': 'string',
  'environmentId?': 'string',
  'environmentKey?': 'string',
  'environmentName?': 'string',
  'applicationId?': 'string',
  'ldLatestVersion?': 'string',
  'eolStatus?': type('string').describe(
    'The end of life (EOL) status of the SDK version. Possible values are: <br/>- <code>EolAllClear</code>: the SDK version is current<br/>- <code>EolNear</code>: the SDK version is approaching EOL<br/>- <code>EolPast</code>: the SDK version is past EOL<br/>- <code>MajorVersionAvailable</code>: a new major version is available but the current version is not near EOL<br/>- <code>EolUnknown</code>: the EOL status cannot be determined.',
  ),
  'latestReleaseUrl?': 'string',
  'connectionType?': 'string',
  'relayVersion?': 'string',
  'relayEolStatus?': type('string').describe(
    'The end of life status of the Relay Proxy version. Only present when the SDK connects through a Relay Proxy. Uses the same values as <code>eolStatus</code>.',
  ),
  'relayLatestVersion?': 'string',
  'relayLatestReleaseUrl?': 'string',
})

export type SdkVersionDetailsRep = typeof SdkVersionDetailsRepSchema.infer

export const SdkVersionRepSchema = type({
  sdk: type('string').describe('The SDK name, or "Unknown"'),
  version: type('string').describe('The version number, or "Unknown"'),
})

export type SdkVersionRep = typeof SdkVersionRepSchema.infer

export const SdkVersionListRepSchema = type({
  _links: type({ '[string]': 'unknown' }).describe(
    'The location and content type of related resources',
  ),
  sdkVersions: type(SdkVersionRepSchema).array().describe('The list of SDK names and versions'),
})

export type SdkVersionListRep = typeof SdkVersionListRepSchema.infer

export const SegmentBodySchema = type({
  name: type('string').describe('A human-friendly name for the segment'),
  key: type('string').describe('A unique key used to reference the segment'),
  'description?': type('string').describe("A description of the segment's purpose"),
  'tags?': type('string[]').describe('Tags for the segment'),
  'unbounded?': type('boolean').describe(
    'Whether to create a standard segment (<code>false</code>) or a big segment (<code>true</code>). Standard segments include rule-based and smaller list-based segments. Big segments include larger list-based segments and synced segments. Only use a big segment if you need to add more than 15,000 individual targets.',
  ),
  'unboundedContextKind?': type('string').describe('For big segments, the targeted context kind.'),
})

export type SegmentBody = typeof SegmentBodySchema.infer

export const SegmentUserListSchema = type({ 'add?': 'string[]', 'remove?': 'string[]' })

export type SegmentUserList = typeof SegmentUserListSchema.infer

export const SegmentUserStateSchema = type({
  'included?': SegmentUserListSchema,
  'excluded?': SegmentUserListSchema,
})

export type SegmentUserState = typeof SegmentUserStateSchema.infer

export const SeriesListRepSchema = type({
  _links: type({ '[string]': 'unknown' }).describe(
    'The location and content type of related resources',
  ),
  metadata: type(SeriesMetadataRepSchema).array().describe('Metadata about each series'),
  series: type(SeriesTimeSliceRepSchema)
    .array()
    .describe(
      "An array of data points with timestamps. Each element of the array is an object with a 'time' field, whose value is the timestamp, and one or more key fields. If there are multiple key fields, they are labeled '0', '1', and so on, and are explained in the <code>metadata</code>.",
    ),
})

export type SeriesListRep = typeof SeriesListRepSchema.infer

export const SeriesTimeSliceRepFloatSchema = type({ '[string]': 'number' })

export type SeriesTimeSliceRepFloat = typeof SeriesTimeSliceRepFloatSchema.infer

export const SeriesListRepFloatSchema = type({
  _links: type({ '[string]': 'unknown' }).describe(
    'The location and content type of related resources',
  ),
  metadata: type(SeriesMetadataRepSchema).array().describe('Metadata about each series'),
  series: type(SeriesTimeSliceRepFloatSchema)
    .array()
    .describe(
      "An array of data points with timestamps. Each element of the array is an object with a 'time' field, whose value is the timestamp, and one or more key fields. If there are multiple key fields, they are labeled '0', '1', and so on, and are explained in the <code>metadata</code>.",
    ),
  'projectedSeries?': type(SeriesTimeSliceRepFloatSchema)
    .array()
    .describe(
      "Cumulative projected usage by day for the full billing period, when available. Each element matches the structure of <code>series</code>: an object with a 'time' field and a '0' value field. The projected (non-actual) portion begins where the actual <code>series</code> ends.",
    ),
})

export type SeriesListRepFloat = typeof SeriesListRepFloatSchema.infer

export const StatisticRepSchema = type({
  name: type('string').describe('The repository name'),
  type: type("'bitbucket' | 'custom' | 'github' | 'gitlab'").describe('The type of repository'),
  sourceLink: type('string').describe('A URL to access the repository'),
  defaultBranch: type('string').describe("The repository's default branch"),
  enabled: type('boolean').describe(
    'Whether or not a repository is enabled for code reference scanning',
  ),
  version: type('number.integer').describe("The version of the repository's saved information"),
  hunkCount: type('number.integer').describe(
    'The number of code reference hunks in which the flag appears in this repository',
  ),
  fileCount: type('number.integer').describe(
    'The number of files in which the flag appears in this repository',
  ),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'latestCommitTime?': UnixMillisSchema.describe(
    'The timestamp of the latest commit in the repository including the flag',
  ),
})

export type StatisticRep = typeof StatisticRepSchema.infer

export const StatisticCollectionRepSchema = type({
  flags: type({ '[string]': type(StatisticRepSchema).array() }).describe(
    'A map of flag keys to a list of code reference statistics for each code repository in which the flag key appears',
  ),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type StatisticCollectionRep = typeof StatisticCollectionRepSchema.infer

export const StatisticsRootSchema = type({
  'projects?': type(LinkSchema)
    .array()
    .describe('The location and content type of all projects that have code references'),
  'self?': LinkSchema.describe('The location and content type for accessing this resource'),
})

export type StatisticsRoot = typeof StatisticsRootSchema.infer

export const StatusConflictErrorRepSchema = type({
  code: type('string').describe('Specific error code encountered'),
  message: type('string').describe('Description of the error'),
})

export type StatusConflictErrorRep = typeof StatusConflictErrorRepSchema.infer

export const StatusServiceUnavailableSchema = type({
  code: type('string').describe('Specific error code encountered'),
  message: type('string').describe('Description of the error'),
})

export type StatusServiceUnavailable = typeof StatusServiceUnavailableSchema.infer

export const TeamProjectsSchema = type({
  'totalCount?': 'number.integer',
  'items?': type(ProjectSummarySchema)
    .array()
    .describe(
      'Details on each project where team members have write privileges on at least one resource type (e.g. flags)',
    ),
})

export type TeamProjects = typeof TeamProjectsSchema.infer

export const TeamCustomRoleSchema = type({
  'key?': type('string').describe('The key of the custom role'),
  'name?': type('string').describe('The name of the custom role'),
  'projects?': TeamProjectsSchema.describe(
    'Details on the projects where team members have write privileges on at least one resource type (e.g. flags)',
  ),
  'appliedOn?': UnixMillisSchema.describe(
    'Timestamp of when the custom role was assigned to this team',
  ),
})

export type TeamCustomRole = typeof TeamCustomRoleSchema.infer

export const TeamCustomRolesSchema = type({
  'totalCount?': type('number.integer').describe(
    'The number of custom roles assigned to this team',
  ),
  'items?': type(TeamCustomRoleSchema)
    .array()
    .describe('An array of the custom roles that have been assigned to this team'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type TeamCustomRoles = typeof TeamCustomRolesSchema.infer

export const TeamMembersSchema = type({
  'totalCount?': type('number.integer').describe(
    'The total count of members that belong to the team',
  ),
})

export type TeamMembers = typeof TeamMembersSchema.infer

export const TeamMaintainersSchema = type({
  'totalCount?': type('number.integer').describe('The number of maintainers of the team'),
  'items?': type(MemberSummarySchema)
    .array()
    .describe('Details on the members that have been assigned as maintainers of the team'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type TeamMaintainers = typeof TeamMaintainersSchema.infer

export const TeamSchema = type({
  'description?': type('string').describe('A description of the team'),
  'key?': type('string').describe('The team key'),
  'name?': type('string').describe('A human-friendly name for the team'),
  '_access?': AccessSchema.describe('Details on the allowed and denied actions for this team'),
  '_creationDate?': UnixMillisSchema.describe('Timestamp of when the team was created'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  '_lastModified?': UnixMillisSchema.describe(
    'Timestamp of when the team was most recently updated',
  ),
  '_version?': type('number.integer').describe('The team version'),
  '_idpSynced?': type('boolean').describe(
    'Whether the team has been synced with an external identity provider (IdP). Team sync is available to customers on an Enterprise plan.',
  ),
  'roleAttributes?': RoleAttributeMapSchema.describe('A map of role attributes for the team'),
  'roles?': TeamCustomRolesSchema.describe(
    'Paginated list of the custom roles assigned to this team. Only included if specified in the <code>expand</code> query parameter.',
  ),
  'members?': TeamMembersSchema.describe(
    'Details on the total count of members that belong to the team. Only included if specified in the <code>expand</code> query parameter.',
  ),
  'projects?': TeamProjectsSchema.describe(
    'Paginated list of the projects that the team has any write access to. Only included if specified in the <code>expand</code> query parameter.',
  ),
  'maintainers?': TeamMaintainersSchema.describe(
    'Paginated list of the maintainers assigned to this team. Only included if specified in the <code>expand</code> query parameter.',
  ),
})

export type Team = typeof TeamSchema.infer

export const TeamImportsRepSchema = type({
  'items?': type(MemberImportItemSchema)
    .array()
    .describe('An array of details about the members requested to be added to this team'),
})

export type TeamImportsRep = typeof TeamImportsRepSchema.infer

export const TeamsSchema = type({
  items: type(TeamSchema).array().describe('An array of teams'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'totalCount?': type('number.integer').describe('The number of teams'),
})

export type Teams = typeof TeamsSchema.infer

export const TokenSchema = type({
  _id: ObjectIdSchema.describe('The ID of the access token'),
  ownerId: ObjectIdSchema.describe('The ID of the owner of the account for the access token'),
  memberId: ObjectIdSchema.describe('The ID of the member who created the access token'),
  '_member?': MemberSummarySchema.describe('Details on the member who created the access token'),
  'name?': type('string').describe('A human-friendly name for the access token'),
  'description?': type('string').describe('A description for the access token'),
  creationDate: UnixMillisSchema.describe('Timestamp of when the access token was created'),
  lastModified: UnixMillisSchema.describe('Timestamp of the last modification of the access token'),
  'customRoleIds?': type(ObjectIdSchema)
    .array()
    .describe('A list of custom role IDs to use as access limits for the access token'),
  'inlineRole?': type(StatementSchema)
    .array()
    .describe(
      'An array of policy statements, with three attributes: effect, resources, actions. May be used in place of a role.',
    ),
  'role?': type('string').describe('Base role for the token'),
  'token?': type('string').describe(
    'The token value. When creating or resetting, contains the entire token value. Otherwise, contains the last four characters.',
  ),
  'serviceToken?': type('boolean').describe('Whether this is a service token or a personal token'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'defaultApiVersion?': type('number.integer').describe('The default API version for this token'),
  'lastUsed?': UnixMillisSchema.describe('Timestamp of when the access token was last used'),
  'expiry?': UnixMillisSchema.describe(
    'Timestamp of when the access token expires. Omitted when the token has no expiry.',
  ),
})

export type Token = typeof TokenSchema.infer

export const TokensSchema = type({
  'items?': type(TokenSchema).array().describe('An array of access tokens'),
  '_links?': type({ '[string]': LinkSchema }),
  'totalCount?': type('number.integer').describe('The number of access tokens returned'),
})

export type Tokens = typeof TokensSchema.infer

export const TriggerWorkflowRepSchema = type({
  '_id?': FeatureWorkflowIdSchema.describe('The ID of this flag trigger'),
  '_version?': type('number.integer').describe('The flag trigger version'),
  '_creationDate?': UnixMillisSchema.describe('Timestamp of when the flag trigger was created'),
  '_maintainerId?': type('string').describe('The ID of the flag trigger maintainer'),
  '_maintainer?': MemberSummarySchema.describe(
    'Details on the member who maintains this flag trigger',
  ),
  'enabled?': type('boolean').describe('Whether the flag trigger is currently enabled'),
  '_status?': type("'active' | 'inactive' | 'failed'").describe(
    'The trigger state: active, inactive, or failed',
  ),
  '_lastFailedAt?': UnixMillisSchema.describe(
    'Timestamp of when the trigger most recently entered failed state',
  ),
  '_integrationKey?': type('string').describe(
    'The unique identifier of the integration for your trigger',
  ),
  'instructions?': InstructionsSchema.describe('Details on the action to perform when triggering'),
  '_lastTriggeredAt?': UnixMillisSchema.describe(
    'Timestamp of when the trigger was most recently executed',
  ),
  '_recentTriggerBodies?': type(RecentTriggerBodySchema)
    .array()
    .describe('Details on recent flag trigger requests.'),
  '_triggerCount?': type('number.integer').describe(
    'Number of times the trigger has been executed',
  ),
  'triggerURL?': type('string').describe('The unguessable URL for this flag trigger'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type TriggerWorkflowRep = typeof TriggerWorkflowRepSchema.infer

export const TriggerWorkflowCollectionRepSchema = type({
  'items?': type(TriggerWorkflowRepSchema).array().describe('An array of flag triggers'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type TriggerWorkflowCollectionRep = typeof TriggerWorkflowCollectionRepSchema.infer

export const UnauthorizedErrorRepSchema = type({
  code: type('string').describe('Specific error code encountered'),
  message: type('string').describe('Description of the error'),
})

export type UnauthorizedErrorRep = typeof UnauthorizedErrorRepSchema.infer

export const UpdatePhaseStatusInputSchema = type({
  'status?': PhaseStatusSchema.describe('Status of the phase'),
  'audiences?': type(PipelineReleaseAudienceConfigInputSchema)
    .array()
    .describe('Extra configuration for audiences required upon phase initialization.'),
})

export type UpdatePhaseStatusInput = typeof UpdatePhaseStatusInputSchema.infer

export const UpdateReleasePipelineInputSchema = type({
  'description?': type('string').describe('The release pipeline description'),
  name: type('string').describe('The name of the release pipeline'),
  phases: type(CreatePhaseInputSchema)
    .array()
    .describe(
      'A logical grouping of one or more environments that share attributes for rolling out changes',
    ),
  'tags?': type('string[]').describe('A list of tags for this release pipeline'),
})

export type UpdateReleasePipelineInput = typeof UpdateReleasePipelineInputSchema.infer

export const UpsertContextKindPayloadSchema = type({
  name: type('string').describe('The context kind name'),
  'description?': type('string').describe('The context kind description'),
  'hideInTargeting?': type('boolean').describe('Alias for archived.'),
  'archived?': type('boolean').describe(
    'Whether the context kind is archived. Archived context kinds are unavailable for targeting.',
  ),
  'version?': type('number.integer').describe(
    'The context kind version. If not specified when the context kind is created, defaults to 1.',
  ),
})

export type UpsertContextKindPayload = typeof UpsertContextKindPayloadSchema.infer

export const UpsertFlagDefaultsPayloadSchema = type({
  tags: type('string[]').describe('A list of default tags for each flag'),
  temporary: type('boolean').describe('Whether the flag should be temporary by default'),
  booleanDefaults: BooleanFlagDefaultsSchema,
  defaultClientSideAvailability: DefaultClientSideAvailabilitySchema.describe(
    'Which client-side SDK types can use this flag by default.',
  ),
})

export type UpsertFlagDefaultsPayload = typeof UpsertFlagDefaultsPayloadSchema.infer

export const UpsertResponseRepSchema = type({
  'status?': type('string').describe('The status of the create or update operation'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type UpsertResponseRep = typeof UpsertResponseRepSchema.infer

export const UserSchema = type({
  'key?': type('string').describe('The user key. This is the only mandatory user attribute.'),
  'secondary?': type('string').describe(
    'If provided, used with the user key to generate a variation in percentage rollouts',
  ),
  'ip?': type('string').describe("The user's IP address"),
  'country?': type('string').describe("The user's country"),
  'email?': type('string').describe("The user's email"),
  'firstName?': type('string').describe("The user's first name"),
  'lastName?': type('string').describe("The user's last name"),
  'avatar?': type('string').describe('An absolute URL to an avatar image.'),
  'name?': type('string').describe("The user's full name"),
  'anonymous?': type('boolean').describe(
    'Whether the user is anonymous. If true, this user does not appear on the Contexts list in the LaunchDarkly user interface.',
  ),
  'custom?': type({ '[string]': 'unknown' }).describe(
    'Any other custom attributes for this user. Custom attributes contain any other user data that you would like to use to conditionally target your users.',
  ),
  'privateAttrs?': type('string[]').describe(
    "A list of attribute names that are marked as private. You can use these attributes in targeting rules and segments. If you are using a server-side SDK, the SDK will not send the private attribute back to LaunchDarkly. If you are using a client-side SDK, the SDK will send the private attribute back to LaunchDarkly for evaluation. However, the SDK won't send the attribute to LaunchDarkly in events data, LaunchDarkly won't store the private attribute, and the private attribute will not appear on the Contexts list.",
  ),
})

export type User = typeof UserSchema.infer

export const UserFlagSettingSchema = type({
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources.',
  ),
  _value: type('unknown').describe(
    'The value of the flag variation that the user receives. If there is no defined default rule, this is null.',
  ),
  setting: type('unknown').describe(
    "Whether the user is explicitly targeted to receive a particular variation. The setting is false if you have turned off a feature flag for a user. It is null if you haven't assigned that user to a specific variation.",
  ),
  'reason?': EvaluationReasonSchema.describe(
    'Contains information about why that variation was selected.',
  ),
})

export type UserFlagSetting = typeof UserFlagSettingSchema.infer

export const UserFlagSettingsSchema = type({
  items: type({ '[string]': UserFlagSettingSchema }).describe(
    'An array of flag settings for the user',
  ),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type UserFlagSettings = typeof UserFlagSettingsSchema.infer

export const UserRecordSchema = type({
  'lastPing?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the last time this user was seen'),
  'environmentId?': ObjectIdSchema.describe('The environment ID'),
  'ownerId?': ObjectIdSchema.describe('The ID of the member who is the owner for this account'),
  'user?': UserSchema.describe('Details on the user'),
  'sortValue?': type('unknown').describe(
    'If this record is returned as part of a list, the value used to sort the list. This is only included when the <code>sort</code> query parameter is specified. It is a time, in Unix milliseconds, if the sort is by <code>lastSeen</code>. It is a user key if the sort is by <code>userKey</code>.',
  ),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  '_access?': AccessSchema.describe('Details on the allowed and denied actions for this user'),
})

export type UserRecord = typeof UserRecordSchema.infer

export const UserSegmentsSchema = type({
  items: type(UserSegmentSchema).array().describe('An array of segments'),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'totalCount?': type('number.integer').describe('The total number of segments'),
})

export type UserSegments = typeof UserSegmentsSchema.infer

export const UsersSchema = type({
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  totalCount: type('number.integer').describe('The total number of users in the environment'),
  items: type(UserRecordSchema).array().describe('Details on the users'),
})

export type Users = typeof UsersSchema.infer

export const UsersRepSchema = type({
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  totalCount: type('number.integer').describe('The total number of users in the environment'),
  items: type(UserRecordSchema).array().describe('Details on the users'),
})

export type UsersRep = typeof UsersRepSchema.infer

export const ValuePutSchema = type({
  'setting?': type('unknown').describe(
    "The variation value to set for the context. Must match the flag's variation type.",
  ),
  'comment?': type('string').describe('Optional comment describing the change'),
})

export type ValuePut = typeof ValuePutSchema.infer

export const VersionsRepSchema = type({
  validVersions: type(DateVersionSchema)
    .array()
    .describe(
      'A list of all valid API versions. To learn more about our versioning, read [Versioning](https://launchdarkly.com/docs/api#versioning).',
    ),
  latestVersion: DateVersionSchema.describe('The most recently released version of the API'),
  currentVersion: DateVersionSchema.describe(
    'The version of the API currently in use. Typically this is the API version specified for your access token. If you add the <code>LD-API-Version: beta</code> header to your request, this will be equal to the <code>latestVersion</code>.',
  ),
  'beta?': type('boolean').describe(
    'Whether the version of the API currently is use is a beta version. This is always <code>true</code> if you add the <code>LD-API-Version: beta</code> header to your request.',
  ),
})

export type VersionsRep = typeof VersionsRepSchema.infer

export const WarehouseDestinationSetupScriptRepSchema = type({
  'script?': type('string').describe('The SQL setup script to run in your data warehouse'),
  'publicKey?': type('string').describe(
    'The RSA public key (Snowflake only) to store as the destination public_key',
  ),
  'publicKeyPkcs8?': type('string').describe('The PKCS8 RSA public key (Snowflake only)'),
  'redshiftIAMPermissionsPolicy?': type('string').describe(
    'For Redshift, present only when clusterIdentifier, clusterRegion, and clusterAwsAccountId are supplied in the request body.',
  ),
  'redshiftIAMTrustPolicy?': type('string').describe(
    'For Redshift, present only when clusterIdentifier, clusterRegion, and clusterAwsAccountId are supplied in the request body.',
  ),
  's3BucketName?': type('string').describe(
    'The S3 staging bucket name (ClickHouse and Redshift). For Redshift this is the name chosen for setup, a previously saved name, or an auto-generated default.',
  ),
})

export type WarehouseDestinationSetupScriptRep =
  typeof WarehouseDestinationSetupScriptRepSchema.infer

export const WebhookSchema = type({
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  _id: type('string').describe('The ID of this webhook'),
  'name?': type('string').describe('A human-readable name for this webhook'),
  url: type('string').describe(
    'The URL to which LaunchDarkly sends an HTTP POST payload for this webhook',
  ),
  'secret?': type('string').describe('The secret for this webhook'),
  'hasBearerToken?': type('boolean').describe(
    'Whether this webhook sends a bearer token. The token itself is never returned.',
  ),
  'statements?': type(StatementSchema)
    .array()
    .describe(
      'Represents a Custom role policy, defining a resource kinds filter the webhook responds to.',
    ),
  on: type('boolean').describe('Whether or not this webhook is enabled'),
  tags: type('string[]').describe('List of tags for this webhook'),
  '_access?': AccessSchema.describe('Details on the allowed and denied actions for this webhook'),
})

export type Webhook = typeof WebhookSchema.infer

export const WebhooksSchema = type({
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  items: type(WebhookSchema).array().describe('An array of webhooks'),
})

export type Webhooks = typeof WebhooksSchema.infer

export const WorkflowTemplateOutputSchema = type({
  _id: 'string',
  _key: 'string',
  'name?': 'string',
  _creationDate: UnixMillisSchema,
  _ownerId: 'string',
  _maintainerId: 'string',
  _links: type({ '[string]': LinkSchema }),
  'description?': 'string',
  'stages?': type(StageOutputSchema).array(),
})

export type WorkflowTemplateOutput = typeof WorkflowTemplateOutputSchema.infer

export const WorkflowTemplatesListingOutputRepSchema = type({
  items: type(WorkflowTemplateOutputSchema).array(),
})

export type WorkflowTemplatesListingOutputRep = typeof WorkflowTemplatesListingOutputRepSchema.infer

export const ApprovalRequestPatchInputSchema = type({
  'comment?': type('string').describe('Optional comment describing the update'),
  instructions: InstructionsSchema.describe('The instructions to perform when updating'),
})

export type ApprovalRequestPatchInput = typeof ApprovalRequestPatchInputSchema.infer

export const CompleteSetupPostBodySchema = type({ 'publicKey?': 'string' })

export type CompleteSetupPostBody = typeof CompleteSetupPostBodySchema.infer

export const SourceFlagSchema = type({
  key: type('string').describe('The environment key for the source environment'),
  'version?': type('number.integer').describe('The version of the source flag from which to copy'),
})

export type SourceFlag = typeof SourceFlagSchema.infer

export const CreateCopyFlagConfigApprovalRequestRequestSchema = type({
  'comment?': type('string').describe('Optional comment describing the approval request'),
  description: type('string').describe('A brief description of your changes'),
  'notifyMemberIds?': type('string[]').describe(
    'An array of member IDs. These members are notified to review the approval request.',
  ),
  'notifyTeamKeys?': type('string[]').describe(
    'An array of team keys. The members of these teams are notified to review the approval request.',
  ),
  source: SourceFlagSchema.describe('The flag to copy'),
  'includedActions?': type(
    "'updateOn' | 'updateFallthrough' | 'updateOffVariation' | 'updateRules' | 'updateTargets' | 'updatePrerequisites'",
  )
    .array()
    .describe(
      'Optional list of the flag changes to copy from the source environment to the target environment. You may include either <code>includedActions</code> or <code>excludedActions</code>, but not both. If neither are included, then all flag changes will be copied.',
    ),
  'excludedActions?': type(
    "'updateOn' | 'updateFallthrough' | 'updateOffVariation' | 'updateRules' | 'updateTargets' | 'updatePrerequisites'",
  )
    .array()
    .describe(
      'Optional list of the flag changes NOT to copy from the source environment to the target environment. You may include either <code>includedActions</code> or <code>excludedActions</code>, but not both. If neither are included, then all flag changes will be copied.',
    ),
})

export type CreateCopyFlagConfigApprovalRequestRequest =
  typeof CreateCopyFlagConfigApprovalRequestRequestSchema.infer

export const CreateFlagConfigApprovalRequestRequestSchema = type({
  'comment?': type('string').describe('Optional comment describing the approval request'),
  description: type('string').describe("A brief description of the changes you're requesting"),
  instructions: InstructionsSchema.describe(
    'List of instructions in semantic patch format to be applied to the feature flag. Review the [Update feature flag](https://launchdarkly.com/docs/ld-docs/api/feature-flags/patch-feature-flag) documentation for details on available instructions.',
  ),
  'notifyMemberIds?': type('string[]').describe(
    'An array of member IDs. These members are notified to review the approval request.',
  ),
  'notifyTeamKeys?': type('string[]').describe(
    'An array of team keys. The members of these teams are notified to review the approval request.',
  ),
  'executionDate?': UnixMillisSchema.describe('Timestamp for when instructions will be executed'),
  'operatingOnId?': type('string').describe(
    'The ID of a scheduled change. Include this if your <code>instructions</code> include editing or deleting a scheduled change.',
  ),
  'integrationConfig?': FormVariableConfigSchema.describe(
    'Additional approval request fields for third-party integration approval systems. If you are using a third-party integration to manage approval requests, these additional fields will be described in the <code>manifest.json</code> for that integration, at https://github.com/launchdarkly/integration-framework.',
  ),
})

export type CreateFlagConfigApprovalRequestRequest =
  typeof CreateFlagConfigApprovalRequestRequestSchema.infer

export const FlagDefaultsRepSchema = type({
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'key?': type('string').describe('A unique key for the flag default'),
  'tags?': type('string[]').describe('A list of default tags for each flag'),
  'temporary?': type('boolean').describe('Whether the flag should be temporary by default'),
  'defaultClientSideAvailability?': ClientSideAvailabilitySchema.describe(
    'Which client-side SDK types can use this flag by default. Set <code>usingMobileKey</code> to make the flag available for mobile SDKs. Set <code>usingEnvironmentId</code> to make the flag available for client-side SDKs.',
  ),
  'booleanDefaults?': BooleanDefaultsSchema.describe(
    'Defaults for boolean flags within this project',
  ),
})

export type FlagDefaultsRep = typeof FlagDefaultsRepSchema.infer

export const FlagLinkPostSchema = type({
  'key?': type('string').describe('The flag link key'),
  'integrationKey?': type('string').describe(
    'The integration key for an integration whose <code>manifest.json</code> includes the <code>flagLink</code> capability, if this is a flag link for an existing integration. Do not include for URL flag links.',
  ),
  'timestamp?': UnixMillisSchema.describe(
    'The time, in Unix milliseconds, to mark this flag link as associated with the external URL. If omitted, defaults to the creation time of this flag link.',
  ),
  'deepLink?': type('string').describe(
    'The URL for the external resource you are linking the flag to',
  ),
  'title?': type('string').describe('The title of the flag link'),
  'description?': type('string').describe('The description of the flag link'),
  'metadata?': type({ '[string]': 'string' }).describe(
    "The metadata required by this integration in order to create a flag link, if this is a flag link for an existing integration. Defined in the integration's <code>manifest.json</code> file under <code>flagLink</code>.",
  ),
})

export type FlagLinkPost = typeof FlagLinkPostSchema.infer

export const FlagSempatchSchema = type({
  instructions: InstructionsSchema.describe(
    'Semantic patch instructions. The same ones that are valid for flags are valid here.',
  ),
  'comment?': 'string',
})

export type FlagSempatch = typeof FlagSempatchSchema.infer

export const InstructionUserRequestSchema = type({
  kind: type(
    "'addExpireUserTargetDate' | 'updateExpireUserTargetDate' | 'removeExpireUserTargetDate'",
  ).describe(
    'The type of change to make to the removal date for this user from individual targeting for this flag.',
  ),
  flagKey: type('string').describe('The flag key'),
  variationId: type('string').describe('ID of a variation on the flag'),
  'value?': type('number.integer').describe(
    'The time, in Unix milliseconds, when LaunchDarkly should remove the user from individual targeting for this flag. Required if <code>kind</code> is <code>addExpireUserTargetDate</code> or <code>updateExpireUserTargetDate</code>.',
  ),
  'version?': type('number.integer').describe(
    "The version of the expiring user target to update. Optional and only used if <code>kind</code> is <code>updateExpireUserTargetDate</code>. If included, update will fail if version doesn't match current version of the expiring user target.",
  ),
})

export type InstructionUserRequest = typeof InstructionUserRequestSchema.infer

export const IpListSchema = type({
  addresses: type('string[]').describe('A list of IP addresses used by the LaunchDarkly service'),
  outboundAddresses: type('string[]').describe(
    'A list of the IP addresses outgoing webhook notifications use',
  ),
})

export type IpList = typeof IpListSchema.infer

export const MembersPatchInputSchema = type({
  'comment?': type('string').describe('Optional comment describing the update'),
  instructions: InstructionsSchema.describe(
    'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require additional parameters as part of this object.',
  ),
})

export type MembersPatchInput = typeof MembersPatchInputSchema.infer

export const OauthClientPostSchema = type({
  'name?': type('string').describe('The name of your new LaunchDarkly OAuth 2.0 client.'),
  'redirectUri?': type('string').describe(
    'The redirect URI for your new OAuth 2.0 application. This should be an absolute URL conforming with the standard HTTPS protocol.',
  ),
  'description?': type('string').describe('Description of your OAuth 2.0 client.'),
})

export type OauthClientPost = typeof OauthClientPostSchema.infer

export const PatchFlagsRequestSchema = type({
  'comment?': type('string').describe('Optional comment describing the change'),
  instructions: type(InstructionSchema)
    .array()
    .describe('The instructions to perform when updating'),
})

export type PatchFlagsRequest = typeof PatchFlagsRequestSchema.infer

export const PatchSegmentExpiringTargetInstructionSchema = type({
  kind: type("'addExpiringTarget' | 'updateExpiringTarget' | 'removeExpiringTarget'").describe(
    "The type of change to make to the context's removal date from this segment",
  ),
  contextKey: type('string').describe('A unique key used to represent the context'),
  contextKind: type('string').describe('The kind of context'),
  targetType: type("'included' | 'excluded'").describe("The segment's target type"),
  'value?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The time, in Unix milliseconds, when the context should be removed from this segment. Required if <code>kind</code> is <code>addExpiringTarget</code> or <code>updateExpiringTarget</code>.',
    ),
  'version?': type('number.integer').describe(
    "The version of the expiring target to update. Optional and only used if <code>kind</code> is <code>updateExpiringTarget</code>. If included, update will fail if version doesn't match current version of the expiring target.",
  ),
})

export type PatchSegmentExpiringTargetInstruction =
  typeof PatchSegmentExpiringTargetInstructionSchema.infer

export const PatchSegmentExpiringTargetInputRepSchema = type({
  'comment?': type('string').describe('Optional description of changes'),
  instructions: type(PatchSegmentExpiringTargetInstructionSchema)
    .array()
    .describe('Semantic patch instructions for the desired changes to the resource'),
})

export type PatchSegmentExpiringTargetInputRep =
  typeof PatchSegmentExpiringTargetInputRepSchema.infer

export const PatchSegmentInstructionSchema = type({
  kind: type(
    "'addExpireUserTargetDate' | 'updateExpireUserTargetDate' | 'removeExpireUserTargetDate'",
  ).describe("The type of change to make to the user's removal date from this segment"),
  userKey: type('string').describe('A unique key used to represent the user'),
  targetType: type("'included' | 'excluded'").describe("The segment's target type"),
  'value?': type('number.integer').describe(
    'The time, in Unix milliseconds, when the user should be removed from this segment. Required if <code>kind</code> is <code>addExpireUserTargetDate</code> or <code>updateExpireUserTargetDate</code>.',
  ),
  'version?': type('number.integer').describe(
    'The version of the segment to update. Required if <code>kind</code> is <code>updateExpireUserTargetDate</code>.',
  ),
})

export type PatchSegmentInstruction = typeof PatchSegmentInstructionSchema.infer

export const PatchSegmentRequestSchema = type({
  'comment?': type('string').describe('Optional description of changes'),
  instructions: type(PatchSegmentInstructionSchema)
    .array()
    .describe('Semantic patch instructions for the desired changes to the resource'),
})

export type PatchSegmentRequest = typeof PatchSegmentRequestSchema.infer

export const PatchUsersRequestSchema = type({
  'comment?': type('string').describe('Optional comment describing the change'),
  instructions: type(InstructionUserRequestSchema)
    .array()
    .describe('The instructions to perform when updating'),
})

export type PatchUsersRequest = typeof PatchUsersRequestSchema.infer

export const PermissionGrantInputSchema = type({
  'actionSet?': type("'maintainTeam'").describe(
    'A group of related actions to allow. Specify either <code>actionSet</code> or <code>actions</code>. Use <code>maintainTeam</code> to add team maintainers.',
  ),
  'actions?': type('string[]').describe(
    'A list of actions to allow. Specify either <code>actionSet</code> or <code>actions</code>. To learn more, read [Role actions](https://launchdarkly.com/docs/ld-docs/home/account/role-actions).',
  ),
  'memberIDs?': type('string[]').describe('A list of member IDs who receive the permission grant.'),
})

export type PermissionGrantInput = typeof PermissionGrantInputSchema.infer

export const PostApprovalRequestApplyRequestSchema = type({
  'comment?': type('string').describe('Optional comment about the approval request'),
})

export type PostApprovalRequestApplyRequest = typeof PostApprovalRequestApplyRequestSchema.infer

export const PostApprovalRequestReviewRequestSchema = type({
  'kind?': type("'approve' | 'comment' | 'decline'").describe(
    'The type of review for this approval request',
  ),
  'comment?': type('string').describe('Optional comment about the approval request'),
})

export type PostApprovalRequestReviewRequest = typeof PostApprovalRequestReviewRequestSchema.infer

export const PutBranchSchema = type({
  name: type('string').describe('The branch name'),
  head: type('string').describe('An ID representing the branch HEAD. For example, a commit SHA.'),
  'updateSequenceId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An optional ID used to prevent older data from overwriting newer data. If no sequence ID is included, the newly submitted data will always be saved.',
    ),
  syncTime: UnixMillisSchema.describe('A timestamp indicating when the branch was last synced'),
  'references?': type(ReferenceRepSchema)
    .array()
    .describe('An array of flag references found on the branch'),
  'commitTime?': UnixMillisSchema.describe('A timestamp of the current commit'),
})

export type PutBranch = typeof PutBranchSchema.infer

export const RepositoryPostSchema = type({
  name: type('string').describe('The repository name'),
  'sourceLink?': type('string').describe('A URL to access the repository'),
  'commitUrlTemplate?': type('string').describe(
    'A template for constructing a valid URL to view the commit',
  ),
  'hunkUrlTemplate?': type('string').describe(
    'A template for constructing a valid URL to view the hunk',
  ),
  'type?': type("'bitbucket' | 'custom' | 'github' | 'gitlab'").describe(
    'The type of repository. If not specified, the default value is <code>custom</code>.',
  ),
  'defaultBranch?': type('string').describe(
    "The repository's default branch. If not specified, the default value is <code>main</code>.",
  ),
})

export type RepositoryPost = typeof RepositoryPostSchema.infer

export const SubscriptionPostSchema = type({
  name: type('string').describe('A human-friendly name for your audit log subscription.'),
  'statements?': StatementPostListSchema.describe(
    'The set of resources you wish to subscribe to audit log notifications for.',
  ),
  'on?': type('boolean').describe(
    'Whether or not you want your subscription to actively send events.',
  ),
  'tags?': type('string[]').describe('An array of tags for this subscription.'),
  config: type({ '[string]': 'unknown' }).describe(
    'The unique set of fields required to configure an audit log subscription integration of this type. Refer to the <code>formVariables</code> field in the corresponding <code>manifest.json</code> at https://github.com/launchdarkly/integration-framework/tree/main/integrations for a full list of fields for the integration you wish to configure.',
  ),
  'url?': type('string').describe(
    'Slack webhook receiver URL. Only necessary for legacy Slack webhook integrations.',
  ),
  'apiKey?': type('string').describe(
    'Datadog API key. Only necessary for legacy Datadog webhook integrations.',
  ),
})

export type SubscriptionPost = typeof SubscriptionPostSchema.infer

export const TeamPatchInputSchema = type({
  'comment?': type('string').describe('Optional comment describing the update'),
  instructions: InstructionsSchema.describe(
    'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require additional parameters as part of this object.',
  ),
})

export type TeamPatchInput = typeof TeamPatchInputSchema.infer

export const TeamPostInputSchema = type({
  'customRoleKeys?': type('string[]').describe('List of custom role keys the team will access'),
  'description?': type('string').describe('A description of the team'),
  key: type('string').describe('The team key'),
  'memberIDs?': type('string[]').describe('A list of member IDs who belong to the team'),
  name: type('string').describe('A human-friendly name for the team'),
  'permissionGrants?': type(PermissionGrantInputSchema)
    .array()
    .describe(
      'A list of permission grants. Permission grants allow access to a specific action, without having to create or update a custom role.',
    ),
  'roleAttributes?': RoleAttributeMapSchema.describe('A map of role attributes for the team'),
})

export type TeamPostInput = typeof TeamPostInputSchema.infer

export const TeamsPatchInputSchema = type({
  'comment?': type('string').describe('Optional comment describing the update'),
  instructions: InstructionsSchema.describe(
    'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require additional parameters as part of this object.',
  ),
})

export type TeamsPatchInput = typeof TeamsPatchInputSchema.infer

export const TriggerPostSchema = type({
  'comment?': type('string').describe('Optional comment describing the trigger'),
  'instructions?': type(InstructionSchema)
    .array()
    .describe(
      'The action to perform when triggering. This should be an array with a single object that looks like <code>{"kind": "flag_action"}</code>. Supported flag actions are <code>turnFlagOn</code> and <code>turnFlagOff</code>.',
    ),
  integrationKey: type('string').describe(
    'The unique identifier of the integration for your trigger. Use <code>generic-trigger</code> for integrations not explicitly supported.',
  ),
})

export type TriggerPost = typeof TriggerPostSchema.infer

export const UpsertPayloadRepSchema = type({
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  tags: type('string[]').describe('A list of default tags for each flag'),
  temporary: type('boolean').describe('Whether the flag should be temporary by default'),
  booleanDefaults: BooleanFlagDefaultsSchema,
  defaultClientSideAvailability: DefaultClientSideAvailabilitySchema.describe(
    'Which client-side SDK types can use this flag by default.',
  ),
})

export type UpsertPayloadRep = typeof UpsertPayloadRepSchema.infer

export const WarehouseSetupScriptPostBodySchema = type({
  'name?': 'string',
  'snowflakeHostAddress?': 'string',
  'databaseName?': 'string',
  'warehouseName?': 'string',
  'roleName?': 'string',
  'schemaName?': 'string',
  'userName?': 'string',
  'includeNetworkPolicy?': 'boolean',
  'clusterIdentifier?': 'string',
  'clusterRegion?': 'string',
  'clusterAwsAccountId?': 'string',
  'endpoint?': 'string',
  'clickHouseDatabaseName?': 'string',
  'clickHouseUserName?': 'string',
  'clickHouseS3BucketName?': 'string',
  'clickHouseIncludeHostRestriction?': 'boolean',
  'clickHouseServiceRoleArn?': 'string',
  'clickHousePassword?': 'string',
  's3BucketName?': 'string',
})

export type WarehouseSetupScriptPostBody = typeof WarehouseSetupScriptPostBodySchema.infer

export const WebhookPostSchema = type({
  'name?': type('string').describe('A human-readable name for your webhook'),
  url: type('string').describe('The URL of the remote webhook'),
  'secret?': type('string').describe(
    'If sign is true, and the secret attribute is omitted, LaunchDarkly automatically generates a secret for you.',
  ),
  'bearerToken?': type('string').describe(
    'An optional token. If set, LaunchDarkly sends it in an Authorization: Bearer header with each request. It is write-only and is never returned.',
  ),
  'statements?': StatementPostListSchema.describe(
    'Represents a Custom role policy, defining a resource kinds filter the webhook should respond to.',
  ),
  sign: type('boolean').describe(
    'If sign is false, the webhook does not include a signature header, and the secret can be omitted.',
  ),
  on: type('boolean').describe('Whether or not this webhook is enabled.'),
  'tags?': type('string[]').describe('List of tags for this webhook'),
})

export type WebhookPost = typeof WebhookPostSchema.infer

export const TagsLinkSchema = type({ 'href?': 'string', 'type?': 'string' })

export type TagsLink = typeof TagsLinkSchema.infer

export const TagsCollectionSchema = type({
  items: type('string[]').describe('List of tags'),
  _links: type({ '[string]': TagsLinkSchema }),
  'totalCount?': type('number.integer').describe('The total number of tags'),
})

export type TagsCollection = typeof TagsCollectionSchema.infer

export const CoreLinkSchema = type({ href: 'string', type: 'string' })

export type CoreLink = typeof CoreLinkSchema.infer

export const ErrorSchema = type({ message: 'string', code: 'string' })

export type Error = typeof ErrorSchema.infer

export const DataExportProjectIdentityIncompleteErrorSchema = type({
  message: 'string',
  code: "'data_export_project_identity_incomplete'",
})

export type DataExportProjectIdentityIncompleteError =
  typeof DataExportProjectIdentityIncompleteErrorSchema.infer

export const DataExportProjectRankComponentsRepSchema = type({
  streaming: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Successful Streaming transfers attributed to this project in the requested range.'),
})

export type DataExportProjectRankComponentsRep =
  typeof DataExportProjectRankComponentsRepSchema.infer

export const DataExportProjectRankRepSchema = type({
  projectKey: type('string').describe('The canonical project key.'),
  projectName: type('string').describe('The current project name.'),
  rank: type('number.integer').describe('The one-based rank within all matching projects.'),
  usage: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Successful Streaming transfers in the requested range.'),
  components: DataExportProjectRankComponentsRepSchema,
})

export type DataExportProjectRankRep = typeof DataExportProjectRankRepSchema.infer

export const DataExportProjectRankingPageRepSchema = type({
  limit: type('number.integer').describe('The bounded page size requested.'),
  count: type('number.integer').describe('The number of items on this page.'),
  totalCount: type('number.integer').describe('The number of matching projects with usage.'),
  'nextCursor?': type('string').describe('An opaque cursor for the next page.'),
})

export type DataExportProjectRankingPageRep = typeof DataExportProjectRankingPageRepSchema.infer

export const DataExportProjectRankingScopeRepSchema = type({
  source: type("'streaming'").describe('The included usage source.'),
  dimension: type("'project'").describe('The ranked dimension.'),
  from: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Inclusive UTC range start in Unix milliseconds.'),
  to: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Exclusive UTC range end in Unix milliseconds.'),
})

export type DataExportProjectRankingScopeRep = typeof DataExportProjectRankingScopeRepSchema.infer

export const DataExportProjectRankingRepSchema = type({
  items: type(DataExportProjectRankRepSchema)
    .array()
    .describe('Projects in deterministic rank order.'),
  page: DataExportProjectRankingPageRepSchema,
  scope: DataExportProjectRankingScopeRepSchema,
}).describe('A bounded Streaming project ranking.')

export type DataExportProjectRankingRep = typeof DataExportProjectRankingRepSchema.infer

export const QuickStatsSchema = type({
  activeConfigs: type('number.integer').describe('Number of active agent configs'),
  activeExperiments: type('number.integer').describe(
    'Number of active experiments on agent configs',
  ),
  'averageSatisfaction7D?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe('Average satisfaction rating over the last 7 days'),
  'spendMonthToDate?': type('number | null').describe('Spend so far this month'),
})

export type QuickStats = typeof QuickStatsSchema.infer

export const AiConfigsLinkSchema = type({ 'href?': 'string', 'type?': 'string' })

export type AiConfigsLink = typeof AiConfigsLinkSchema.infer

export const PaginatedLinksSchema = type({
  'first?': AiConfigsLinkSchema,
  'last?': AiConfigsLinkSchema,
  'next?': AiConfigsLinkSchema,
  'prev?': AiConfigsLinkSchema,
  self: AiConfigsLinkSchema,
})

export type PaginatedLinks = typeof PaginatedLinksSchema.infer

export const AiConfigsAccessDeniedReasonSchema = type({
  'resources?': type('string[]').describe('Resource specifier strings'),
  'notResources?': type('string[]').describe(
    'Targeted resources are the resources NOT in this list. The <code>resources</code> and <code>notActions</code> fields must be empty to use this field.',
  ),
  'actions?': type(ActionSpecifierSchema).array().describe('Actions to perform on a resource'),
  'notActions?': type(ActionSpecifierSchema)
    .array()
    .describe(
      'Targeted actions are the actions NOT in this list. The <code>actions</code> and <code>notResources</code> fields must be empty to use this field.',
    ),
  effect: type("'allow' | 'deny'").describe(
    'Whether this statement should allow or deny actions on the resources.',
  ),
  'role_name?': 'string',
})

export type AiConfigsAccessDeniedReason = typeof AiConfigsAccessDeniedReasonSchema.infer

export const AiConfigsAccessDeniedSchema = type({
  action: 'string',
  reason: AiConfigsAccessDeniedReasonSchema,
})

export type AiConfigsAccessDenied = typeof AiConfigsAccessDeniedSchema.infer

export const AiConfigsAccessAllowedReasonSchema = type({
  'resources?': type('string[]').describe('Resource specifier strings'),
  'notResources?': type('string[]').describe(
    'Targeted resources are the resources NOT in this list. The <code>resources</code> and <code>notActions</code> fields must be empty to use this field.',
  ),
  'actions?': type(ActionSpecifierSchema).array().describe('Actions to perform on a resource'),
  'notActions?': type(ActionSpecifierSchema)
    .array()
    .describe(
      'Targeted actions are the actions NOT in this list. The <code>actions</code> and <code>notResources</code> fields must be empty to use this field.',
    ),
  effect: type("'allow' | 'deny'").describe(
    'Whether this statement should allow or deny actions on the resources.',
  ),
  'role_name?': 'string',
})

export type AiConfigsAccessAllowedReason = typeof AiConfigsAccessAllowedReasonSchema.infer

export const AiConfigsAccessAllowedRepSchema = type({
  action: 'string',
  reason: AiConfigsAccessAllowedReasonSchema,
})

export type AiConfigsAccessAllowedRep = typeof AiConfigsAccessAllowedRepSchema.infer

export const AiConfigsAccessSchema = type({
  denied: type(AiConfigsAccessDeniedSchema).array(),
  allowed: type(AiConfigsAccessAllowedRepSchema).array(),
})

export type AiConfigsAccess = typeof AiConfigsAccessSchema.infer

export const ParentAndSelfLinksSchema = type({
  self: CoreLinkSchema,
  parent: CoreLinkSchema,
}).describe('The location and content type of related resources')

export type ParentAndSelfLinks = typeof ParentAndSelfLinksSchema.infer

export const MaintainerMemberSchema = type({
  _id: type('string').describe('The member ID'),
  email: type('string').describe('The member email address'),
  'firstName?': type('string').describe('The member first name'),
  'lastName?': type('string').describe('The member last name'),
  role: type('string').describe('The member role'),
})

export type MaintainerMember = typeof MaintainerMemberSchema.infer

export const AiConfigsMaintainerTeamSchema = type({
  key: type('string').describe('The team key'),
  name: type('string').describe('The team name'),
})

export type AiConfigsMaintainerTeam = typeof AiConfigsMaintainerTeamSchema.infer

export const AIConfigMaintainerSchema = type(MaintainerMemberSchema)
  .or(AiConfigsMaintainerTeamSchema)
  .describe('The member or team that maintains this resource')

export type AIConfigMaintainer = typeof AIConfigMaintainerSchema.infer

export const ParentLinkSchema = type({ parent: CoreLinkSchema })

export type ParentLink = typeof ParentLinkSchema.infer

export const ClassifierSchema = type({
  key: 'string',
  type: "'bool' | 'float' | 'enum'",
  instructions: 'string',
  'criteria?': type('unknown').describe(
    'Type-specific criteria. An enum classifier uses a map of option keys to descriptions.\nA float classifier uses an ordered list of level labels. A bool classifier uses optional\ntrue and false descriptions.\n',
  ),
})

export type Classifier = typeof ClassifierSchema.infer

export const MessageSchema = type({
  content: type('string').describe('The message text'),
  role: type('string').describe('The message role, such as system, user, or assistant'),
})

export type Message = typeof MessageSchema.infer

export const VariationToolSchema = type({
  key: type('string').describe('The key of the tool to use.'),
  version: type('number.integer').describe('The version of the tool.'),
  'customParameters?': type('unknown').describe(
    'Custom metadata and configuration for application-level use',
  ),
})

export type VariationTool = typeof VariationToolSchema.infer

export const VariationSkillSchema = type({
  key: type('string').describe('The key of the attached agent skill.'),
  version: type('number.integer').describe('The pinned skill version.'),
})

export type VariationSkill = typeof VariationSkillSchema.infer

export const JudgeAttachmentSchema = type({
  judgeConfigKey: type('string').describe('Judge config key'),
  samplingRate: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(1)
    .describe('Sampling rate for this judge attachment (0.0 to 1.0)'),
})

export type JudgeAttachment = typeof JudgeAttachmentSchema.infer

export const JudgeConfigurationSchema = type({
  'judges?': type(JudgeAttachmentSchema)
    .array()
    .describe(
      'List of judges for this variation. When updating, this replaces all existing judge attachments, and if empty, removes all judge attachments.\n',
    ),
})

export type JudgeConfiguration = typeof JudgeConfigurationSchema.infer

export const AIConfigVariationSchema = type({
  '_links?': ParentLinkSchema,
  'color?': type('string').describe('The color used for this variation in the UI'),
  'classifiers?': type(ClassifierSchema)
    .array()
    .describe(
      'Classifier rules for a judge variation. When this array is non-empty, messages must be empty.\n',
    ),
  'comment?': type('string').describe('A comment describing this version of the variation'),
  'description?': type('string').describe(
    'Returns the description for the agent. This is only returned for agent variations.',
  ),
  'instructions?': type('string').describe(
    'Returns the instructions for the agent. This is only returned for agent variations.',
  ),
  key: type('string').describe('The variation key'),
  _id: type('string').describe('The variation ID'),
  'messages?': type(MessageSchema).array().describe('The prompt messages for this variation'),
  model: type({}).describe(
    'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
  ),
  'modelConfigKey?': type('string').describe(
    'The key of the model config that this variation uses, not the provider model ID. Absent\nwhen the variation does not use a model config.\n',
  ),
  'modelConfigVersion?': type('number.integer').describe(
    'The version of the model config that this variation is pinned to, when it references a\ncustom model config. Absent when the variation does not reference a model config, when\nthe variation is not pinned to a specific version, or when custom model config versioning\nis not enabled for the project.\n',
  ),
  name: type('string').describe('The variation name'),
  'outputFormat?': type('unknown').describe(
    'JSON Schema defining the structured output format for the variation.',
  ),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  version: type('number.integer').describe('The version number of this resource'),
  'state?': type("'archived' | 'published'").describe(
    'The state of the variation.\n- `archived`: The variation is archived. To restore it, update the variation with `state` set to `published`.\n- `published`: The variation is active.\n',
  ),
  '_archivedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '_publishedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'tools?': type(VariationToolSchema).array().describe('The tools this variation can use'),
  'skills?': type(VariationSkillSchema).array().describe('The agent skills this variation can use'),
  'judgeConfiguration?': JudgeConfigurationSchema,
  'judgingConfigKeys?': type('string[]').describe(
    'Keys of the judge agent configs attached to this variation',
  ),
})

export type AIConfigVariation = typeof AIConfigVariationSchema.infer

export const AIConfigDependencySchema = type({
  type: type("'agent-graph'").describe('The type of the dependent resource'),
  key: type('string').describe('The key of the dependent resource'),
}).describe('A resource that depends on this config')

export type AIConfigDependency = typeof AIConfigDependencySchema.infer

export const AIConfigSchema = type({
  '_access?': AiConfigsAccessSchema,
  '_links?': ParentAndSelfLinksSchema,
  '_site?': CoreLinkSchema,
  description: type('string').describe('A description of the agent config'),
  key: type('string').describe('The agent config key'),
  '_maintainer?': AIConfigMaintainerSchema,
  'mode?': type("'agent' | 'completion' | 'judge'").describe('The agent config mode'),
  name: type('string').describe('The agent config name'),
  tags: type('string[]').describe('Tags for this resource'),
  version: type('number.integer').describe('The version number of this resource'),
  variations: type(AIConfigVariationSchema).array().describe('The variations of this agent config'),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'evaluationMetricKey?': type('string').describe('Evaluation metric key for this config'),
  'evaluationMetricKeys?': type('string[]').describe(
    'List of evaluation metric keys for this config',
  ),
  'isInverted?': type('boolean').describe(
    'The success direction of a judge. Offline evaluations use it to decide whether a score passes.\n\n- `true`: A lower score is better. Use this for a judge that scores bad output, such as a toxicity or hallucination judge.\n- `false`: A higher score is better. Use this for a judge that scores good output, such as an accuracy or relevance judge.\n\nThe response includes this field only when `mode` is `judge`. For a built-in judge key, the value is always the built-in direction. Built-in judge keys are `ld-ai-judge-accuracy`, `ld-ai-judge-relevance`, and `ld-ai-judge-toxicity`, with or without a `-<timestamp>` suffix such as `ld-ai-judge-accuracy-1760000000000`. A custom judge with no stored direction omits this field.\n',
  ),
  'defaultThreshold?': type('number').describe(
    "The judge's threshold: the pass line for its main score, from 0 to 1. It applies wherever the judge is used. The average score passes when it is at or above this value, or at or below it when `isInverted` is `true`.\n\nThe response includes this field only when `mode` is `judge` and a threshold is set.\n",
  ),
  'dependencies?': type(AIConfigDependencySchema)
    .array()
    .describe('Resources that depend on this config, grouped by type'),
})

export type AIConfig = typeof AIConfigSchema.infer

export const AIConfigsSchema = type({
  '_links?': PaginatedLinksSchema,
  items: type(AIConfigSchema).array().describe('The items on this page'),
  totalCount: type('number.integer').describe('The total number of items'),
})

export type AIConfigs = typeof AIConfigsSchema.infer

export const VariationToolPostSchema = type({
  key: type('string').describe('The key of the tool to use.'),
  version: type('number.integer').describe('The version of the tool.'),
})

export type VariationToolPost = typeof VariationToolPostSchema.infer

export const VariationSkillPostSchema = type({
  key: type('string').describe('The key of the agent skill to attach.'),
  version: type('number.integer').describe('The version of the skill to use.'),
})

export type VariationSkillPost = typeof VariationSkillPostSchema.infer

export const AIConfigVariationPostSchema = type({
  'classifiers?': type(ClassifierSchema)
    .array()
    .describe(
      'Classifier rules for a judge variation. When this array is non-empty, messages must be empty.\n',
    ),
  'comment?': type('string').describe('Human-readable description of this variation'),
  'description?': type('string').describe(
    'Returns the description for the agent. This is only returned for agent variations.',
  ),
  'instructions?': type('string').describe(
    'Returns the instructions for the agent. This is only returned for agent variations.',
  ),
  key: type('string').describe('A unique key for the variation'),
  'messages?': type(MessageSchema).array().describe('The prompt messages for this variation'),
  'model?': type({}).describe(
    'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
  ),
  name: type('string').describe('A human-readable name for the variation'),
  'modelConfigKey?': type('string').describe(
    "The key that GET /api/v2/projects/{projectKey}/ai-configs/model-configs returns for the\nmodel config. Do not use a custom model config's ID, which is the provider model ID.\n",
  ),
  'modelConfigVersion?': type('number.integer >= 1').describe(
    "The exact model config version to set this variation to. Requires modelConfigKey to be\nset, and the version must exist for that model config. When omitted, the variation\nrecords the model config's current (latest) version.\n",
  ),
  'outputFormat?': type('unknown').describe(
    'JSON Schema defining the structured output format for the variation.',
  ),
  'tools?': type(VariationToolPostSchema)
    .array()
    .describe(
      'List of tools to use for this variation. The latest version of the tool will be used.',
    ),
  'toolKeys?': type('string[]').describe(
    'List of tool keys to use for this variation. The latest version of the tool will be used.',
  ),
  'skills?': type(VariationSkillPostSchema)
    .array()
    .describe('List of agent skills to attach to this variation.'),
  'judgeConfiguration?': JudgeConfigurationSchema,
})

export type AIConfigVariationPost = typeof AIConfigVariationPostSchema.infer

export const AIConfigPostSchema = type({
  'description?': type('string').describe('A description of the agent config'),
  key: type('string').describe('A unique key for the agent config'),
  'maintainerId?': type('string').describe('The ID of the member who maintains this resource'),
  'maintainerTeamKey?': type('string').describe('The key of the team that maintains this resource'),
  'mode?': type("'agent' | 'completion' | 'judge'").describe('The agent config mode'),
  name: type('string').describe('A human-readable name for the agent config'),
  'tags?': type('string[]').describe('Tags for this resource'),
  'viewKeys?': type('string[]').describe('Keys of the views to add the agent config to'),
  'defaultVariation?': AIConfigVariationPostSchema,
  'evaluationMetricKey?': type('string').describe('Evaluation metric key for this config'),
  'isInverted?': type('boolean').describe(
    "The success direction of a judge. Offline evaluations use it to decide whether a score passes.\n\n- `true`: A lower score is better. Use this for a judge that scores bad output, such as a toxicity or hallucination judge.\n- `false`: A higher score is better. Use this for a judge that scores good output, such as an accuracy or relevance judge.\n\n**Required for a custom judge.** A custom judge has `mode` set to `judge` and a `key` that is not a built-in judge key. Built-in judge keys are `ld-ai-judge-accuracy`, `ld-ai-judge-relevance`, and `ld-ai-judge-toxicity`, with or without a `-<timestamp>` suffix such as `ld-ai-judge-accuracy-1760000000000`. For a built-in judge key, this field is optional, and the API always uses the built-in direction.\n\nDo not send this field when `mode` is `agent` or `completion`.\n\nThis field is not in the schema's `required` list, because only custom judges need it.\n\nThe API returns a `400` error in these cases:\n- `isInverted is required for a custom judge: ...`: You create a custom judge without this field. Send `true` or `false`.\n- `isInverted is only supported for judge mode`: You send this field and `mode` is `agent` or `completion`. Remove the field, or set `mode` to `judge`.\n- `isInverted is not supported`: Custom judges are not available for your account. Remove the field from the request.\n",
  ),
  'defaultThreshold?': type('number').describe(
    "The judge's threshold: the pass line for its main score, from 0 to 1. It applies wherever the judge is used. Omit it to create the judge with no threshold.\n\nSend this field only when `mode` is `judge`.\n\nThe API returns a `400` error in these cases:\n- `Threshold is only supported for judges`: You send this field and `mode` is `agent` or `completion`.\n- `Threshold must be from 0 to 1`: The value is below 0 or above 1.\n- `Thresholds don't support classifier rules yet`: The default variation uses classifier rules.\n- `Threshold is not supported`: Thresholds are not available for your account. Remove the field from the request.\n",
  ),
})

export type AIConfigPost = typeof AIConfigPostSchema.infer

export const AIConfigPatchSchema = type({
  'defaultVariationKey?': type('string').describe(
    'Key of the variation this config serves by default',
  ),
  'description?': type('string').describe('A description of the agent config'),
  'maintainerId?': type('string').describe('The ID of the member who maintains this resource'),
  'maintainerTeamKey?': type('string').describe('The key of the team that maintains this resource'),
  'name?': type('string').describe('A human-readable name for the agent config'),
  'tags?': type('string[]').describe('Tags for this resource'),
  'evaluationMetricKey?': type('string').describe('Evaluation metric key for this config'),
  'isInverted?': type('boolean').describe(
    "The success direction of a judge. Offline evaluations use it to decide whether a score passes.\n\n- `true`: A lower score is better. Use this for a judge that scores bad output, such as a toxicity or hallucination judge.\n- `false`: A higher score is better. Use this for a judge that scores good output, such as an accuracy or relevance judge.\n\nSend this field only when the agent config's `mode` is `judge`. If you omit it, the current direction does not change. For a built-in judge key, the API always returns the built-in direction. Built-in judge keys are `ld-ai-judge-accuracy`, `ld-ai-judge-relevance`, and `ld-ai-judge-toxicity`, with or without a `-<timestamp>` suffix such as `ld-ai-judge-accuracy-1760000000000`.\n\nThe API returns a `400` error in these cases:\n- `isInverted is only supported for judge mode`: You send this field and the agent config's `mode` is `agent` or `completion`. Remove the field.\n- `isInverted is not supported`: Custom judges are not available for your account. Remove the field from the request.\n",
  ),
  'defaultThreshold?': type('number').describe(
    "The judge's threshold: the pass line for its main score, from 0 to 1. It applies wherever the judge is used. If you omit it, the current threshold does not change. To remove the threshold, send `clearDefaultThreshold` instead.\n\nThe API returns a `400` error in these cases:\n- `Threshold is only supported for judges`: You send this field and the agent config's `mode` is `agent` or `completion`.\n- `Threshold must be from 0 to 1`: The value is below 0 or above 1.\n- `Thresholds don't support classifier rules yet`: Every active variation of the judge uses classifier rules. Archived variations don't count.\n- `Threshold can't be set and cleared in the same request`: You send this field and `clearDefaultThreshold: true`.\n- `Threshold is not supported`: Thresholds are not available for your account. Remove the field from the request.\n",
  ),
  'clearDefaultThreshold?': type('boolean').describe(
    "Set to `true` to remove the judge's threshold. Don't send it with `defaultThreshold`.\n\nThe API returns a `400` error with `Threshold is not supported` when thresholds are not available for your account.\n",
  ),
})

export type AIConfigPatch = typeof AIConfigPatchSchema.infer

export const AIConfigVariationsResponseSchema = type({
  items: type(AIConfigVariationSchema).array().describe('The items on this page'),
  totalCount: type('number.integer').describe('The total number of items'),
})

export type AIConfigVariationsResponse = typeof AIConfigVariationsResponseSchema.infer

export const AIConfigVariationPatchSchema = type({
  'classifiers?': type(ClassifierSchema)
    .array()
    .describe(
      'Replaces classifier rules on a judge variation. An empty array clears them. When this array is\nnon-empty, messages must be empty.\n',
    ),
  'comment?': type('string').describe('Human-readable description of what this patch changes'),
  'description?': type('string').describe(
    'Description for agent when the config is in agent mode.',
  ),
  'instructions?': type('string').describe(
    'Instructions for agent when the config is in agent mode.',
  ),
  'messages?': type(MessageSchema).array().describe('The prompt messages for this variation'),
  'model?': type({}).describe(
    'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
  ),
  'modelConfigKey?': type('string').describe(
    "The key that GET /api/v2/projects/{projectKey}/ai-configs/model-configs returns for the\nmodel config. Do not use a custom model config's ID, which is the provider model ID.\n",
  ),
  'modelConfigVersion?': type('number.integer >= 1').describe(
    "The exact model config version to set this variation to. Requires modelConfigKey to be\nset (either in this patch or already on the variation), and the version must exist for\nthat model config. When omitted, the variation keeps the version it is currently set to,\nunless the patch changes modelConfigKey, in which case the variation records the new\nmodel config's current (latest) version.\n",
  ),
  'name?': type('string').describe('A human-readable name for the variation'),
  'outputFormat?': type('unknown').describe(
    'JSON Schema defining the structured output format for the variation.',
  ),
  'published?': type('boolean').describe('Whether to publish this version of the variation'),
  'state?': type("'archived' | 'published'").describe(
    'The state to move the variation to. Omit this field to keep the current state.\n- `archived`: Archive a published variation. You cannot archive a variation that is already archived. You also cannot archive the only variation of an agent config. An agent config itself cannot be archived.\n- `published`: Restore an archived variation. You cannot publish a variation that is already published.\n',
  ),
  'tools?': type(VariationToolPostSchema)
    .array()
    .describe(
      'List of tools to use for this variation. The latest version of the tool will be used.',
    ),
  'toolKeys?': type('string[]').describe(
    'List of tool keys to use for this variation. The latest version of the tool will be used.',
  ),
  'skills?': type(VariationSkillPostSchema)
    .array()
    .describe(
      'List of agent skills to attach to this variation. Replaces the current attachments.',
    ),
  'judgeConfiguration?': JudgeConfigurationSchema,
})

export type AIConfigVariationPatch = typeof AIConfigVariationPatchSchema.infer

export const ModelConfigSchema = type({
  '_access?': AiConfigsAccessSchema,
  '_maintainer?': AIConfigMaintainerSchema,
  name: type('string').describe('Human-readable name of the model'),
  key: type('string').describe(
    'Unique key for the model config in the project, in the format `Provider.model-id`. Use this value as `modelConfigKey` on a config variation.',
  ),
  id: type('string').describe(
    "Model ID that the provider's API uses. This is different from `key`. Use this value as `modelName` on a config variation.",
  ),
  'icon?': type('string').describe('Icon for the model'),
  'provider?': type('string').describe(
    'Provider for the model. Matches the provider prefix of `key`.',
  ),
  global: type('boolean').describe(
    'Whether the model is in the LaunchDarkly global catalog. Global models are read-only. Model configs that you create are always custom, with `global` set to `false`.',
  ),
  'params?': type({}).describe(
    'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
  ),
  'customParams?': type({}).describe(
    'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
  ),
  tags: type('string[]').describe(
    'Tags for the model config. Tags can be used in custom role policies.',
  ),
  version: type('number.integer').describe(
    'Version of the model config. Starts at 1, and each update that changes the model config adds a new version.',
  ),
  'costPerInputToken?': type('number').describe('Cost per input token in USD'),
  'costPerOutputToken?': type('number').describe('Cost per output token in USD'),
  'costPerCachedInputToken?': type('number').describe('Cost per cached input token in USD'),
  isRestricted: type('boolean').describe(
    "Whether the model is on the project's restricted list. Config variations cannot select a restricted model. To change this, use the add or remove restricted models endpoints.",
  ),
  'usedInCount?': type('number.integer').describe(
    'Number of distinct AgentControl configs that reference this model',
  ),
})

export type ModelConfig = typeof ModelConfigSchema.infer

export const ModelConfigsSchema = type({
  '_links?': PaginatedLinksSchema,
  items: type(ModelConfigSchema).array().describe('The items on this page'),
  totalCount: type('number.integer').describe('The total number of items'),
})

export type ModelConfigs = typeof ModelConfigsSchema.infer

export const ModelConfigPostSchema = type({
  name: type('string').describe('Human readable name of the model'),
  key: type('string').describe(
    'Unique key for the model config in the project, in the format `Provider.model-id`. Config variations reject other formats. Keys of global catalog models are reserved.',
  ),
  id: type('string').describe(
    "Model ID that the provider's API uses. Cannot be changed after creation.",
  ),
  'maintainerId?': type('string').describe(
    'The member ID of the maintainer. Not applied on create. To set the maintainer, update the model config after you create it.',
  ),
  'maintainerTeamKey?': type('string').describe(
    'The key of the team that maintains the model config. Not applied on create. To set the maintainer, update the model config after you create it.',
  ),
  'icon?': type('string').describe('Icon for the model'),
  'provider?': type('string').describe(
    'Provider for the model. Use the provider prefix of `key`. Cannot be changed after creation.',
  ),
  'params?': type({}).describe(
    'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
  ),
  'customParams?': type({}).describe(
    'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
  ),
  'tags?': type('string[]').describe('Tags for the model config'),
  'costPerInputToken?': type('number').describe('Cost per input token in USD'),
  'costPerOutputToken?': type('number').describe('Cost per output token in USD'),
  'costPerCachedInputToken?': type('number').describe('Cost per cached input token in USD'),
})

export type ModelConfigPost = typeof ModelConfigPostSchema.infer

export const ModelConfigPatchSchema = type({
  'id?': type('string').describe(
    'Immutable provider model identifier. To use a different model identifier, create a new model config.',
  ),
  'provider?': type('string').describe(
    'Immutable model provider. To use a different provider, create a new model config.',
  ),
  'name?': type('string').describe('Human-readable name of the model'),
  'costPerInputToken?': type('number').describe('Cost per input token in USD'),
  'costPerOutputToken?': type('number').describe('Cost per output token in USD'),
  'costPerCachedInputToken?': type('number').describe('Cost per cached input token in USD'),
  'params?': type({}).describe(
    'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
  ),
  'customParams?': type({}).describe(
    'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
  ),
  'tags?': type('string[]').describe('Tags for the model config. Replaces the current tags.'),
  'maintainerId?': type('string').describe(
    'The member ID of the new maintainer. Set `maintainerId` or `maintainerTeamKey`, not both. An empty string removes the maintainer.',
  ),
  'maintainerTeamKey?': type('string').describe(
    'The key of the team to set as the new maintainer. Set `maintainerId` or `maintainerTeamKey`, not both.',
  ),
}).describe(
  'Fields to update. Omitted fields keep their current values. `params`, `customParams`, and `tags` replace the current values. Global model configs cannot be updated.',
)

export type ModelConfigPatch = typeof ModelConfigPatchSchema.infer

export const RestrictedModelsRequestSchema = type({
  keys: type('string[]').describe(
    'Model config keys, not provider model IDs. Get keys from the list AI model configs endpoint.',
  ),
})

export type RestrictedModelsRequest = typeof RestrictedModelsRequestSchema.infer

export const RestrictedModelErrorSchema = type({
  key: type('string').describe('The model config key that was not added'),
  message: type('string').describe(
    'Why the key was not added. A key that a config variation uses cannot be restricted. Move those variations to a different model first.',
  ),
  code: type('number.integer').describe(
    'HTTP status code for this key. `400` means a config variation uses the key. `404` means the key does not exist in the project.',
  ),
})

export type RestrictedModelError = typeof RestrictedModelErrorSchema.infer

export const RestrictedModelsResponseSchema = type({
  successes: type('string[]').describe('Model config keys that were added to the restricted list'),
  errors: type(RestrictedModelErrorSchema)
    .array()
    .describe('Model config keys that were not added, with the reason for each key'),
})

export type RestrictedModelsResponse = typeof RestrictedModelsResponseSchema.infer

export const AIConfigTargetingDefaultsSchema = type({
  onVariation: type('number.integer').describe(
    'Index of the variation served when targeting is on',
  ),
  offVariation: type('number.integer').describe(
    'Index of the variation served when targeting is off',
  ),
})

export type AIConfigTargetingDefaults = typeof AIConfigTargetingDefaultsSchema.infer

export const AIConfigTargetingEnvironmentTargetSchema = type({
  contextKind: type('string').describe('The context kind'),
  values: type('string[]').describe('The context keys to target'),
  variation: type('number.integer').describe('Index of the variation to serve'),
})

export type AIConfigTargetingEnvironmentTarget =
  typeof AIConfigTargetingEnvironmentTargetSchema.infer

export const AIConfigTargetingEnvironmentFallthroughRolloutExperimentationAllocationSchema = type({
  canReshuffle: type('boolean').describe('Whether contexts can be reassigned to new buckets'),
  defaultVariation: type('number.integer').describe('Index of the default variation'),
  type: type('string').describe('The allocation type'),
})

export type AIConfigTargetingEnvironmentFallthroughRolloutExperimentationAllocation =
  typeof AIConfigTargetingEnvironmentFallthroughRolloutExperimentationAllocationSchema.infer

export const AIConfigTargetingEnvironmentFallthroughRolloutVariationSchema = type({
  '_untracked?': type('boolean').describe(
    'Whether this variation is excluded from experiment tracking',
  ),
  variation: type('number.integer').describe('Index of the variation'),
  weight: type('number.integer').describe(
    'The weight of this variation, in thousandths of a percent',
  ),
})

export type AIConfigTargetingEnvironmentFallthroughRolloutVariation =
  typeof AIConfigTargetingEnvironmentFallthroughRolloutVariationSchema.infer

export const AIConfigTargetingEnvironmentFallthroughRolloutSchema = type({
  'bucketBy?': type('string').describe('The context attribute used to bucket contexts'),
  contextKind: type('string').describe('The context kind used to bucket contexts'),
  'experimentAllocation?':
    AIConfigTargetingEnvironmentFallthroughRolloutExperimentationAllocationSchema,
  'seed?': type('number.integer').describe('The seed used for bucketing'),
  variations: type(AIConfigTargetingEnvironmentFallthroughRolloutVariationSchema)
    .array()
    .describe('The variations and their weights'),
})

export type AIConfigTargetingEnvironmentFallthroughRollout =
  typeof AIConfigTargetingEnvironmentFallthroughRolloutSchema.infer

export const AIConfigTargetingEnvironmentFallthroughSchema = type({
  'variation?': type('number.integer').describe(
    'Index of the variation served by the default rule',
  ),
  'rollout?': AIConfigTargetingEnvironmentFallthroughRolloutSchema,
})

export type AIConfigTargetingEnvironmentFallthrough =
  typeof AIConfigTargetingEnvironmentFallthroughSchema.infer

export const AIConfigTargetingEnvironmentRuleClauseSchema = type({
  attribute: type('string').describe('The context attribute to match'),
  'contextKind?': type('string').describe(
    'The context kind of the attribute to match. Omitted for clauses on the kind attribute, which match the context kind itself.',
  ),
  id: type('string').describe('The clause ID'),
  negate: type('boolean').describe('Whether to negate the match'),
  op: type('string').describe('The operator to use'),
  values: type('unknown[]').describe('The values to match against'),
})

export type AIConfigTargetingEnvironmentRuleClause =
  typeof AIConfigTargetingEnvironmentRuleClauseSchema.infer

export const AIConfigTargetingEnvironmentRuleSchema = type({
  _id: type('string').describe(
    'The rule ID. Pass it as ruleId in targeting instructions that change this rule.',
  ),
  'disabled?': type('boolean').describe(
    "Whether the rule is disabled. A disabled rule doesn't match any contexts.",
  ),
  'description?': type('string').describe('The rule description'),
  clauses: type(AIConfigTargetingEnvironmentRuleClauseSchema)
    .array()
    .describe('The clauses a context must match'),
  'variation?': type('number.integer').describe('Index of the variation served by this rule'),
  'rollout?': AIConfigTargetingEnvironmentFallthroughRolloutSchema,
  trackEvents: type('boolean').describe(
    'Whether to send detailed events for evaluations that match this rule',
  ),
})

export type AIConfigTargetingEnvironmentRule = typeof AIConfigTargetingEnvironmentRuleSchema.infer

export const AIConfigTargetingEnvironmentSchema = type({
  contextTargets: type(AIConfigTargetingEnvironmentTargetSchema)
    .array()
    .describe('Individual context targets for non-user context kinds'),
  enabled: type('boolean').describe('Whether targeting is on in this environment'),
  fallthrough: AIConfigTargetingEnvironmentFallthroughSchema,
  lastModified: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'offVariation?': type('number.integer').describe(
    'Index of the variation served when targeting is off',
  ),
  rules: type(AIConfigTargetingEnvironmentRuleSchema).array().describe('The targeting rules'),
  targets: type(AIConfigTargetingEnvironmentTargetSchema)
    .array()
    .describe('Individual user targets'),
  trackEvents: type('boolean').describe('Whether to send detailed events for all evaluations'),
  trackEventsFallthrough: type('boolean').describe(
    'Whether to send detailed events for evaluations that fall through to the default rule',
  ),
  _environmentName: type('string').describe('The environment name'),
  _version: type('number.integer').describe('The version of the targeting in this environment'),
})

export type AIConfigTargetingEnvironment = typeof AIConfigTargetingEnvironmentSchema.infer

export const AiConfigsModificationSchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type AiConfigsModification = typeof AiConfigsModificationSchema.infer

export const AiConfigsMemberSummarySchema = type({
  _links: type({ '[string]': AiConfigsLinkSchema }).describe(
    'The location and content type of related resources',
  ),
  _id: type('string').describe("The member's ID"),
  'firstName?': type('string').describe("The member's first name"),
  'lastName?': type('string').describe("The member's last name"),
  role: type('string').describe(
    "The member's base role. If the member has no additional roles, this role will be in effect.",
  ),
  email: type('string').describe("The member's email address"),
})

export type AiConfigsMemberSummary = typeof AiConfigsMemberSummarySchema.infer

export const AiConfigsFilterSchema = type({
  type: type("'group' | 'contextAttribute' | 'eventProperty'").describe(
    'Filter type. One of [contextAttribute, eventProperty, group]',
  ),
  'attribute?': type('string').describe(
    'If not a group node, the context attribute name or event property name to filter on',
  ),
  op: 'string',
  values: type('unknown[]').describe(
    'The context attribute / event property values or group member nodes',
  ),
  'contextKind?': type('string').describe('For context attribute filters, the context kind.'),
  negate: type('boolean').describe(
    "If set, then take the inverse of the operator. 'in' becomes 'not in'.",
  ),
})

export type AiConfigsFilter = typeof AiConfigsFilterSchema.infer

export const AiConfigsMetricEventDefaultRepSchema = type({
  'disabled?': type('boolean').describe(
    'Whether to disable defaulting missing unit events when calculating results. Defaults to false',
  ),
  'value?': type('number').describe(
    'The default value applied to missing unit events. Set to 0 when <code>disabled</code> is false. No other values are currently supported.',
  ),
})

export type AiConfigsMetricEventDefaultRep = typeof AiConfigsMetricEventDefaultRepSchema.infer

export const AiConfigsMetricDataSourceRefRepSchema = type({
  key: 'string',
  'environmentKey?': 'string',
  '_name?': 'string',
  '_integrationKey?': 'string',
})

export type AiConfigsMetricDataSourceRefRep = typeof AiConfigsMetricDataSourceRefRepSchema.infer

export const AiConfigsMetricDenominatorRepSchema = type({
  'eventName?': type('string').describe('The warehouse event column for the denominator'),
  'isNumeric?': type('boolean').describe('Whether the denominator aggregates a numeric value'),
  'unitAggregationType?': type('string').describe(
    'How individual unit values are aggregated for the denominator',
  ),
  'unitAggregationField?': type('string').describe(
    'The column to count distinct values of; required when unitAggregationType is count_distinct',
  ),
  'valueColumn?': type('string').describe(
    'For a numeric denominator, the column holding the numeric value',
  ),
  'dataSource?': AiConfigsMetricDataSourceRefRepSchema,
  'filters?': AiConfigsFilterSchema,
  'windowStartOffset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Start of the measurement window in milliseconds'),
  'windowEndOffset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('End of the measurement window in milliseconds'),
  'winsorLowerPercentile?': type('number').describe(
    'Lower winsorization percentile in the open interval (0, 100)',
  ),
  'winsorUpperPercentile?': type('number').describe(
    'Upper winsorization percentile in the open interval (0, 100)',
  ),
  'winsorIncludeImputed?': type('boolean').describe(
    'When true, the percentile bound calculation includes imputed zeros',
  ),
})

export type AiConfigsMetricDenominatorRep = typeof AiConfigsMetricDenominatorRepSchema.infer

export const AiConfigsMetricListingRepSchema = type({
  'experimentCount?': type('number.integer').describe(
    'The number of experiments using this metric',
  ),
  'metricGroupCount?': type('number.integer').describe(
    'The number of metric groups using this metric',
  ),
  'guardedRolloutCount?': type('number.integer').describe(
    'The number of guarded rollouts using this metric',
  ),
  'releasePolicyCount?': type('number.integer').describe(
    'The number of release policies using this metric',
  ),
  'environmentReleasePlanCount?': type('number.integer').describe(
    'The number of environment release plans using this metric',
  ),
  'activeExperimentCount?': type('number.integer').describe(
    'The number of active experiments using this metric',
  ),
  'activeGuardedRolloutCount?': type('number.integer').describe(
    'The number of active guarded rollouts using this metric',
  ),
  _id: type('string').describe('The ID of this metric'),
  _versionId: type('string').describe('The version ID of the metric'),
  '_version?': type('number.integer').describe('Version of the metric'),
  key: type('string').describe('A unique key to reference the metric'),
  name: type('string').describe('A human-friendly name for the metric'),
  kind: type("'pageview' | 'click' | 'custom' | 'trace'").describe(
    'The kind of event the metric tracks',
  ),
  '_attachedFlagCount?': type('number.integer').describe(
    'The number of feature flags currently attached to this metric',
  ),
  _links: type({ '[string]': AiConfigsLinkSchema }).describe(
    'The location and content type of related resources',
  ),
  '_site?': AiConfigsLinkSchema,
  '_access?': AiConfigsAccessSchema,
  tags: type('string[]').describe('Tags for the metric'),
  _creationDate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'lastModified?': AiConfigsModificationSchema,
  'maintainerId?': type('string').describe('The ID of the member who maintains this metric'),
  '_maintainer?': AiConfigsMemberSummarySchema,
  'description?': type('string').describe('Description of the metric'),
  'category?': type('string').describe('The category of the metric'),
  'isNumeric?': type('boolean').describe(
    'For custom and trace metrics, whether to track numeric changes in value against a baseline (<code>true</code>) or to track a conversion when an end user takes an action (<code>false</code>).',
  ),
  'successCriteria?': type("'HigherThanBaseline' | 'LowerThanBaseline'").describe(
    'For custom and trace metrics, the success criteria',
  ),
  'unit?': type('string').describe('For numeric custom and trace metrics, the unit of measure'),
  'eventKey?': type('string').describe('For custom metrics, the event key to use in your code'),
  'randomizationUnits?': type('string[]').describe(
    'Deprecated, use <code>analysisUnits</code> instead.',
  ),
  'analysisUnits?': type('string[]').describe(
    'An array of analysis units allowed for this metric.',
  ),
  'filters?': AiConfigsFilterSchema,
  'unitAggregationType?': type("'average' | 'sum' | 'count_distinct'").describe(
    'The method by which multiple unit event values are aggregated',
  ),
  'analysisType?': type("'mean' | 'percentile'").describe('The method for analyzing metric events'),
  'percentileValue?': type('number.integer').describe(
    'The percentile for the analysis method. An integer denoting the target percentile between 0 and 100. Required when <code>analysisType</code> is <code>percentile</code>.',
  ),
  'eventDefault?': AiConfigsMetricEventDefaultRepSchema,
  dataSource: AiConfigsMetricDataSourceRefRepSchema,
  'lastSeen?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'archived?': type('boolean').describe('Whether the metric version is archived'),
  'archivedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'selector?': type('string').describe('For click metrics, the CSS selectors'),
  'urls?': type(UrlMatcherSchema).array(),
  'windowStartOffset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "Not yet implemented - The start of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
    ),
  'windowEndOffset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "Not yet implemented - The end of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
    ),
  'winsorLowerPercentile?': type('number').describe(
    'Lower winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, defines a two-sided clamp range. Otherwise lower-only winsorization.',
  ),
  'winsorUpperPercentile?': type('number').describe(
    'Upper winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, must be greater than winsorLowerPercentile.',
  ),
  'winsorIncludeImputed?': type('boolean').describe(
    "When true, the percentile bound calculation includes imputed zeros. Only meaningful when at least one bound is set and the metric includes units that didn't send events.",
  ),
  'traceQuery?': type('string').describe(
    'For trace metrics, the trace query to use for the metric.',
  ),
  'traceValueLocation?': type('string').describe(
    'For trace metrics, the location in the trace to use for numeric values.',
  ),
  'unitAggregationField?': type('string').describe(
    'For count_distinct metrics, the column to count distinct values of',
  ),
  'denominator?': AiConfigsMetricDenominatorRepSchema,
})

export type AiConfigsMetricListingRep = typeof AiConfigsMetricListingRepSchema.infer

export const AiConfigsExperimentEnabledPeriodRepSchema = type({
  'startDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'stopDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AiConfigsExperimentEnabledPeriodRep =
  typeof AiConfigsExperimentEnabledPeriodRepSchema.infer

export const AiConfigsExperimentEnvironmentSettingRepSchema = type({
  'startDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'stopDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'enabledPeriods?': type(AiConfigsExperimentEnabledPeriodRepSchema).array(),
})

export type AiConfigsExperimentEnvironmentSettingRep =
  typeof AiConfigsExperimentEnvironmentSettingRepSchema.infer

export const AiConfigsLegacyExperimentRepSchema = type({
  'metricKey?': 'string',
  '_metric?': AiConfigsMetricListingRepSchema,
  'environments?': 'string[]',
  '_environmentSettings?': type({ '[string]': AiConfigsExperimentEnvironmentSettingRepSchema }),
})

export type AiConfigsLegacyExperimentRep = typeof AiConfigsLegacyExperimentRepSchema.infer

export const AiConfigsExperimentInfoRepSchema = type({
  baselineIdx: 'number.integer',
  items: type(AiConfigsLegacyExperimentRepSchema).array(),
})

export type AiConfigsExperimentInfoRep = typeof AiConfigsExperimentInfoRepSchema.infer

export const AIConfigTargetingVariationBooleanSchema = type('boolean')

export type AIConfigTargetingVariationBoolean = typeof AIConfigTargetingVariationBooleanSchema.infer

export const AIConfigTargetingVariationJSONSchema = type({})

export type AIConfigTargetingVariationJSON = typeof AIConfigTargetingVariationJSONSchema.infer

export const AIConfigTargetingVariationNumberSchema = type('number')

export type AIConfigTargetingVariationNumber = typeof AIConfigTargetingVariationNumberSchema.infer

export const AIConfigTargetingVariationStringSchema = type('string')

export type AIConfigTargetingVariationString = typeof AIConfigTargetingVariationStringSchema.infer

export const AIConfigTargetingVariationValueSchema = type(
  type(type(AIConfigTargetingVariationBooleanSchema).or(AIConfigTargetingVariationJSONSchema)).or(
    AIConfigTargetingVariationNumberSchema,
  ),
)
  .or(AIConfigTargetingVariationStringSchema)
  .describe('The variation value')

export type AIConfigTargetingVariationValue = typeof AIConfigTargetingVariationValueSchema.infer

export const AIConfigTargetingVariationSchema = type({
  _id: type('string').describe('The variation ID'),
  description: type('string').describe('A description of the variation'),
  name: type('string').describe('The variation name'),
  value: AIConfigTargetingVariationValueSchema,
})

export type AIConfigTargetingVariation = typeof AIConfigTargetingVariationSchema.infer

export const AIConfigTargetingSchema = type({
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp in milliseconds'),
  'defaults?': AIConfigTargetingDefaultsSchema,
  environments: type({ '[string]': AIConfigTargetingEnvironmentSchema }).describe(
    'Targeting for each environment, keyed by environment key',
  ),
  experiments: AiConfigsExperimentInfoRepSchema,
  key: type('string').describe('The agent config key'),
  name: type('string').describe('The agent config name'),
  tags: type('string[]').describe('Tags for this resource'),
  variations: type(AIConfigTargetingVariationSchema)
    .array()
    .describe('The variations of this agent config'),
  _version: type('number.integer').describe('The version number of this resource'),
})

export type AIConfigTargeting = typeof AIConfigTargetingSchema.infer

export const AIConfigTargetingPatchSchema = type({
  'comment?': type('string').describe('A comment describing the change'),
  environmentKey: type('string').describe('The environment key'),
  instructions: type('unknown[]').describe('The semantic patch instructions to apply'),
})

export type AIConfigTargetingPatch = typeof AIConfigTargetingPatchSchema.infer

export const JudgeScoreSchema = type({
  metricKey: type('string').describe("The judge's evaluation metric key"),
  score: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average judge score across the recorded samples'),
  count: type('number.integer').describe('Number of judge scores recorded'),
})

export type JudgeScore = typeof JudgeScoreSchema.infer

export const MetricsSchema = type({
  'inputTokens?': type('number.integer').describe('Number of input tokens'),
  'outputTokens?': type('number.integer').describe('Number of output tokens'),
  'totalTokens?': type('number.integer').describe('Total number of tokens'),
  'generationCount?': type('number.integer').describe('Number of attempted generations'),
  'generationSuccessCount?': type('number.integer').describe('Number of successful generations'),
  'generationErrorCount?': type('number.integer').describe('Number of generations with errors'),
  'thumbsUp?': type('number.integer').describe('Number of positive feedback ratings'),
  'thumbsDown?': type('number.integer').describe('Number of negative feedback ratings'),
  'durationMs?': type('number.integer').describe('Total generation duration, in milliseconds'),
  'timeToFirstTokenMs?': type('number.integer').describe(
    'Time to the first token, in milliseconds',
  ),
  'satisfactionRating?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(1)
    .describe('A value between 0 and 1 representing satisfaction rating'),
  'inputCost?': type('number').describe('Cost of input tokens in USD'),
  'outputCost?': type('number').describe('Cost of output tokens in USD'),
  'judgeAccuracy?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(1)
    .describe('Average accuracy judge score (0.0-1.0)'),
  'judgeRelevance?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(1)
    .describe('Average relevance judge score (0.0-1.0)'),
  'judgeToxicity?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(1)
    .describe('Average toxicity judge score (0.0-1.0)'),
  'judgeScores?': type(JudgeScoreSchema)
    .array()
    .describe(
      "Average score and sample count for every judge metric recorded in the time range, keyed by the judge's evaluation metric key. Includes custom judges and the built-in accuracy, relevance, and toxicity judges. Omitted when no judge scores were recorded.",
    ),
})

export type Metrics = typeof MetricsSchema.infer

export const MetricByVariationSchema = type({
  'variationKey?': type('string').describe('The variation key'),
  'metrics?': MetricsSchema,
})

export type MetricByVariation = typeof MetricByVariationSchema.infer

export const MetricsByVariationSchema = type(MetricByVariationSchema).array()

export type MetricsByVariation = typeof MetricsByVariationSchema.infer

export const AIToolSchema = type({
  key: type('string').describe('The tool key'),
  '_access?': AiConfigsAccessSchema,
  '_links?': ParentAndSelfLinksSchema,
  '_site?': CoreLinkSchema,
  '_maintainer?': AIConfigMaintainerSchema,
  'description?': type('string').describe('A description of the tool'),
  schema: type({}).describe("JSON Schema defining the tool's parameters for LLM consumption"),
  'customParameters?': type({}).describe(
    'Custom metadata and configuration for application-level use (not sent to LLM)',
  ),
  'tags?': type('string[]').describe(
    'Tags for the tool. Tags can be used in custom role policies.',
  ),
  version: type('number.integer').describe(
    "Version of the tool. Starts at 1, and each update that changes the description, schema, custom parameters, or tags creates a new version. Pass this value with `key` in a variation's `tools: [{key, version}]`.",
  ),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AITool = typeof AIToolSchema.infer

export const AIToolsSchema = type({
  '_links?': PaginatedLinksSchema,
  items: type(AIToolSchema).array().describe('The items on this page'),
  totalCount: type('number.integer').describe('The total number of items'),
})

export type AITools = typeof AIToolsSchema.infer

export const AIToolPostSchema = type({
  key: type('string').describe('A unique key for the tool'),
  'maintainerId?': type('string').describe('The ID of the member who maintains this resource'),
  'maintainerTeamKey?': type('string').describe('The key of the team that maintains this resource'),
  'description?': type('string').describe('A description of the tool'),
  schema: type({}).describe("JSON Schema defining the tool's parameters for LLM consumption"),
  'customParameters?': type({}).describe(
    'Custom metadata and configuration for application-level use (not sent to LLM)',
  ),
  'tags?': type('string[]').describe(
    'Tags for the tool. Tags can be used in custom role policies.',
  ),
})

export type AIToolPost = typeof AIToolPostSchema.infer

export const AIToolPatchSchema = type({
  'maintainerId?': type('string').describe('The ID of the member who maintains this resource'),
  'maintainerTeamKey?': type('string').describe('The key of the team that maintains this resource'),
  'description?': type('string').describe('A description of the tool'),
  'schema?': type({}).describe("JSON Schema defining the tool's parameters for LLM consumption"),
  'customParameters?': type({}).describe(
    'Custom metadata and configuration for application-level use (not sent to LLM)',
  ),
  'tags?': type('string[]').describe(
    'Replaces the tags on the tool. Tags can be used in custom role policies.',
  ),
})

export type AIToolPatch = typeof AIToolPatchSchema.infer

export const PromptSnippetSchema = type({
  key: type('string').describe('The prompt snippet key'),
  '_access?': AiConfigsAccessSchema,
  '_links?': ParentAndSelfLinksSchema,
  '_site?': CoreLinkSchema,
  '_maintainer?': AIConfigMaintainerSchema,
  name: type('string').describe('The prompt snippet name'),
  'description?': type('string').describe('A description of the prompt snippet'),
  text: type('string').describe('The text content of the prompt snippet'),
  tags: type('string[]').describe('Tags for this resource'),
  version: type('number.integer').describe('The version number of this resource'),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type PromptSnippet = typeof PromptSnippetSchema.infer

export const PromptSnippetsSchema = type({
  '_links?': PaginatedLinksSchema,
  items: type(PromptSnippetSchema).array().describe('The items on this page'),
  totalCount: type('number.integer').describe('The total number of items'),
})

export type PromptSnippets = typeof PromptSnippetsSchema.infer

export const PromptSnippetPostSchema = type({
  key: type('string').describe('A unique key for the prompt snippet'),
  name: type('string').describe('A human-readable name for the prompt snippet'),
  'description?': type('string').describe('A description of the prompt snippet'),
  text: type('string').describe('The text content of the prompt snippet'),
  'maintainerId?': type('string').describe('The ID of the member who maintains this resource'),
  'maintainerTeamKey?': type('string').describe('The key of the team that maintains this resource'),
  'tags?': type('string[]').describe('Tags for this resource'),
})

export type PromptSnippetPost = typeof PromptSnippetPostSchema.infer

export const PromptSnippetPatchSchema = type({
  'name?': type('string').describe('A human-readable name for the prompt snippet'),
  'description?': type('string').describe('A description of the prompt snippet'),
  'text?': type('string').describe('The text content of the prompt snippet'),
  'maintainerId?': type('string').describe('The ID of the member who maintains this resource'),
  'maintainerTeamKey?': type('string').describe('The key of the team that maintains this resource'),
  'tags?': type('string[]').describe('Tags for this resource'),
})

export type PromptSnippetPatch = typeof PromptSnippetPatchSchema.infer

export const PinnedSkillToolRefSchema = type({
  key: type('string').describe('The key of the AI tool.'),
  version: type('number.integer >= 1').describe('The pinned version of the AI tool.'),
}).describe('A version of an AI tool in the same project that an agent skill version pins.')

export type PinnedSkillToolRef = typeof PinnedSkillToolRefSchema.infer

export const AgentSkillSchema = type({
  key: type('string').describe('The agent skill key'),
  '_access?': AiConfigsAccessSchema,
  '_links?': ParentAndSelfLinksSchema,
  '_maintainer?': AIConfigMaintainerSchema,
  name: type('string').describe('Human-readable name of the agent skill.'),
  'description?': type('string').describe(
    'Human-readable description of what the agent skill does.',
  ),
  markdown: type('string').describe('The verbatim SKILL.md content of the agent skill'),
  tags: type('string[]').describe(
    'Tags for the agent skill. Tags can be used in custom role policies.',
  ),
  version: type('number.integer').describe(
    "Version of the agent skill. Starts at 1, and each update that changes the name, description, markdown, or tools creates a new version. Pass this value with `key` in a variation's `skills: [{key, version}]`.",
  ),
  'tools?': type(PinnedSkillToolRefSchema)
    .array()
    .describe(
      'The AI tool versions this version of the agent skill pins, in the order they reach the agent.',
    ),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AgentSkill = typeof AgentSkillSchema.infer

export const SkillToolRefSchema = type({
  key: type('string').describe('The key of the AI tool.'),
  'version?': type('number.integer >= 1').describe(
    "The version of the AI tool to pin. Leave it out to pin the tool's latest version at the time of the request.",
  ),
}).describe(
  'A reference to a version of an AI tool in the same project, pinned to an agent skill version.',
)

export type SkillToolRef = typeof SkillToolRefSchema.infer

export const AgentSkillsSchema = type({
  '_links?': PaginatedLinksSchema,
  items: type(AgentSkillSchema).array().describe('The items on this page'),
  totalCount: type('number.integer').describe('The total number of items'),
})

export type AgentSkills = typeof AgentSkillsSchema.infer

export const AgentSkillPostSchema = type({
  key: type('string').describe(
    "A unique key for the agent skill. The key must match `^[a-z0-9][a-z0-9-]*$`: it can only contain lowercase letters, numbers, or '-', and must start with a lowercase letter or number. The key can be at most 64 characters, and Windows reserved file names (`con`, `prn`, `aux`, `nul`, `com0`-`com9`, and `lpt0`-`lpt9`) aren't allowed.",
  ),
  name: type('string').describe('Human-readable name of the agent skill.'),
  'description?': type('string').describe(
    'Human-readable description of what the agent skill does.',
  ),
  markdown: type('string').describe('The verbatim SKILL.md content of the agent skill'),
  'maintainerId?': type('string').describe('The ID of the member who maintains this resource'),
  'maintainerTeamKey?': type('string').describe('The key of the team that maintains this resource'),
  'tags?': type('string[]').describe(
    'Tags for the agent skill. Tags can be used in custom role policies.',
  ),
  'tools?': type(SkillToolRefSchema)
    .array()
    .describe(
      'AI tools in the same project to pin to the agent skill, in the order they reach the agent. Each tool key can appear once, and a skill can pin up to 20 tools by default. You need read access to each tool.',
    ),
})

export type AgentSkillPost = typeof AgentSkillPostSchema.infer

export const AgentSkillPatchSchema = type({
  'name?': type('string').describe('Human-readable name of the agent skill.'),
  'description?': type('string').describe(
    'Human-readable description of what the agent skill does.',
  ),
  'markdown?': type('string').describe('The verbatim SKILL.md content of the agent skill'),
  'maintainerId?': type('string').describe('The ID of the member who maintains this resource'),
  'maintainerTeamKey?': type('string').describe('The key of the team that maintains this resource'),
  'tags?': type('string[]').describe(
    'Replaces the tags on the agent skill. Tags can be used in custom role policies. Changing only the tags does not create a new version.',
  ),
  'tools?': type(SkillToolRefSchema)
    .array()
    .describe(
      'Replaces the AI tools pinned to the agent skill, in the order they reach the agent. Leave it out to keep the current tools, or send an empty array to remove them all. A change to the tools or their order creates a new version. Each tool key can appear once, and a skill can pin up to 20 tools by default. You need read access to each tool.',
    ),
})

export type AgentSkillPatch = typeof AgentSkillPatchSchema.infer

export const AgentSkillReferenceSchema = type({
  aiConfigKey: type('string').describe(
    'The key of the config with a variation that references this skill.',
  ),
  aiConfigName: type('string').describe(
    'The name of the config with a variation that references this skill.',
  ),
  variationId: type('string').describe('The ID of the variation that references this skill.'),
  variationKey: type('string').describe(
    'The key of the config variation that references this skill.',
  ),
  variationName: type('string').describe('The name of the variation that references this skill.'),
  resourceVersion: type('number.integer').describe('The version of the skill being referenced.'),
}).describe('A usage of an agent skill in a specific config variation.')

export type AgentSkillReference = typeof AgentSkillReferenceSchema.infer

export const ToolSkillReferenceSchema = type({
  skillKey: type('string').describe('The key of the agent skill.'),
  skillVersion: type('number.integer').describe(
    'The version of the agent skill that pins the tool.',
  ),
  toolVersion: type('number.integer').describe('The version of the tool the skill version pins.'),
}).describe('An agent skill version that pins a version of an AI tool.')

export type ToolSkillReference = typeof ToolSkillReferenceSchema.infer

export const AgentSkillReferencesSchema = type({
  '_links?': PaginatedLinksSchema,
  resourceKey: type('string').describe('The key of the agent skill.'),
  resourceType: type('string').describe('The type of the resource being referenced.'),
  items: type(AgentSkillReferenceSchema)
    .array()
    .describe('The resources that reference this agent skill'),
  totalCount: type('number.integer').describe('The total number of references.'),
})

export type AgentSkillReferences = typeof AgentSkillReferencesSchema.infer

export const SnippetReferenceSchema = type({
  aiConfigKey: type('string').describe(
    'The key of the config with a variation that references this snippet.',
  ),
  aiConfigName: type('string').describe(
    'The name of the config with a variation that references this snippet.',
  ),
  variationId: type('string').describe('The ID of the variation that references this snippet.'),
  variationKey: type('string').describe(
    'The key of the config variation that references this snippet.',
  ),
  variationName: type('string').describe('The name of the variation that references this snippet.'),
  resourceVersion: type('number.integer').describe('The version of the snippet being referenced.'),
}).describe('A usage of a prompt snippet in a specific config variation.')

export type SnippetReference = typeof SnippetReferenceSchema.infer

export const SnippetReferencesSchema = type({
  '_links?': PaginatedLinksSchema,
  resourceKey: type('string').describe('The key of the prompt snippet.'),
  resourceType: type('string').describe('The type of the resource being referenced.'),
  items: type(SnippetReferenceSchema)
    .array()
    .describe('The resources that reference this prompt snippet'),
  totalCount: type('number.integer').describe('The total number of references.'),
})

export type SnippetReferences = typeof SnippetReferencesSchema.infer

export const AgentGraphEdgePostSchema = type({
  key: type('string').describe('A unique key for this edge within the graph'),
  sourceConfig: type('string').describe('The config key that is the source of this edge'),
  targetConfig: type('string').describe('The config key that is the target of this edge'),
  'handoff?': type({}).describe('The handoff options from the source config to the target config'),
}).describe('An edge in an agent graph connecting two config')

export type AgentGraphEdgePost = typeof AgentGraphEdgePostSchema.infer

export const AgentGraphPostSchema = type({
  key: type('string').describe('A unique key for the agent graph'),
  name: type('string').describe('A human-readable name for the agent graph'),
  'description?': type('string').describe('A description of the agent graph'),
  'maintainerId?': type('string').describe('The ID of the member who maintains this agent graph'),
  'maintainerTeamKey?': type('string').describe(
    'The key of the team that maintains this agent graph',
  ),
  'rootConfigKey?': type('string').describe(
    'The config key of the root node. A missing root implies a newly created graph with metadata only.',
  ),
  'edges?': type(AgentGraphEdgePostSchema)
    .array()
    .describe(
      'The edges in the graph. If edges or rootConfigKey is present, both must be present.',
    ),
}).describe('Request body for creating an agent graph')

export type AgentGraphPost = typeof AgentGraphPostSchema.infer

export const AgentGraphMaintainerSchema = type(MaintainerMemberSchema)
  .or(AiConfigsMaintainerTeamSchema)
  .describe('The member or team that maintains this agent graph')

export type AgentGraphMaintainer = typeof AgentGraphMaintainerSchema.infer

export const AgentGraphEdgeSchema = type({
  key: type('string').describe('A unique key for this edge within the graph'),
  sourceConfig: type('string').describe('The config key that is the source of this edge'),
  targetConfig: type('string').describe('The config key that is the target of this edge'),
  'handoff?': type({}).describe('The handoff options from the source config to the target config'),
}).describe('An edge in an agent graph connecting two configs')

export type AgentGraphEdge = typeof AgentGraphEdgeSchema.infer

export const AgentGraphSchema = type({
  '_access?': AiConfigsAccessSchema,
  '_site?': CoreLinkSchema,
  key: type('string').describe('A unique key for the agent graph'),
  name: type('string').describe('A human-readable name for the agent graph'),
  'description?': type('string').describe('A description of the agent graph'),
  '_maintainer?': AgentGraphMaintainerSchema,
  'rootConfigKey?': type('string').describe('The config key of the root node'),
  'edges?': type(AgentGraphEdgeSchema).array().describe('The edges in the graph'),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('An agent graph representing a directed graph of configs')

export type AgentGraph = typeof AgentGraphSchema.infer

export const AgentGraphsSchema = type({
  '_links?': PaginatedLinksSchema,
  items: type(AgentGraphSchema).array().describe('The items on this page'),
  totalCount: type('number.integer').describe('The total number of items'),
}).describe('A collection of agent graphs')

export type AgentGraphs = typeof AgentGraphsSchema.infer

export const AgentGraphPatchSchema = type({
  'name?': type('string').describe('A human-readable name for the agent graph'),
  'description?': type('string').describe('A description of the agent graph'),
  'maintainerId?': type('string').describe(
    'The ID of the member who maintains this agent graph. Pass an empty string to remove maintainer.',
  ),
  'maintainerTeamKey?': type('string').describe(
    'The key of the team that maintains this agent graph. Pass an empty string to remove maintainer.',
  ),
  'rootConfigKey?': type('string').describe(
    'The config key of the root node. If present, edges must also be present.',
  ),
  'edges?': type(AgentGraphEdgeSchema)
    .array()
    .describe(
      'The edges in the graph. If present, rootConfigKey must also be present. Replaces all existing edges.',
    ),
}).describe(
  'Request body for updating an agent graph. If rootConfigKey or edges are present, both must be present.',
)

export type AgentGraphPatch = typeof AgentGraphPatchSchema.infer

export const AgentOptimizationAcceptanceStatementSchema = type({
  statement: type('string').describe('A statement the response must satisfy'),
  threshold: type('number').describe('The minimum score needed to pass'),
})

export type AgentOptimizationAcceptanceStatement =
  typeof AgentOptimizationAcceptanceStatementSchema.infer

export const AgentOptimizationJudgeSchema = type({
  key: type('string').describe('The key of the judge agent config'),
  threshold: type('number').describe('The minimum score needed to pass'),
})

export type AgentOptimizationJudge = typeof AgentOptimizationJudgeSchema.infer

export const AgentOptimizationSchema = type({
  '_access?': AiConfigsAccessSchema,
  '_links?': ParentAndSelfLinksSchema,
  id: type('string').describe('The agent optimization ID'),
  key: type('string').describe('The agent optimization key'),
  aiConfigKey: type('string').describe('The key of the agent config to optimize'),
  maxAttempts: type('number.integer').describe('The maximum number of attempts'),
  modelChoices: type('string[]').describe('The models to try'),
  judgeModel: type('string').describe('The model used to judge responses'),
  variableChoices: type('unknown[]').describe('Sets of prompt variable values to try'),
  acceptanceStatements: type(AgentOptimizationAcceptanceStatementSchema)
    .array()
    .describe('Statements a response must satisfy to pass'),
  judges: type(AgentOptimizationJudgeSchema).array().describe('Judges that score each response'),
  userInputOptions: type('string[]').describe('User inputs to test with'),
  groundTruthResponses: type('string[]').describe('Expected responses to compare against'),
  'metricKey?': type('string').describe('The key of the metric to optimize'),
  'tokenLimit?': type('number.integer').describe('The maximum number of tokens to use'),
  'variationKey?': type('string').describe('The key of the variation to start from'),
  'label?': type('string').describe('A label for the optimization'),
  'latencyOptimization?': type('boolean').describe('Whether to optimize for lower latency'),
  'tokenOptimization?': type('boolean').describe('Whether to optimize for lower token use'),
  'autoCommit?': type('boolean').describe(
    'Whether to save the best result as a new variation automatically',
  ),
  version: type('number.integer').describe('The version number of this resource'),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('When this resource was created, in Unix milliseconds'),
})

export type AgentOptimization = typeof AgentOptimizationSchema.infer

export const AgentOptimizationsSchema = type({
  '_links?': PaginatedLinksSchema,
  items: type(AgentOptimizationSchema).array().describe('The items on this page'),
  totalCount: type('number.integer').describe('The total number of items'),
})

export type AgentOptimizations = typeof AgentOptimizationsSchema.infer

export const AgentOptimizationPatchSchema = type({
  'maxAttempts?': type('number.integer').describe('The maximum number of attempts'),
  'modelChoices?': type('string[]').describe('The models to try'),
  'judgeModel?': type('string').describe('The model used to judge responses'),
  'variableChoices?': type('unknown[]').describe('Sets of prompt variable values to try'),
  'acceptanceStatements?': type(AgentOptimizationAcceptanceStatementSchema)
    .array()
    .describe('Statements a response must satisfy to pass'),
  'judges?': type(AgentOptimizationJudgeSchema).array().describe('Judges that score each response'),
  'userInputOptions?': type('string[]').describe('User inputs to test with'),
  'groundTruthResponses?': type('string[]').describe('Expected responses to compare against'),
  'metricKey?': type('string').describe('The key of the metric to optimize'),
  'tokenLimit?': type('number.integer').describe('The maximum number of tokens to use'),
  'variationKey?': type('string').describe('The key of the variation to start from'),
  'label?': type('string').describe('A label for the optimization'),
  'latencyOptimization?': type('boolean').describe('Whether to optimize for lower latency'),
  'tokenOptimization?': type('boolean').describe('Whether to optimize for lower token use'),
  'autoCommit?': type('boolean').describe(
    'Whether to save the best result as a new variation automatically',
  ),
})

export type AgentOptimizationPatch = typeof AgentOptimizationPatchSchema.infer

export const AgentOptimizationPostSchema = type({
  key: type('string').describe('A unique key for the agent optimization'),
  aiConfigKey: type('string').describe('The key of the agent config to optimize'),
  maxAttempts: type('number.integer').describe('The maximum number of attempts'),
  'modelChoices?': type('string[]').describe('The models to try'),
  judgeModel: type('string').describe('The model used to judge responses'),
  'variableChoices?': type('unknown[]').describe('Sets of prompt variable values to try'),
  'acceptanceStatements?': type(AgentOptimizationAcceptanceStatementSchema)
    .array()
    .describe('Statements a response must satisfy to pass'),
  'judges?': type(AgentOptimizationJudgeSchema).array().describe('Judges that score each response'),
  'userInputOptions?': type('string[]').describe('User inputs to test with'),
  'groundTruthResponses?': type('string[]').describe('Expected responses to compare against'),
  'metricKey?': type('string').describe('The key of the metric to optimize'),
  'tokenLimit?': type('number.integer').describe('The maximum number of tokens to use'),
  'variationKey?': type('string').describe('The key of the variation to start from'),
  'label?': type('string').describe('A label for the optimization'),
  'latencyOptimization?': type('boolean').describe('Whether to optimize for lower latency'),
  'tokenOptimization?': type('boolean').describe('Whether to optimize for lower token use'),
  'autoCommit?': type('boolean').describe(
    'Whether to save the best result as a new variation automatically',
  ),
})

export type AgentOptimizationPost = typeof AgentOptimizationPostSchema.infer

export const AgentOptimizationResultStatusSchema = type(
  "'RUNNING' | 'PASSED' | 'FAILED' | 'ERRORED'",
)

export type AgentOptimizationResultStatus = typeof AgentOptimizationResultStatusSchema.infer

export const AgentOptimizationResultActivitySchema = type(
  "'PENDING' | 'GENERATING' | 'EVALUATING' | 'GENERATING_VARIATION' | 'VALIDATING' | 'COMPLETED'",
)

export type AgentOptimizationResultActivity = typeof AgentOptimizationResultActivitySchema.infer

export const AgentOptimizationResultSchema = type({
  '_access?': AiConfigsAccessSchema,
  '_links?': ParentAndSelfLinksSchema,
  id: type('string.uuid').describe('The result ID'),
  runId: type('string.uuid').describe('The ID of the run this result belongs to'),
  agentOptimizationId: type('string.uuid').describe('The agent optimization ID'),
  agentOptimizationVersion: type('number.integer').describe(
    'The version of the agent optimization used',
  ),
  status: AgentOptimizationResultStatusSchema,
  activity: AgentOptimizationResultActivitySchema,
  iteration: type('number.integer').describe('The iteration number within the run'),
  instructions: type('string').describe('The instructions used for this attempt'),
  'parameters?': type('unknown').describe('The model parameters used for this attempt'),
  userInput: type('string').describe('The user input used for this attempt'),
  'completionResponse?': type('string').describe('The model response'),
  'variation?': type('unknown').describe('The variation that was tested'),
  'scores?': type('unknown').describe('The scores for the response'),
  'generationTokens?': type('unknown').describe('Token usage for generating the response'),
  'evaluationTokens?': type('unknown').describe('Token usage for judging the response'),
  'generationLatency?': type('number.integer').describe('How long the response took to generate'),
  'evaluationLatencies?': type('unknown').describe('How long each evaluation took'),
  'completedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('When this finished, in Unix milliseconds'),
  'createdVariationKey?': type('string').describe(
    'The key of the variation created from this result',
  ),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('When this resource was created, in Unix milliseconds'),
  updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('When this resource was last updated, in Unix milliseconds'),
})

export type AgentOptimizationResult = typeof AgentOptimizationResultSchema.infer

export const AgentOptimizationResultsSchema = type({
  '_links?': PaginatedLinksSchema,
  items: type(AgentOptimizationResultSchema).array().describe('The items on this page'),
  'totalCount?': type('number.integer').describe('The total number of items'),
})

export type AgentOptimizationResults = typeof AgentOptimizationResultsSchema.infer

export const AgentOptimizationRunSchema = type({
  runId: type('string.uuid').describe('The run ID'),
  optimizationKey: type('string').describe('The agent optimization key'),
  agentOptimizationId: type('string.uuid').describe('The agent optimization ID'),
  agentOptimizationVersion: type('number.integer').describe(
    'The version of the agent optimization used',
  ),
  status: AgentOptimizationResultStatusSchema,
  activity: AgentOptimizationResultActivitySchema,
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('When this resource was created, in Unix milliseconds'),
  'completedAt?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('When this finished, in Unix milliseconds'),
})

export type AgentOptimizationRun = typeof AgentOptimizationRunSchema.infer

export const AgentOptimizationRunsSchema = type({
  '_links?': PaginatedLinksSchema,
  items: type(AgentOptimizationRunSchema).array().describe('The items on this page'),
  'totalCount?': type('number.integer').describe('The total number of items'),
})

export type AgentOptimizationRuns = typeof AgentOptimizationRunsSchema.infer

export const AgentOptimizationResultPostSchema = type({
  runId: type('string.uuid').describe('The ID of the run this result belongs to'),
  agentOptimizationVersion: type('number.integer').describe(
    'The version of the agent optimization used',
  ),
  iteration: type('number.integer').describe('The iteration number within the run'),
  instructions: type('string').describe('The instructions used for this attempt'),
  userInput: type('string').describe('The user input used for this attempt'),
  'parameters?': type('unknown').describe('The model parameters used for this attempt'),
})

export type AgentOptimizationResultPost = typeof AgentOptimizationResultPostSchema.infer

export const AgentOptimizationResultPatchSchema = type({
  'status?': AgentOptimizationResultStatusSchema,
  'activity?': AgentOptimizationResultActivitySchema,
  'completionResponse?': type('string').describe('The model response'),
  'variation?': type('unknown').describe('The variation that was tested'),
  'scores?': type('unknown').describe('The scores for the response'),
  'generationTokens?': type('unknown').describe('Token usage for generating the response'),
  'evaluationTokens?': type('unknown').describe('Token usage for judging the response'),
  'generationLatency?': type('number.integer').describe('How long the response took to generate'),
  'evaluationLatencies?': type('unknown').describe('How long each evaluation took'),
  'createdVariationKey?': type('string').describe(
    'The key of the variation created from this result',
  ),
})

export type AgentOptimizationResultPatch = typeof AgentOptimizationResultPatchSchema.infer

export const ToolReferenceSchema = type({
  aiConfigKey: type('string').describe(
    'The key of the AgentControl config with a variation that references this tool.',
  ),
  aiConfigName: type('string').describe(
    'The name of the AgentControl config with a variation that references this tool.',
  ),
  variationId: type('string').describe('The ID of the variation that references this tool.'),
  variationKey: type('string').describe(
    'The key of the AgentControl config variation that references this tool.',
  ),
  variationName: type('string').describe('The name of the variation that references this tool.'),
  toolVersion: type('number.integer').describe('The version of the tool being referenced.'),
}).describe('A usage of an AI tool in a specific AgentControl config variation.')

export type ToolReference = typeof ToolReferenceSchema.infer

export const ToolReferencesSchema = type({
  '_links?': PaginatedLinksSchema,
  resourceKey: type('string').describe('The key of the AI tool.'),
  resourceType: type('string').describe('The type of the resource being referenced.'),
  items: type(ToolReferenceSchema).array().describe('The resources that reference this tool'),
  totalCount: type('number.integer').describe('The total number of references.'),
  'skills?': type(ToolSkillReferenceSchema)
    .array()
    .describe(
      'One page of the agent skill versions that pin a version of this tool, ordered by skill key then skill version, newest first. It is paged by `limit` and `offset` like `items`. A tool cannot be deleted while any skill version pins it.',
    ),
  'skillsTotalCount?': type('number.integer').describe(
    'The total number of agent skill versions that pin this tool, across all pages.',
  ),
})

export type ToolReferences = typeof ToolReferencesSchema.infer

export const AccessRepSchema = AiConfigsAccessSchema

export type AccessRep = typeof AccessRepSchema.infer

export const AnnouncementAccessDeniedReasonSchema = type({
  'resources?': type('string[]').describe('Resource specifier strings'),
  'notResources?': type('string[]').describe(
    'Targeted resources are the resources NOT in this list. The <code>resources</code> and <code>notActions</code> fields must be empty to use this field.',
  ),
  'actions?': type(ActionSpecifierSchema).array().describe('Actions to perform on a resource'),
  'notActions?': type(ActionSpecifierSchema)
    .array()
    .describe(
      'Targeted actions are the actions NOT in this list. The <code>actions</code> and <code>notResources</code> fields must be empty to use this field.',
    ),
  effect: type("'allow' | 'deny'").describe(
    'Whether this statement should allow or deny actions on the resources.',
  ),
  'role_name?': 'string',
})

export type AnnouncementAccessDeniedReason = typeof AnnouncementAccessDeniedReasonSchema.infer

export const AnnouncementAccessDeniedSchema = type({
  action: 'string',
  reason: AnnouncementAccessDeniedReasonSchema,
})

export type AnnouncementAccessDenied = typeof AnnouncementAccessDeniedSchema.infer

export const AnnouncementAccessAllowedReasonSchema = type({
  'resources?': type('string[]').describe('Resource specifier strings'),
  'notResources?': type('string[]').describe(
    'Targeted resources are the resources NOT in this list. The <code>resources</code> and <code>notActions</code> fields must be empty to use this field.',
  ),
  'actions?': type(ActionSpecifierSchema).array().describe('Actions to perform on a resource'),
  'notActions?': type(ActionSpecifierSchema)
    .array()
    .describe(
      'Targeted actions are the actions NOT in this list. The <code>actions</code> and <code>notResources</code> fields must be empty to use this field.',
    ),
  effect: type("'allow' | 'deny'").describe(
    'Whether this statement should allow or deny actions on the resources.',
  ),
  'role_name?': 'string',
})

export type AnnouncementAccessAllowedReason = typeof AnnouncementAccessAllowedReasonSchema.infer

export const AnnouncementAccessAllowedRepSchema = type({
  action: 'string',
  reason: AnnouncementAccessAllowedReasonSchema,
})

export type AnnouncementAccessAllowedRep = typeof AnnouncementAccessAllowedRepSchema.infer

export const AnnouncementAccessSchema = type({
  denied: type(AnnouncementAccessDeniedSchema).array(),
  allowed: type(AnnouncementAccessAllowedRepSchema).array(),
})

export type AnnouncementAccess = typeof AnnouncementAccessSchema.infer

export const AnnouncementAccessRepSchema = AnnouncementAccessSchema

export type AnnouncementAccessRep = typeof AnnouncementAccessRepSchema.infer

export const AnnouncementLinkSchema = type({ 'href?': 'string', 'type?': 'string' })

export type AnnouncementLink = typeof AnnouncementLinkSchema.infer

export const AnnouncementResponseLinksSchema = type({ parent: AnnouncementLinkSchema })

export type AnnouncementResponseLinks = typeof AnnouncementResponseLinksSchema.infer

export const AnnouncementResponseSchema = type({
  _id: type('string').describe('The ID of the announcement'),
  isDismissible: type('boolean').describe('true if the announcement is dismissible'),
  title: type('string').describe('The title of the announcement'),
  message: type('string').describe('The message of the announcement'),
  startTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The start time of the announcement. This is a Unix timestamp in milliseconds.'),
  'endTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The end time of the announcement. This is a Unix timestamp in milliseconds.'),
  severity: type("'info' | 'warning' | 'critical'").describe('The severity of the announcement'),
  _status: type("'active' | 'inactive' | 'scheduled'").describe('The status of the announcement'),
  '_access?': AnnouncementAccessRepSchema,
  _links: AnnouncementResponseLinksSchema,
}).describe('Announcement response')

export type AnnouncementResponse = typeof AnnouncementResponseSchema.infer

export const CreateAnnouncementBodySchema = type({
  isDismissible: type('boolean').describe('true if the announcement is dismissible'),
  title: type('string').describe('The title of the announcement'),
  message: type('string').describe('The message of the announcement'),
  startTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The start time of the announcement. This is a Unix timestamp in milliseconds.'),
  'endTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The end time of the announcement. This is a Unix timestamp in milliseconds.'),
  severity: type("'info' | 'warning' | 'critical'").describe('The severity of the announcement'),
}).describe('Create announcement request body')

export type CreateAnnouncementBody = typeof CreateAnnouncementBodySchema.infer

export const AnnouncementPaginatedLinksSchema = type({
  'first?': AnnouncementLinkSchema,
  'last?': AnnouncementLinkSchema,
  'next?': AnnouncementLinkSchema,
  'prev?': AnnouncementLinkSchema,
  self: AnnouncementLinkSchema,
})

export type AnnouncementPaginatedLinks = typeof AnnouncementPaginatedLinksSchema.infer

export const AnnouncementPatchOperationSchema = type({
  op: type('string').describe('The type of operation to perform'),
  path: type('string').describe(
    'A JSON Pointer string specifying the part of the document to operate on',
  ),
  'value?': type('unknown').describe(
    'A JSON value used in "add", "replace", and "test" operations',
  ),
})

export type AnnouncementPatchOperation = typeof AnnouncementPatchOperationSchema.infer

export const AnnouncementJSONPatchSchema = type(AnnouncementPatchOperationSchema).array()

export type AnnouncementJSONPatch = typeof AnnouncementJSONPatchSchema.infer

export const GetAnnouncementsPublic200ResponseSchema = type({
  items: type(AnnouncementResponseSchema).array(),
  _links: AnnouncementPaginatedLinksSchema,
})

export type GetAnnouncementsPublic200Response = typeof GetAnnouncementsPublic200ResponseSchema.infer

export const ApprovalRequestSettingSchema = type({
  required: type('boolean').describe('If approvals are required for this environment'),
  bypassApprovalsForPendingChanges: type('boolean').describe(
    'Whether to skip approvals for pending changes',
  ),
  minNumApprovals: type('number.integer').describe(
    'Sets the amount of approvals required before a member can apply a change. The minimum is one and the maximum is five.\n',
  ),
  canReviewOwnRequest: type('boolean').describe(
    'Allow someone who makes an approval request to apply their own change',
  ),
  canApplyDeclinedChanges: type('boolean').describe(
    'Allow applying the change as long as at least one person has approved',
  ),
  'autoApplyApprovedChanges?': type('boolean | null').describe(
    'Automatically apply changes that have been approved by all reviewers. This field is only applicable for approval services other than LaunchDarkly.\n',
  ),
  serviceKind: type('string').describe('Which service to use for managing approvals'),
  serviceConfig: type('unknown').describe('Arbitrary service-specific configuration'),
  requiredApprovalTags: type('string[]').describe(
    'Require approval only on flags with the provided tags. Otherwise all flags will require approval.\n',
  ),
  'serviceKindConfigurationId?': type('string | null').describe(
    'Optional integration configuration ID of a custom approval integration. This is an Enterprise-only feature.\n',
  ),
}).describe('Configuration that controls how changes to a resource are gated by approvals.')

export type ApprovalRequestSetting = typeof ApprovalRequestSettingSchema.infer

export const ApprovalRequestSettingWithEnvsSchema = type({
  'environments?': type({ '[string]': ApprovalRequestSettingSchema }).describe(
    'Environment-specific overrides.',
  ),
  '_default?': ApprovalRequestSettingSchema,
  '_strict?': ApprovalRequestSettingSchema,
})

export type ApprovalRequestSettingWithEnvs = typeof ApprovalRequestSettingWithEnvsSchema.infer

export const ApprovalRequestSettingsSchema = type({
  '[string]': ApprovalRequestSettingWithEnvsSchema,
})

export type ApprovalRequestSettings = typeof ApprovalRequestSettingsSchema.infer

export const ApprovalRequestSettingsPatchSchema = type({
  'autoApplyApprovedChanges?': type('boolean | null').describe(
    'Automatically apply changes that have been approved by all reviewers. This field is only applicable for approval services other than LaunchDarkly.\n',
  ),
  'bypassApprovalsForPendingChanges?': type('boolean').describe(
    'Whether to skip approvals for pending changes',
  ),
  'canApplyDeclinedChanges?': type('boolean').describe(
    'Allow applying the change as long as at least one person has approved',
  ),
  'canReviewOwnRequest?': type('boolean').describe(
    'Allow someone who makes an approval request to apply their own change',
  ),
  environmentKey: 'string',
  'minNumApprovals?': type('number.integer').describe(
    'Sets the amount of approvals required before a member can apply a change. The minimum is one and the maximum is five.\n',
  ),
  'required?': type('boolean').describe('If approvals are required for this environment'),
  'requiredApprovalTags?': type('string[]').describe(
    'Require approval only on flags with the provided tags. Otherwise all flags will require approval.\n',
  ),
  resourceKind: 'string',
  'serviceConfig?': type('unknown').describe('Arbitrary service-specific configuration'),
  'serviceKind?': type('string').describe('Which service to use for managing approvals'),
  'serviceKindConfigurationId?': type('string | null').describe(
    'Optional integration configuration ID of a custom approval integration. This is an Enterprise-only feature.\n',
  ),
})

export type ApprovalRequestSettingsPatch = typeof ApprovalRequestSettingsPatchSchema.infer

export const ViewsLinkSchema = type({ 'href?': 'string', 'type?': 'string' })

export type ViewsLink = typeof ViewsLinkSchema.infer

export const ViewsPaginatedLinksSchema = type({
  'first?': ViewsLinkSchema,
  'last?': ViewsLinkSchema,
  'next?': ViewsLinkSchema,
  'prev?': ViewsLinkSchema,
  self: ViewsLinkSchema,
})

export type ViewsPaginatedLinks = typeof ViewsPaginatedLinksSchema.infer

export const ViewsAccessDeniedReasonSchema = type({
  'resources?': type('string[]').describe('Resource specifier strings'),
  'notResources?': type('string[]').describe(
    'Targeted resources are the resources NOT in this list. The <code>resources</code> and <code>notActions</code> fields must be empty to use this field.',
  ),
  'actions?': type(ActionSpecifierSchema).array().describe('Actions to perform on a resource'),
  'notActions?': type(ActionSpecifierSchema)
    .array()
    .describe(
      'Targeted actions are the actions NOT in this list. The <code>actions</code> and <code>notResources</code> fields must be empty to use this field.',
    ),
  effect: type("'allow' | 'deny'").describe(
    'Whether this statement should allow or deny actions on the resources.',
  ),
  'role_name?': 'string',
})

export type ViewsAccessDeniedReason = typeof ViewsAccessDeniedReasonSchema.infer

export const ViewsAccessDeniedSchema = type({
  action: 'string',
  reason: ViewsAccessDeniedReasonSchema,
})

export type ViewsAccessDenied = typeof ViewsAccessDeniedSchema.infer

export const ViewsAccessAllowedReasonSchema = type({
  'resources?': type('string[]').describe('Resource specifier strings'),
  'notResources?': type('string[]').describe(
    'Targeted resources are the resources NOT in this list. The <code>resources</code> and <code>notActions</code> fields must be empty to use this field.',
  ),
  'actions?': type(ActionSpecifierSchema).array().describe('Actions to perform on a resource'),
  'notActions?': type(ActionSpecifierSchema)
    .array()
    .describe(
      'Targeted actions are the actions NOT in this list. The <code>actions</code> and <code>notResources</code> fields must be empty to use this field.',
    ),
  effect: type("'allow' | 'deny'").describe(
    'Whether this statement should allow or deny actions on the resources.',
  ),
  'role_name?': 'string',
})

export type ViewsAccessAllowedReason = typeof ViewsAccessAllowedReasonSchema.infer

export const ViewsAccessAllowedRepSchema = type({
  action: 'string',
  reason: ViewsAccessAllowedReasonSchema,
})

export type ViewsAccessAllowedRep = typeof ViewsAccessAllowedRepSchema.infer

export const ViewsAccessSchema = type({
  denied: type(ViewsAccessDeniedSchema).array(),
  allowed: type(ViewsAccessAllowedRepSchema).array(),
})

export type ViewsAccess = typeof ViewsAccessSchema.infer

export const ViewsAccessRepSchema = ViewsAccessSchema

export type ViewsAccessRep = typeof ViewsAccessRepSchema.infer

export const ViewsMaintainerMemberSchema = type({
  id: 'string',
  email: 'string',
  role: 'string',
  'firstName?': 'string',
  'lastName?': 'string',
})

export type ViewsMaintainerMember = typeof ViewsMaintainerMemberSchema.infer

export const ViewsMaintainerTeamSchema = type({ id: 'string', key: 'string', name: 'string' })

export type ViewsMaintainerTeam = typeof ViewsMaintainerTeamSchema.infer

export const MaintainerSchema = type({
  id: 'string',
  kind: 'string',
  'maintainerMember?': ViewsMaintainerMemberSchema,
  'maintainerTeam?': ViewsMaintainerTeamSchema,
})

export type Maintainer = typeof MaintainerSchema.infer

export const ViewsSelfLinkSchema = type({ self: CoreLinkSchema })

export type ViewsSelfLink = typeof ViewsSelfLinkSchema.infer

export const ExpandedDirectlyLinkedFlagSchema = type({
  key: 'string',
  name: 'string',
  links: ViewsSelfLinkSchema,
})

export type ExpandedDirectlyLinkedFlag = typeof ExpandedDirectlyLinkedFlagSchema.infer

export const ExpandedDirectlyLinkedFlagsSchema = type({
  items: type(ExpandedDirectlyLinkedFlagSchema).array(),
  totalCount: 'number.integer',
})

export type ExpandedDirectlyLinkedFlags = typeof ExpandedDirectlyLinkedFlagsSchema.infer

export const FlagsSummarySchema = type({
  count: 'number.integer',
  'linkedFlags?': ExpandedDirectlyLinkedFlagsSchema,
})

export type FlagsSummary = typeof FlagsSummarySchema.infer

export const ExpandedDirectlyLinkedSegmentSchema = type({
  key: 'string',
  name: 'string',
  environmentId: 'string',
  links: ViewsSelfLinkSchema,
})

export type ExpandedDirectlyLinkedSegment = typeof ExpandedDirectlyLinkedSegmentSchema.infer

export const ExpandedDirectlyLinkedSegmentsSchema = type({
  items: type(ExpandedDirectlyLinkedSegmentSchema).array(),
  totalCount: 'number.integer',
})

export type ExpandedDirectlyLinkedSegments = typeof ExpandedDirectlyLinkedSegmentsSchema.infer

export const SegmentsSummarySchema = type({
  count: 'number.integer',
  'linkedSegments?': ExpandedDirectlyLinkedSegmentsSchema,
})

export type SegmentsSummary = typeof SegmentsSummarySchema.infer

export const MetricsSummarySchema = type({ count: 'number.integer' })

export type MetricsSummary = typeof MetricsSummarySchema.infer

export const AIConfigsSummarySchema = type({ count: 'number.integer' })

export type AIConfigsSummary = typeof AIConfigsSummarySchema.infer

export const ResourceSummarySchema = type({
  flagCount: 'number.integer',
  'segmentCount?': 'number.integer',
  totalCount: 'number.integer',
})

export type ResourceSummary = typeof ResourceSummarySchema.infer

export const ViewsMemberSummarySchema = type({
  _links: type({ '[string]': ViewsLinkSchema }).describe(
    'The location and content type of related resources',
  ),
  _id: type('string').describe("The member's ID"),
  'firstName?': type('string').describe("The member's first name"),
  'lastName?': type('string').describe("The member's last name"),
  role: type('string').describe(
    "The member's base role. If the member has no additional roles, this role will be in effect.",
  ),
  email: type('string').describe("The member's email address"),
})

export type ViewsMemberSummary = typeof ViewsMemberSummarySchema.infer

export const ViewsMemberTeamSummaryRepSchema = type({
  customRoleKeys: type('string[]').describe(
    'A list of keys of the custom roles this team has access to',
  ),
  key: type('string').describe('The team key'),
  '_links?': type({ '[string]': ViewsLinkSchema }),
  name: type('string').describe('The team name'),
})

export type ViewsMemberTeamSummaryRep = typeof ViewsMemberTeamSummaryRepSchema.infer

export const ExpandedFlagMaintainerSchema = type({
  key: type('string').describe(
    'The ID of the maintainer member, or the key of the maintainer team',
  ),
  kind: type("'member' | 'team'").describe('The type of the maintainer'),
  '_member?': ViewsMemberSummarySchema,
  '_team?': ViewsMemberTeamSummaryRepSchema,
})

export type ExpandedFlagMaintainer = typeof ExpandedFlagMaintainerSchema.infer

export const ExpandedFlagSchema = type({
  key: type('string').describe('A unique key used to reference the flag'),
  name: type('string').describe('A human-friendly name for the flag'),
  'description?': type('string').describe('Description of the flag'),
  'creationDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Creation date in milliseconds'),
  '_version?': type('number.integer').describe('Version of the flag'),
  'archived?': type('boolean').describe('Whether the flag is archived'),
  'tags?': type('string[]').describe('Tags for the flag'),
  'temporary?': type('boolean').describe('Whether the flag is temporary'),
  'includeInSnippet?': type('boolean').describe('Whether to include in snippet'),
  'maintainer?': ExpandedFlagMaintainerSchema,
  '_links?': ParentAndSelfLinksSchema,
}).describe(
  'Flag representation for Views API - contains only fields actually used by the Views service',
)

export type ExpandedFlag = typeof ExpandedFlagSchema.infer

export const ExpandedLinkedFlagsSchema = type({
  items: type(ExpandedFlagSchema).array(),
  totalCount: 'number.integer',
}).describe("Details on linked flags for a view - requires passing the 'allFlags' expand field")

export type ExpandedLinkedFlags = typeof ExpandedLinkedFlagsSchema.infer

export const ExpandedSegmentSchema = type({
  key: type('string').describe('A unique key used to reference the segment'),
  name: type('string').describe('A human-friendly name for the segment'),
  'environmentId?': type('string').describe('Environment ID of the segment'),
  'environmentKey?': type('string').describe('Environment key of the segment'),
  'description?': type('string').describe('Description of the segment'),
  'creationDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Creation date in milliseconds'),
  'lastModifiedDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Last modification date in milliseconds'),
  'deleted?': type('boolean').describe('Whether the segment is deleted'),
  'tags?': type('string[]').describe('Tags for the segment'),
  'unbounded?': type('boolean').describe('Whether the segment is unbounded'),
  'version?': type('number.integer').describe('Version of the segment'),
  'generation?': type('number.integer').describe('Generation of the segment'),
  '_links?': ParentAndSelfLinksSchema,
}).describe(
  'Segment representation for Views API - contains only fields actually used by the Views service',
)

export type ExpandedSegment = typeof ExpandedSegmentSchema.infer

export const ExpandedLinkedSegmentsSchema = type({
  items: type(ExpandedSegmentSchema).array(),
  totalCount: 'number.integer',
}).describe(
  "Details on linked segments for a view - requires passing the 'allSegments' expand field",
)

export type ExpandedLinkedSegments = typeof ExpandedLinkedSegmentsSchema.infer

export const ExpandedMetricSchema = type({
  'key?': type('string').describe('A unique key used to reference the metric'),
  'name?': type('string').describe('A human-friendly name for the metric'),
  'creationDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Creation date in milliseconds'),
  'lastModified?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Last modification date in milliseconds'),
  'isActive?': type('boolean').describe('Whether the metric is active'),
  'eventKey?': type('string').describe('Event key for the metric'),
  '_id?': type('string').describe('ID of the metric'),
  '_versionId?': type('string').describe('Version ID of the metric'),
  'kind?': type('string').describe('Kind of the Metric'),
  'category?': type('string').describe('Category of the Metric'),
  'description?': type('string').describe('Description of the Metric'),
  'isNumeric?': 'boolean',
  'lastSeen?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Last seen date in milliseconds'),
  '_links?': ParentAndSelfLinksSchema,
}).describe(
  'Metric representation for Views API - contains only fields actually used by the Views service',
)

export type ExpandedMetric = typeof ExpandedMetricSchema.infer

export const ExpandedLinkedMetricsSchema = type({
  items: type(ExpandedMetricSchema).array(),
  totalCount: 'number.integer',
})

export type ExpandedLinkedMetrics = typeof ExpandedLinkedMetricsSchema.infer

export const ExpandedAIConfigSchema = type({
  'key?': type('string').describe('A unique key used to reference the AI config'),
  'name?': type('string').describe('A human-friendly name for the AI config'),
  'tags?': type('string[]').describe('Tags for the AI config'),
  'description?': type('string').describe('Description of the AI config'),
  'version?': type('number.integer').describe('Version of the AI config'),
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Creation date in milliseconds'),
  'updatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Last modification date in milliseconds'),
  'flagKey?': type('string').describe('Key of the flag that this AI config is attached to'),
  '_links?': ParentAndSelfLinksSchema,
}).describe(
  'Agent config representation for Views API - contains only fields actually used by the Views service',
)

export type ExpandedAIConfig = typeof ExpandedAIConfigSchema.infer

export const ExpandedLinkedAIConfigsSchema = type({
  items: type(ExpandedAIConfigSchema).array(),
  totalCount: 'number.integer',
})

export type ExpandedLinkedAIConfigs = typeof ExpandedLinkedAIConfigsSchema.infer

export const ExpandedLinkedResourcesFlagsSchema = type({
  items: type(ExpandedFlagSchema).array(),
  totalCount: 'number.integer',
})

export type ExpandedLinkedResourcesFlags = typeof ExpandedLinkedResourcesFlagsSchema.infer

export const ExpandedLinkedResourcesSegmentsSchema = type({
  items: type(ExpandedSegmentSchema).array(),
  totalCount: 'number.integer',
})

export type ExpandedLinkedResourcesSegments = typeof ExpandedLinkedResourcesSegmentsSchema.infer

export const ExpandedLinkedResourcesItemsSchema = type({
  flags: ExpandedLinkedResourcesFlagsSchema,
  'segments?': ExpandedLinkedResourcesSegmentsSchema,
})

export type ExpandedLinkedResourcesItems = typeof ExpandedLinkedResourcesItemsSchema.infer

export const ExpandedLinkedResourcesSchema = type({
  items: ExpandedLinkedResourcesItemsSchema,
  totalCount: 'number.integer',
}).describe(
  "Details on linked resources for a view - requires passing the 'allResources' expand field",
)

export type ExpandedLinkedResources = typeof ExpandedLinkedResourcesSchema.infer

export const ViewSchema = type({
  '_access?': ViewsAccessRepSchema,
  '_links?': ParentAndSelfLinksSchema,
  id: type('string').describe('Unique ID of this view'),
  accountId: type('string').describe('ID of the account that owns this view'),
  projectId: type('string').describe('ID of the project this view belongs to'),
  projectKey: type('string').describe('Key of the project this view belongs to'),
  key: type('string').describe('Unique key for the view within the account/project'),
  name: type('string').describe('Human-readable name for the view'),
  description: type('string').describe('Optional detailed description of the view'),
  _affectsSdkPayload: type('boolean').describe('Whether this view is used to filter SDK payloads'),
  'generateSdkKeys?': type('boolean').describe(
    'Deprecated compatibility field. Mirrors `_affectsSdkPayload` during rollout.',
  ),
  version: type('number.integer').describe('Version number for tracking changes'),
  tags: type('string[]').describe('Tags associated with this view'),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'deletedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  deleted: type('boolean').describe('Whether this view is deleted'),
  'maintainer?': MaintainerSchema,
  'flagsSummary?': FlagsSummarySchema,
  'segmentsSummary?': SegmentsSummarySchema,
  'metricsSummary?': MetricsSummarySchema,
  'aiConfigsSummary?': AIConfigsSummarySchema,
  'resourceSummary?': ResourceSummarySchema,
  'flagsExpanded?': ExpandedLinkedFlagsSchema,
  'segmentsExpanded?': ExpandedLinkedSegmentsSchema,
  'metricsExpanded?': ExpandedLinkedMetricsSchema,
  'aiConfigsExpanded?': ExpandedLinkedAIConfigsSchema,
  'resourcesExpanded?': ExpandedLinkedResourcesSchema,
})

export type View = typeof ViewSchema.infer

export const ViewsSchema = type({
  '_links?': ViewsPaginatedLinksSchema,
  items: type(ViewSchema).array(),
  totalCount: 'number.integer',
})

export type Views = typeof ViewsSchema.infer

export const ViewPostSchema = type({
  key: type('string').describe(
    'Unique key for the view within the account/project. The key is converted to lowercase when the view is created, so use the lowercase form to reference the view afterward.',
  ),
  name: type('string').describe('Human-readable name for the view'),
  'description?': type('string').describe('Optional detailed description of the view'),
  'maintainerId?': type('string').describe(
    'Member ID of the maintainer for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
  ),
  'maintainerTeamKey?': type('string').describe(
    'Key of the maintainer team for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
  ),
  'tags?': type('string[]').describe('Tags associated with this view'),
})

export type ViewPost = typeof ViewPostSchema.infer

export const ViewPatchSchema = type({
  'name?': type('string').describe('Human-readable name for the view'),
  'description?': type('string').describe('Optional detailed description of the view'),
  'maintainerId?': type('string').describe(
    'Member ID of the maintainer for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
  ),
  'maintainerTeamKey?': type('string').describe(
    'Key of the maintainer team for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
  ),
  'tags?': type('string[]').describe('Tags associated with this view'),
})

export type ViewPatch = typeof ViewPatchSchema.infer

export const ViewLinkedResourceDetailsSchema = type({
  'view?': ViewSchema,
  'flag?': ExpandedFlagSchema,
  'segment?': ExpandedSegmentSchema,
  'aiConfig?': ExpandedAIConfigSchema,
  'metric?': ExpandedMetricSchema,
})

export type ViewLinkedResourceDetails = typeof ViewLinkedResourceDetailsSchema.infer

export const ViewLinkedResourceSchema = type({
  _links: ParentAndSelfLinksSchema,
  resourceKey: type('string').describe('Key of the resource (flag or segment)'),
  'environmentId?': type('string').describe(
    'Environment ID of the resource (only present for segments)',
  ),
  'environmentKey?': type('string').describe(
    'Environment Key of the resource (only present for segments)',
  ),
  resourceType: "'flag' | 'segment' | 'aiConfig'",
  linkedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'resourceDetails?': ViewLinkedResourceDetailsSchema,
})

export type ViewLinkedResource = typeof ViewLinkedResourceSchema.infer

export const ViewLinkedResourcesSchema = type({
  '_links?': ViewsPaginatedLinksSchema,
  items: type(ViewLinkedResourceSchema).array(),
  totalCount: 'number.integer',
})

export type ViewLinkedResources = typeof ViewLinkedResourcesSchema.infer

export const ViewLinkRequestKeysSchema = type({
  keys: type('string[]').describe('Keys of the resources (flags, segments) to link/unlink'),
  'filter?': type('string').describe(
    'Optional filter string to determine which resources should be linked. Resources only need to match either the filter or explicitly-listed keys to be linked (union).\nUses the same syntax as list endpoints: flags use comma-separated field:value filters, segments use queryfilter syntax.\n\nSupported filters by resource type:\n- flags: query, tags, maintainerId, maintainerTeamKey, type, status, state, staleState, sdkAvailability, targeting, hasExperiment, hasDataExport, evaluated, creationDate, contextKindTargeted, contextKindsEvaluated, filterEnv, segmentTargeted, codeReferences.min, codeReferences.max, excludeSettings, releasePipeline, applicationEvaluated, purpose, guardedRollout, view, key, name, archived, followerId\n- segments (queryfilter): query, tags, keys, excludedKeys, unbounded, external, view, type\nSome filters are only available when the corresponding feature is enabled on your account.\n',
  ),
  'comment?': type('string').describe('Optional comment for the link/unlink operation'),
  '+': 'reject',
})

export type ViewLinkRequestKeys = typeof ViewLinkRequestKeysSchema.infer

export const ViewLinkRequestSegmentIdentifierSchema = type({
  environmentId: 'string',
  segmentKey: 'string',
})

export type ViewLinkRequestSegmentIdentifier = typeof ViewLinkRequestSegmentIdentifierSchema.infer

export const ViewLinkRequestSegmentIdentifiersSchema = type({
  segmentIdentifiers: type(ViewLinkRequestSegmentIdentifierSchema)
    .array()
    .describe('Identifiers of the segments to link/unlink (environmentId and segmentKey)'),
  'filter?': type('string').describe(
    'Optional filter string to determine which resources should be linked. Resources only need to match either the filter or explicitly-listed keys to be linked (union).\nUses the same queryfilter syntax as the segments list endpoint.\n\nSupported filters for segments: query, tags, keys, excludedKeys, unbounded, external, view, type\n',
  ),
  'environmentId?': type('string').describe(
    'Required when using filter for segment resources. Specifies which environment to query for segments matching the filter.\nIgnored when only using explicit segmentIdentifiers (since each identifier contains its own environmentId).\n',
  ),
  'comment?': type('string').describe('Optional comment for the link/unlink operation'),
  '+': 'reject',
})

export type ViewLinkRequestSegmentIdentifiers = typeof ViewLinkRequestSegmentIdentifiersSchema.infer

export const ViewLinkRequestFilterSchema = type({
  filter: type('string').describe(
    'Filter string to match resources for linking. Uses the same syntax as list endpoints: flags use comma-separated field:value filters, segments use queryfilter syntax.\n\nSupported filters by resource type:\n- flags: query, tags, maintainerId, maintainerTeamKey, type, status, state, staleState, sdkAvailability, targeting, hasExperiment, hasDataExport, evaluated, creationDate, contextKindTargeted, contextKindsEvaluated, filterEnv, segmentTargeted, codeReferences.min, codeReferences.max, excludeSettings, releasePipeline, applicationEvaluated, purpose, guardedRollout, view, key, name, archived, followerId\n- segments (queryfilter): query, tags, keys, excludedKeys, unbounded, external, view, type\nSome filters are only available when the corresponding feature is enabled on your account.\n',
  ),
  'environmentId?': type('string').describe(
    'Required when using filter for segment resources. Specifies which environment to query for segments matching the filter.\nIgnored for flag resources (flags are global across environments).\n',
  ),
  'comment?': type('string').describe('Optional comment for the link/unlink operation'),
  '+': 'reject',
})

export type ViewLinkRequestFilter = typeof ViewLinkRequestFilterSchema.infer

export const ViewLinkRequestSchema = type(
  type(ViewLinkRequestKeysSchema).or(ViewLinkRequestSegmentIdentifiersSchema),
).or(ViewLinkRequestFilterSchema)

export type ViewLinkRequest = typeof ViewLinkRequestSchema.infer

export const FailedResourceLinkSchema = type({
  resourceKey: type('string').describe('The key of the resource that failed to link.'),
  'environmentId?': type('string').describe(
    'Environment ID of the resource (only present for segments)',
  ),
  resourceType: type("'flag' | 'segment' | 'aiConfig'").describe(
    'The type of the resource that failed to link.',
  ),
  errorMessage: type('string').describe('The reason why linking this resource failed.'),
})

export type FailedResourceLink = typeof FailedResourceLinkSchema.infer

export const LinkResourceSuccessResponseSchema = type({
  successCount: type('number.integer').describe('The number of resources successfully linked.'),
  failureCount: type('number.integer').describe('The number of resources that failed to link.'),
  'linkedResources?': ViewLinkedResourcesSchema,
  'failedResources?': type(FailedResourceLinkSchema)
    .array()
    .describe('Details of resources that failed to link.'),
})

export type LinkResourceSuccessResponse = typeof LinkResourceSuccessResponseSchema.infer

export const UnlinkResourceSuccessResponseSchema = type({
  successCount: type('number.integer').describe('The number of resources successfully unlinked.'),
  failureCount: type('number.integer').describe('The number of resources that failed to unlink.'),
  'failedResources?': type(FailedResourceLinkSchema)
    .array()
    .describe('Details of resources that failed to unlink.'),
})

export type UnlinkResourceSuccessResponse = typeof UnlinkResourceSuccessResponseSchema.infer

export const ReleaseTypeSchema = type("'progressive' | 'guarded'").describe(
  'Whether the release uses metric monitoring.',
)

export type ReleaseType = typeof ReleaseTypeSchema.infer

export const ReleaseStatusSchema = type(
  "'pending' | 'in_progress' | 'waiting' | 'completed' | 'reverted'",
).describe(
  'High-level status of an environment release or release phase.\n- `pending`: The release or phase has not started.\n- `in_progress`: The release or phase is progressing without requiring action.\n- `waiting`: The release is partially rolled out, but is paused and waiting for action from the user.\n- `completed`: The release or phase reached the target variation.\n- `reverted`: The release or phase returned to the original variation.\n',
)

export type ReleaseStatus = typeof ReleaseStatusSchema.infer

export const ReleaseStatusReasonSchema = type(
  "'waiting_regression_detected' | 'waiting_phase_ended' | 'completed_automatic' | 'completed_manual' | 'reverted_regression_detected' | 'reverted_manual' | 'reverted_discarded' | 'reverted_insufficient_data'",
).describe(
  'Additional detail for a `waiting`, `completed`, or `reverted` status.\nThe field may be absent for a `waiting` status when there is no\nspecific reason.\n`waiting_phase_ended` appears only on the release, never on a phase.\nIt means a phase of a multi-phase release with `advancementMode`\n`manual` ended and the release must be advanced to the next phase.\n`reverted_discarded` means the phase ended without a regression or a\nmember rolling it back. A running phase is discarded when the flag\nchanges underneath it, for example when the flag is turned off,\narchived, or deleted. A pending phase is discarded when the release\nends before it starts, either because an earlier phase reverted or\nbecause the release was stopped with a resolution that removes pending\nphases. A release reports `reverted_discarded` only when the last phase\nthat started was discarded.\n',
)

export type ReleaseStatusReason = typeof ReleaseStatusReasonSchema.infer

export const CleanupBehaviorSchema = type(
  "'remove_rules_and_update_default_rule' | 'leave_rules_in_place'",
).describe(
  "What happens to the release rules when the final phase completes,\neither on its own or because a stop rolls it forward while it's\nrunning:\n\n- `remove_rules_and_update_default_rule`: The release rules are\n  removed and the default rule serves the target variation.\n- `leave_rules_in_place`: The release rules stay and serve the\n  target variation.\n\nIn every other case, including a revert, it has no effect: release\nrules left on the flag keep serving the variation the release ended\non, ahead of rules added later without `beforeRuleId`.\n",
)

export type CleanupBehavior = typeof CleanupBehaviorSchema.infer

export const ReleaseHealthCheckKindSchema = type(
  "'flag_evaluations_any' | 'flag_evaluations_with_context' | 'metric_events_any' | 'metric_events_with_context'",
).describe(
  'A release health check:\n- `flag_evaluations_any`: The flag has recently been evaluated.\n- `flag_evaluations_with_context`: The flag has recently been\n  evaluated for contexts of the `randomizationUnit` kind.\n- `metric_events_any`: Guarded releases only. The metric has\n  received events.\n- `metric_events_with_context`: Guarded releases only. The metric\n  has received events for contexts of the `randomizationUnit` kind.\n',
)

export type ReleaseHealthCheckKind = typeof ReleaseHealthCheckKindSchema.infer

export const ReleaseHealthCheckFailureSchema = type({
  kind: ReleaseHealthCheckKindSchema,
  'metricKey?': type('string').describe('The metric key associated with a metric event check.'),
  message: type('string').describe('A description of the failed health check.'),
})

export type ReleaseHealthCheckFailure = typeof ReleaseHealthCheckFailureSchema.infer

export const StartEnvironmentReleaseBadRequestSchema = type({
  code: 'string',
  message: 'string',
  'failingChecks?': type(ReleaseHealthCheckFailureSchema)
    .array()
    .describe('Present when `code` is `health_checks_failed`.'),
})

export type StartEnvironmentReleaseBadRequest = typeof StartEnvironmentReleaseBadRequestSchema.infer

export const ReleaseStepSchema = type({
  stepIndex: type('number.integer >= 0').describe('Zero-based index of this step.'),
  allocation: type('number.integer >= 1 & number.integer <= 100000').describe(
    'Thousandths of a percent. `100000` is 100%, and `10000` is 10%.\nGuarded releases cannot exceed `50000`, preserving a control\ngroup.\n',
  ),
  durationMillis: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
  'startedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Start of the step in Unix milliseconds.'),
  'endedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('End of the step in Unix milliseconds.'),
}).describe("One step in a phase's rollout schedule.")

export type ReleaseStep = typeof ReleaseStepSchema.infer

export const ReleaseMetricStatusSchema = type("'ok' | 'regressed' | 'regression_dismissed'")

export type ReleaseMetricStatus = typeof ReleaseMetricStatusSchema.infer

export const EnvironmentReleasePhaseSchema = type({
  id: 'string.uuid',
  phaseIndex: type('number.integer >= 0').describe('Zero-based index of this phase.'),
  ruleId: type('string | null').describe(
    'ID of the flag rule for this phase. New public-API releases always\nhave a rule ID. `null` is retained only when reading a historical\nrelease that ran on the default rule.\n',
  ),
  'description?': type('string').describe(
    'The description of the flag rule when this release was created.\nOmitted for default-rule phases.\n',
  ),
  status: ReleaseStatusSchema,
  'statusReason?': ReleaseStatusReasonSchema,
  steps: type(ReleaseStepSchema).array(),
  'currentStepIndex?': type('number.integer >= 0').describe(
    'Zero-based index of the step the phase is on. Omitted until the\nfirst step starts. Once the phase completes or reverts, it stays at\nthe last step that started, unlike `currentPhaseIndex`, which\nbecomes `null` when the release reaches a terminal status.\n',
  ),
  'startedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Start of the phase in Unix milliseconds.'),
  'endedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('End of the phase in Unix milliseconds.'),
  metricStatuses: type({ '[string]': ReleaseMetricStatusSchema }).describe(
    "Per-phase metric status keyed by metric key. Empty for progressive\nreleases. Metric definitions and monitoring preferences live once\nin the parent release's `metrics` array.\n",
  ),
}).describe('One ordered phase of an environment release.')

export type EnvironmentReleasePhase = typeof EnvironmentReleasePhaseSchema.infer

export const EnvironmentReleasesAccessDeniedSchema = type({
  action: 'string',
  reason: AccessDeniedReasonSchema,
})

export type EnvironmentReleasesAccessDenied = typeof EnvironmentReleasesAccessDeniedSchema.infer

export const EnvironmentReleasesAccessAllowedRepSchema = type({
  action: 'string',
  reason: AccessAllowedReasonSchema,
})

export type EnvironmentReleasesAccessAllowedRep =
  typeof EnvironmentReleasesAccessAllowedRepSchema.infer

export const EnvironmentReleasesAccessSchema = type({
  denied: type(EnvironmentReleasesAccessDeniedSchema).array(),
  allowed: type(EnvironmentReleasesAccessAllowedRepSchema).array(),
})

export type EnvironmentReleasesAccess = typeof EnvironmentReleasesAccessSchema.infer

export const EnvironmentReleasesModificationSchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type EnvironmentReleasesModification = typeof EnvironmentReleasesModificationSchema.infer

export const EnvironmentReleasesMemberSummarySchema = type({
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  _id: type('string').describe("The member's ID"),
  'firstName?': type('string').describe("The member's first name"),
  'lastName?': type('string').describe("The member's last name"),
  role: type('string').describe(
    "The member's base role. If the member has no additional roles, this role will be in effect.",
  ),
  email: type('string').describe("The member's email address"),
})

export type EnvironmentReleasesMemberSummary = typeof EnvironmentReleasesMemberSummarySchema.infer

export const EnvironmentReleasesFilterSchema = type({
  type: type("'group' | 'contextAttribute' | 'eventProperty'").describe(
    'Filter type. One of [contextAttribute, eventProperty, group]',
  ),
  'attribute?': type('string').describe(
    'If not a group node, the context attribute name or event property name to filter on',
  ),
  op: 'string',
  values: type('unknown[]').describe(
    'The context attribute / event property values or group member nodes',
  ),
  'contextKind?': type('string').describe('For context attribute filters, the context kind.'),
  negate: type('boolean').describe(
    "If set, then take the inverse of the operator. 'in' becomes 'not in'.",
  ),
})

export type EnvironmentReleasesFilter = typeof EnvironmentReleasesFilterSchema.infer

export const EnvironmentReleasesMetricDenominatorRepSchema = type({
  'eventName?': type('string').describe('The warehouse event column for the denominator'),
  'isNumeric?': type('boolean').describe('Whether the denominator aggregates a numeric value'),
  'unitAggregationType?': type('string').describe(
    'How individual unit values are aggregated for the denominator',
  ),
  'unitAggregationField?': type('string').describe(
    'The column to count distinct values of; required when unitAggregationType is count_distinct',
  ),
  'valueColumn?': type('string').describe(
    'For a numeric denominator, the column holding the numeric value',
  ),
  'dataSource?': MetricDataSourceRefRepSchema,
  'filters?': EnvironmentReleasesFilterSchema,
  'windowStartOffset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Start of the measurement window in milliseconds'),
  'windowEndOffset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('End of the measurement window in milliseconds'),
  'winsorLowerPercentile?': type('number').describe(
    'Lower winsorization percentile in the open interval (0, 100)',
  ),
  'winsorUpperPercentile?': type('number').describe(
    'Upper winsorization percentile in the open interval (0, 100)',
  ),
  'winsorIncludeImputed?': type('boolean').describe(
    'When true, the percentile bound calculation includes imputed zeros',
  ),
})

export type EnvironmentReleasesMetricDenominatorRep =
  typeof EnvironmentReleasesMetricDenominatorRepSchema.infer

export const EnvironmentReleasesMetricListingRepSchema = type({
  'experimentCount?': type('number.integer').describe(
    'The number of experiments using this metric',
  ),
  'metricGroupCount?': type('number.integer').describe(
    'The number of metric groups using this metric',
  ),
  'guardedRolloutCount?': type('number.integer').describe(
    'The number of guarded rollouts using this metric',
  ),
  'releasePolicyCount?': type('number.integer').describe(
    'The number of release policies using this metric',
  ),
  'environmentReleasePlanCount?': type('number.integer').describe(
    'The number of environment release plans using this metric',
  ),
  'activeExperimentCount?': type('number.integer').describe(
    'The number of active experiments using this metric',
  ),
  'activeGuardedRolloutCount?': type('number.integer').describe(
    'The number of active guarded rollouts using this metric',
  ),
  _id: type('string').describe('The ID of this metric'),
  _versionId: type('string').describe('The version ID of the metric'),
  '_version?': type('number.integer').describe('Version of the metric'),
  key: type('string').describe('A unique key to reference the metric'),
  name: type('string').describe('A human-friendly name for the metric'),
  kind: type("'pageview' | 'click' | 'custom' | 'trace'").describe(
    'The kind of event the metric tracks',
  ),
  '_attachedFlagCount?': type('number.integer').describe(
    'The number of feature flags currently attached to this metric',
  ),
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  '_site?': LinkSchema,
  '_access?': EnvironmentReleasesAccessSchema,
  tags: type('string[]').describe('Tags for the metric'),
  _creationDate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'lastModified?': EnvironmentReleasesModificationSchema,
  'maintainerId?': type('string').describe('The ID of the member who maintains this metric'),
  '_maintainer?': EnvironmentReleasesMemberSummarySchema,
  'description?': type('string').describe('Description of the metric'),
  'category?': type('string').describe('The category of the metric'),
  'isNumeric?': type('boolean').describe(
    'For custom and trace metrics, whether to track numeric changes in value against a baseline (<code>true</code>) or to track a conversion when an end user takes an action (<code>false</code>).',
  ),
  'successCriteria?': type("'HigherThanBaseline' | 'LowerThanBaseline'").describe(
    'For custom and trace metrics, the success criteria',
  ),
  'unit?': type('string').describe('For numeric custom and trace metrics, the unit of measure'),
  'eventKey?': type('string').describe('For custom metrics, the event key to use in your code'),
  'randomizationUnits?': type('string[]').describe(
    'Deprecated, use <code>analysisUnits</code> instead.',
  ),
  'analysisUnits?': type('string[]').describe(
    'An array of analysis units allowed for this metric.',
  ),
  'filters?': EnvironmentReleasesFilterSchema,
  'unitAggregationType?': type("'average' | 'sum' | 'count_distinct'").describe(
    'The method by which multiple unit event values are aggregated',
  ),
  'analysisType?': type("'mean' | 'percentile'").describe('The method for analyzing metric events'),
  'percentileValue?': type('number.integer').describe(
    'The percentile for the analysis method. An integer denoting the target percentile between 0 and 100. Required when <code>analysisType</code> is <code>percentile</code>.',
  ),
  'eventDefault?': MetricEventDefaultRepSchema,
  dataSource: MetricDataSourceRefRepSchema,
  'lastSeen?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'archived?': type('boolean').describe('Whether the metric version is archived'),
  'archivedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'selector?': type('string').describe('For click metrics, the CSS selectors'),
  'urls?': type(UrlMatcherSchema).array(),
  'windowStartOffset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "Not yet implemented - The start of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
    ),
  'windowEndOffset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "Not yet implemented - The end of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
    ),
  'winsorLowerPercentile?': type('number').describe(
    'Lower winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, defines a two-sided clamp range. Otherwise lower-only winsorization.',
  ),
  'winsorUpperPercentile?': type('number').describe(
    'Upper winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, must be greater than winsorLowerPercentile.',
  ),
  'winsorIncludeImputed?': type('boolean').describe(
    "When true, the percentile bound calculation includes imputed zeros. Only meaningful when at least one bound is set and the metric includes units that didn't send events.",
  ),
  'traceQuery?': type('string').describe(
    'For trace metrics, the trace query to use for the metric.',
  ),
  'traceValueLocation?': type('string').describe(
    'For trace metrics, the location in the trace to use for numeric values.',
  ),
  'unitAggregationField?': type('string').describe(
    'For count_distinct metrics, the column to count distinct values of',
  ),
  'denominator?': EnvironmentReleasesMetricDenominatorRepSchema,
})

export type EnvironmentReleasesMetricListingRep =
  typeof EnvironmentReleasesMetricListingRepSchema.infer

export const ReleaseMetricSchema = type({
  metricKey: 'string',
  'metricVersionId?': 'string.uuid',
  autoRollback: type('boolean').describe('Whether a regression automatically reverts the release.'),
  'analysisUnit?': type('string').describe(
    "Key of the context kind this metric is analyzed on. It is the release's\nrandomization unit unless the metric uses a decoupled unit of analysis.\nOmitted on releases started before analysis units were recorded. Those\nmetrics are analyzed on the randomization unit.\n",
  ),
  'definition?': EnvironmentReleasesMetricListingRepSchema.describe(
    'Present only when the caller requests `expand=metrics` and the pinned\nmetric version still exists. A metric whose pinned version has been\ndeleted keeps its `metricKey` and `metricVersionId` but has no definition.\n',
  ),
}).describe('A metric shared by every phase of a guarded release.')

export type ReleaseMetric = typeof ReleaseMetricSchema.infer

export const EnvironmentReleaseAdvancementModeSchema = type("'manual' | 'automatic'").describe(
  "Whether a multi-phase release advances to the next phase automatically\nonce the current phase's steps complete, or waits for an explicit\nadvance. Has no effect on a single-phase release.\n",
)

export type EnvironmentReleaseAdvancementMode = typeof EnvironmentReleaseAdvancementModeSchema.infer

export const EnvironmentReleaseLinkSchema = type({ href: 'string', type: 'string' })

export type EnvironmentReleaseLink = typeof EnvironmentReleaseLinkSchema.infer

export const EnvironmentReleaseSchema = type({
  id: 'string.uuid',
  status: ReleaseStatusSchema,
  'statusReason?': ReleaseStatusReasonSchema,
  projectKey: 'string',
  environmentKey: 'string',
  flagKey: 'string',
  originalVariationId: type('string.uuid').describe(
    'ID of the variation the release started from.',
  ),
  originalVariationValue: type('unknown').describe(
    'The value of the variation. This may be a string, boolean, number, JSON object, or array.',
  ),
  targetVariationId: type('string.uuid').describe('ID of the variation being released.'),
  targetVariationValue: type('unknown').describe(
    'The value of the variation. This may be a string, boolean, number, JSON object, or array.',
  ),
  randomizationUnit: type('string').describe('Key of the context kind the release randomizes on.'),
  cleanupBehavior: CleanupBehaviorSchema,
  kind: ReleaseTypeSchema,
  metrics: type(ReleaseMetricSchema).array(),
  phases: type(type(EnvironmentReleasePhaseSchema).array()).and(type('unknown[] >= 1')),
  currentPhaseIndex: type('number.integer >= 0 | null').describe(
    'Zero-based index of the active phase. Null before the first phase, between phases, and after the release reaches a terminal status.',
  ),
  advancementMode: EnvironmentReleaseAdvancementModeSchema,
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Creation time in Unix milliseconds.'),
  'startedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Start of the first phase in Unix milliseconds. Absent until a phase has started.'),
  'endedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'End of the last started phase in Unix milliseconds. Present only after the release reaches a terminal status of `completed` or `reverted`.',
    ),
  '_links?': type({ '[string]': EnvironmentReleaseLinkSchema }),
}).describe(
  'A flag release in one environment, made up of one or more ordered\nphases. The top-level status is derived from the phases: it reflects\nthe active phase, reports `waiting` between successfully completed\nphases, and reports the terminal outcome of the release.\n',
)

export type EnvironmentRelease = typeof EnvironmentReleaseSchema.infer

export const EnvironmentReleaseClauseSchema = type({
  'contextKind?': type('string').describe(
    'Context kind the clause applies to. Omit for `segmentMatch`.',
  ),
  attribute: 'string',
  op: type('string').describe(
    'One of `in`, `endsWith`, `startsWith`, `matches`, `contains`,\n`lessThan`, `lessThanOrEqual`, `greaterThan`, `greaterThanOrEqual`,\n`before`, `after`, `segmentMatch`, `semVerEqual`, `semVerLessThan`,\n`semVerGreaterThan`.\n',
  ),
  values: type('unknown[]').describe(
    'JSON primitives only (strings, numbers, booleans); objects, arrays, and null are rejected.',
  ),
  'negate?': 'boolean',
}).describe('One targeting clause of a rule created for the release.')

export type EnvironmentReleaseClause = typeof EnvironmentReleaseClauseSchema.infer

export const EnvironmentReleaseStepInputSchema = type({
  allocation: type('number.integer >= 1 & number.integer <= 100000').describe(
    "Thousandths of a percent. `100000` is 100%, and `10000` is 10%.\nGuarded releases cannot exceed `50000`, preserving a control\ngroup. Each step's allocation must be greater than the previous\nstep's.\n\nIn a progressive release, an allocation of N% serves the target\nvariation to N% of the phase's contexts and the original\nvariation to the rest. In a guarded release, it serves the\ntarget variation to N%, the original variation to another N% as\nthe measured control group, and the original variation to the\nrest without measuring them.\n",
  ),
  durationMillis: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
}).describe("One step of a phase's rollout schedule.")

export type EnvironmentReleaseStepInput = typeof EnvironmentReleaseStepInputSchema.infer

export const EnvironmentReleaseMetricInputSchema = type({
  metricKey: 'string',
  'autoRollback?': type('boolean').describe(
    'Whether a regression on this metric automatically reverts the\nrelease. When `false`, a detected regression pauses the release\ninstead: it reports `waiting` with reason\n`waiting_regression_detected` and does not advance until the\nregression is dismissed or the release is stopped.\n',
  ),
  'analysisUnit?': type('string').describe(
    "Key of the context kind to analyze this metric on. Omit it to analyze\non the randomization unit. A value must differ from the randomization\nunit and be one of the metric's units. Percentile metrics, ratio\nmetrics, and metrics in a group cannot set it. The value cannot be\nchanged after the release starts.\n",
  ),
}).describe('A metric to monitor across every phase of a guarded release.')

export type EnvironmentReleaseMetricInput = typeof EnvironmentReleaseMetricInputSchema.infer

export const EnvironmentReleaseExistingRulePhaseInputSchema = type({
  ruleId: type('string').describe(
    'Existing rule to release on. The rule must already include the\n`kind` clause for `randomizationUnit` described in\n`startEnvironmentRelease`.\n',
  ),
  steps: type(type(EnvironmentReleaseStepInputSchema).array()).and(type('unknown[] >= 1')),
  '+': 'reject',
}).describe('A phase that releases on an existing rule. Allowed only on a single-phase release.')

export type EnvironmentReleaseExistingRulePhaseInput =
  typeof EnvironmentReleaseExistingRulePhaseInputSchema.infer

export const EnvironmentReleaseNewRulePhaseInputSchema = type({
  clauses: type(type(EnvironmentReleaseClauseSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'Clauses for a new rule. Must include the `kind` clause for\n`randomizationUnit` described in `startEnvironmentRelease`. A\nnew rule that exactly duplicates an existing rule on the flag\nreturns `400` with\n`new rule is exact duplicate of an existing rule at index <n>`.\n',
    ),
  'description?': type('string').describe(
    'Description for a new rule. Must differ from the description of\nevery other rule on the flag, including rules an earlier release\nleft in place, or the request returns `400` with\n`duplicate rule description not allowed`.\n',
  ),
  steps: type(type(EnvironmentReleaseStepInputSchema).array()).and(type('unknown[] >= 1')),
  '+': 'reject',
}).describe('A phase that creates a new rule.')

export type EnvironmentReleaseNewRulePhaseInput =
  typeof EnvironmentReleaseNewRulePhaseInputSchema.infer

export const EnvironmentReleasePhaseInputSchema = type(
  EnvironmentReleaseExistingRulePhaseInputSchema,
)
  .or(EnvironmentReleaseNewRulePhaseInputSchema)
  .describe('One phase of a release. Each phase creates a flag rule unless it sets `ruleId`.')

export type EnvironmentReleasePhaseInput = typeof EnvironmentReleasePhaseInputSchema.infer

export const StartEnvironmentReleaseRequestSchema = type({
  'beforeRuleId?': type('string').describe(
    'Insert the newly created rule or phase rules before this rule. If\nomitted, append them to the end of the rule list.\n',
  ),
  originalVariationId: type('string.uuid').describe(
    'ID of the variation the release starts from. The release\ngradually moves traffic from it to the target variation, and\nmoves traffic back to it if the release reverts.\n',
  ),
  targetVariationId: type('string.uuid').describe(
    'ID of the variation being released. The release gradually moves\ntraffic to it from the original variation, and moves traffic back\nto the original variation if the release reverts.\n',
  ),
  'releasePlanKey?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Key of an environment release plan in this environment. The plan\nsupplies `randomizationUnit`, `phases`, `metrics`, `advancementMode`,\nand `cleanupBehavior`, so omit them. Omit this field to configure\nthe release inline.\n',
    ),
  'randomizationUnit?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Key of an existing, non-archived context kind in the project that\nthe release randomizes on, such as `user`. Each phase\'s rule must\ninclude the clause `{"contextKind": "<unit>", "attribute": "kind",\n"op": "in", "values": ["<unit>"]}`. Required unless `releasePlanKey`\nis set.\n',
    ),
  'advancementMode?': EnvironmentReleaseAdvancementModeSchema.describe(
    'How the release moves between phases. Required when `phases` has\nmore than one entry; a single-phase release ignores it and may omit it.\nOmit when `releasePlanKey` is set.\n',
  ),
  'phases?': type(type(EnvironmentReleasePhaseInputSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('Ordered phases of the release. Required unless `releasePlanKey` is set.'),
  'metrics?': type(EnvironmentReleaseMetricInputSchema)
    .array()
    .describe(
      "Metrics shared by every phase. Omit or pass an empty array for a\nprogressive release. Metric groups cannot be listed inline; a\nrelease plan's metric groups expand into their member metrics at\nstart. Omit when `releasePlanKey` is set.\n",
    ),
  'bypassHealthChecks?': type(ReleaseHealthCheckKindSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Health check kinds that do not block this request. LaunchDarkly\nstill runs and enforces every health check kind not listed here.\n',
    ),
  'cleanupBehavior?': CleanupBehaviorSchema.describe(
    'What happens to the release rules after the release completes. Omit\nfor `leave_rules_in_place`. Omit when `releasePlanKey` is set.\n',
  ),
  'comment?': type('string').describe("Optional comment written to the flag's audit-log entry."),
})

export type StartEnvironmentReleaseRequest = typeof StartEnvironmentReleaseRequestSchema.infer

export const EnvironmentReleaseResolutionSchema = type(
  "'roll_forward_all_phases' | 'roll_forward_current_phase_and_remove_pending_phases' | 'roll_back_all_phases_and_remove_pending_phases' | 'roll_back_current_phase_and_remove_pending_phases'",
).describe(
  'How to resolve each phase of the release when you stop it:\n\n- `roll_forward_all_phases`: All phases serve the target variation.\n  Pending phases stay on the flag and are enabled.\n- `roll_forward_current_phase_and_remove_pending_phases`: Current and\n  completed phases serve the target variation. Pending phases are\n  removed.\n- `roll_back_all_phases_and_remove_pending_phases`: Current and\n  completed phases serve the original variation. Pending phases are\n  removed.\n- `roll_back_current_phase_and_remove_pending_phases`: The current\n  phase serves the original variation, and completed phases keep\n  serving the target variation. Pending phases are removed.\n\nFor a single-phase release there are no completed or pending phases,\nso the two roll-forward values are equivalent, as are the two roll-back\nvalues.\n\nThe `current_phase` values return `400` if the release is between\nphases. Use an `all_phases` value instead. A terminal release returns\n`200` unchanged for every resolution.\n',
)

export type EnvironmentReleaseResolution = typeof EnvironmentReleaseResolutionSchema.infer

export const StopEnvironmentReleaseRequestSchema = type({
  resolution: EnvironmentReleaseResolutionSchema,
  'comment?': type('string').describe("Optional comment written to the flag's audit-log entry."),
})

export type StopEnvironmentReleaseRequest = typeof StopEnvironmentReleaseRequestSchema.infer

export const EnvironmentReleaseCollectionSchema = type({
  items: type(EnvironmentReleaseSchema).array().describe('The releases on this page.'),
  totalCount: type('number.integer').describe(
    'The total number of releases that match the request, before `limit` and `offset` are applied.',
  ),
  '_links?': type({ '[string]': EnvironmentReleaseLinkSchema }).describe(
    'Links to this page (`self`), the flag (`parent`), and, where they apply, the `first`, `prev`, `next`, and `last` pages.',
  ),
}).describe('One page of environment releases for one flag in one environment, newest first.')

export type EnvironmentReleaseCollection = typeof EnvironmentReleaseCollectionSchema.infer

export const EnvironmentReleasePlanStepSchema = type({
  '_id?': type('string.uuid').describe("The step's server-generated identifier"),
  allocation: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 100000n || ctx.mustBe('at most 100000'))
    .describe('Traffic allocation in per-100k units (100000 = 100%)'),
  durationMillis: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('How long this step holds before the next one starts'),
})

export type EnvironmentReleasePlanStep = typeof EnvironmentReleasePlanStepSchema.infer

export const EnvironmentReleasePlanClauseSchema = type({
  '_id?': type('string.uuid').describe("The clause's server-generated identifier"),
  'contextKind?': type('string').describe('Context kind this clause applies to'),
  attribute: type('string').describe(
    'Context attribute to match on (may be empty for segmentMatch)',
  ),
  op: type(
    "'in' | 'endsWith' | 'startsWith' | 'matches' | 'contains' | 'lessThan' | 'lessThanOrEqual' | 'greaterThan' | 'greaterThanOrEqual' | 'before' | 'after' | 'semVerEqual' | 'semVerLessThan' | 'semVerGreaterThan' | 'segmentMatch'",
  ).describe('Clause operator'),
  values: type('unknown[]').describe(
    'Values to match against (strings, numbers, or booleans). Each string value can be at most 1,024 bytes when UTF-8 encoded, so a value with multibyte characters can be rejected even if it has fewer than 1,024 characters.',
  ),
  'negate?': type('boolean').describe('Whether to negate the clause'),
})

export type EnvironmentReleasePlanClause = typeof EnvironmentReleasePlanClauseSchema.infer

export const EnvironmentReleasePlanPhaseSchema = type({
  '_id?': type('string.uuid').describe("The phase's server-generated identifier"),
  'description?': type('string').describe('Human-readable description of this phase'),
  steps: type(type(EnvironmentReleasePlanStepSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('Ordered allocation increments within this phase'),
  'clauses?': type(EnvironmentReleasePlanClauseSchema)
    .array()
    .describe(
      'Targeting clauses scoping this phase\'s audience. Each phase\'s clauses must include the randomization unit clause {"contextKind": "<randomizationUnit>", "attribute": "kind", "op": "in", "values": ["<randomizationUnit>"]}, so the release only reaches contexts with that context kind. To release to every context of the randomization unit, provide exactly that clause.',
    ),
})

export type EnvironmentReleasePlanPhase = typeof EnvironmentReleasePlanPhaseSchema.infer

export const EnvironmentReleasePlanMetricSchema = type({
  isGroup: type('boolean').describe(
    'true if this key identifies a metric group, false if it identifies a single metric',
  ),
  'autoRollback?': type('boolean').describe(
    'Whether to automatically roll back the release if this metric/group regresses',
  ),
})

export type EnvironmentReleasePlanMetric = typeof EnvironmentReleasePlanMetricSchema.infer

export const EnvironmentReleasePlanProgressiveReleaseSchema = type({
  randomizationUnit: type('string').describe('Context kind used to bucket contexts for allocation'),
  'advancementMode?': type("'manual' | 'automatic'").describe(
    "Whether a release started from this plan advances to the next phase automatically once the current phase's steps complete, or waits for a user/API action",
  ),
  'cleanupBehavior?': type(
    "'remove_rules_and_update_default_rule' | 'leave_rules_in_place'",
  ).describe(
    "What happens to the flag's rules once a release started from this plan completes. Defaults to `remove_rules_and_update_default_rule`, which removes the release's targeting rules and updates the flag's default rule to serve the target variation; `leave_rules_in_place` leaves the targeting rules untouched.",
  ),
  phases: type(type(EnvironmentReleasePlanPhaseSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('Ordered list of phases this release plan configures'),
  'metrics?': type({ '[string]': EnvironmentReleasePlanMetricSchema }).describe(
    'Metrics/metric groups to monitor during rollout, keyed by metric/group key',
  ),
})

export type EnvironmentReleasePlanProgressiveRelease =
  typeof EnvironmentReleasePlanProgressiveReleaseSchema.infer

export const PostEnvironmentReleasePlanRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for this release plan'),
  key: type('string')
    .and(/^[a-zA-Z0-9][._\-a-zA-Z0-9]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      "Unique key identifying this release plan within the project. Immutable once created. Unique only among active (non-deleted) plans — a soft-deleted plan's key can be reused by a new plan.",
    ),
  'description?': type('string').describe(
    "Human-readable description of this release plan's purpose",
  ),
  'releaseMethod?': type("'progressive_release'").describe(
    'Discriminates which nested config object is required',
  ),
  progressiveRelease: EnvironmentReleasePlanProgressiveReleaseSchema,
})

export type PostEnvironmentReleasePlanRequest = typeof PostEnvironmentReleasePlanRequestSchema.infer

export const PutEnvironmentReleasePlanRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for this release plan'),
  'version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe(
      "Optional. The plan version this request was based on, from a previous read. Plans start at version 1. When present it must match the plan's current version — on mismatch the request is rejected with 409 and no changes are applied, so a stale copy can't silently overwrite a concurrent edit. When omitted, the plan's version is not checked.",
    ),
  'description?': type('string').describe(
    "Human-readable description of this release plan's purpose",
  ),
  'releaseMethod?': type("'progressive_release'").describe(
    'Discriminates which nested config object is required',
  ),
  progressiveRelease: EnvironmentReleasePlanProgressiveReleaseSchema,
})

export type PutEnvironmentReleasePlanRequest = typeof PutEnvironmentReleasePlanRequestSchema.infer

export const EnvironmentReleasePlanProgressiveReleaseRepSchema = type({
  'randomizationUnit?': type('string').describe(
    'Context kind used to bucket contexts for allocation. Required when you create or update a plan.',
  ),
  'advancementMode?': type("'manual' | 'automatic'").describe(
    "Whether a release started from this plan advances to the next phase automatically once the current phase's steps complete, or waits for a user/API action",
  ),
  'cleanupBehavior?': type(
    "'remove_rules_and_update_default_rule' | 'leave_rules_in_place'",
  ).describe(
    "What happens to the flag's rules once a release started from this plan completes. `remove_rules_and_update_default_rule` removes the release's targeting rules and updates the flag's default rule to serve the target variation; `leave_rules_in_place` leaves the targeting rules untouched.",
  ),
  phases: type(type(EnvironmentReleasePlanPhaseSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('Ordered list of phases this release plan configures'),
  'metrics?': type({ '[string]': EnvironmentReleasePlanMetricSchema }).describe(
    'Metrics/metric groups to monitor during rollout, keyed by metric/group key',
  ),
})

export type EnvironmentReleasePlanProgressiveReleaseRep =
  typeof EnvironmentReleasePlanProgressiveReleaseRepSchema.infer

export const EnvironmentReleasePlanSchema = type({
  _id: type('string.uuid').describe("The release plan's unique identifier"),
  key: type('string')
    .and(/^[a-zA-Z0-9][._\-a-zA-Z0-9]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Unique key identifying this release plan within the project'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for this release plan'),
  'description?': type('string').describe(
    "Human-readable description of this release plan's purpose",
  ),
  environmentKey: type('string').describe('The environment this release plan is scoped to'),
  releaseMethod: type("'progressive_release'").describe(
    'Discriminates which nested config object is present',
  ),
  version: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The release plan's version, starting at 1 and incremented on every update"),
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'updatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'default?': type('boolean').describe(
    "Whether this plan is the default for its environment. At most one active plan per environment is the default. Managed via the environment's default-release-plan sub-resource, not this request body.",
  ),
  progressiveRelease: EnvironmentReleasePlanProgressiveReleaseRepSchema,
})

export type EnvironmentReleasePlan = typeof EnvironmentReleasePlanSchema.infer

export const PutDefaultEnvironmentReleasePlanRequestSchema = type({
  key: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe("Key of the release plan to set as the environment's default"),
})

export type PutDefaultEnvironmentReleasePlanRequest =
  typeof PutDefaultEnvironmentReleasePlanRequestSchema.infer

export const EnvironmentReleasePlansLinkSchema = type({ 'href?': 'string', 'type?': 'string' })

export type EnvironmentReleasePlansLink = typeof EnvironmentReleasePlansLinkSchema.infer

export const EnvironmentReleasePlansPaginatedLinksSchema = type({
  'first?': EnvironmentReleasePlansLinkSchema,
  'last?': EnvironmentReleasePlansLinkSchema,
  'next?': EnvironmentReleasePlansLinkSchema,
  'prev?': EnvironmentReleasePlansLinkSchema,
  self: EnvironmentReleasePlansLinkSchema,
})

export type EnvironmentReleasePlansPaginatedLinks =
  typeof EnvironmentReleasePlansPaginatedLinksSchema.infer

export const EnvironmentReleasePlansSchema = type({
  '_links?': EnvironmentReleasePlansPaginatedLinksSchema,
  items: type(EnvironmentReleasePlanSchema)
    .array()
    .describe('One page of the listed release plans, ordered by creation time'),
  totalCount: type('number.integer').describe(
    'The total number of release plans in the listed scope, before pagination',
  ),
})

export type EnvironmentReleasePlans = typeof EnvironmentReleasePlansSchema.infer

export const FlagReleasePlansErrorSchema = type({
  message: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  code: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type FlagReleasePlansError = typeof FlagReleasePlansErrorSchema.infer

export const MaintainerResponseMemberSchema = type({
  kind: "'member'",
  'memberId?': 'string',
  'firstName?': 'string',
  'lastName?': 'string',
  'email?': type('string').describe("The member's email, used to show their avatar."),
})

export type MaintainerResponseMember = typeof MaintainerResponseMemberSchema.infer

export const MaintainerResponseTeamSchema = type({
  kind: "'team'",
  'key?': 'string',
  'name?': 'string',
})

export type MaintainerResponseTeam = typeof MaintainerResponseTeamSchema.infer

export const MaintainerResponseSchema = type(
  type(MaintainerResponseMemberSchema).and({ kind: "'member'" }),
)
  .or(type(MaintainerResponseTeamSchema).and({ kind: "'team'" }))
  .describe("The flag's maintainer, either a member or a team.")

export type MaintainerResponse = typeof MaintainerResponseSchema.infer

export const ExecutionModeSchema = type("'sequential' | 'parallel'").describe(
  '`sequential` releases environments in array order. `parallel` is not accepted on create or update; it is only returned for plans and releases created with it.',
)

export type ExecutionMode = typeof ExecutionModeSchema.infer

export const TriggerTypeSchema = type("'flag_eval' | 'webhook' | 'manual' | 'promotion'")

export type TriggerType = typeof TriggerTypeSchema.infer

export const MaintainerIdentifierMemberSchema = type({ kind: "'member'", memberId: 'string' })

export type MaintainerIdentifierMember = typeof MaintainerIdentifierMemberSchema.infer

export const MaintainerIdentifierTeamSchema = type({ kind: "'team'", teamKey: 'string' })

export type MaintainerIdentifierTeam = typeof MaintainerIdentifierTeamSchema.infer

export const MaintainerIdentifierSchema = type(
  type(MaintainerIdentifierMemberSchema).and({ kind: "'member'" }),
)
  .or(type(MaintainerIdentifierTeamSchema).and({ kind: "'team'" }))
  .describe('The maintainer to assign, either a member or a team.')

export type MaintainerIdentifier = typeof MaintainerIdentifierSchema.infer

export const FlagReleasePlanEnvironmentSchema = type({
  environmentKey: 'string',
  'environmentReleasePlanKey?': type('string').describe(
    'The environment release plan to run. Omitted for an immediate release.',
  ),
  'isImmediate?': 'boolean',
  triggerType: TriggerTypeSchema,
})

export type FlagReleasePlanEnvironment = typeof FlagReleasePlanEnvironmentSchema.infer

export const FlagReleasePlanSchema = type({
  key: 'string',
  _id: 'string.uuid',
  version: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: 'string',
  'description?': 'string',
  'maintainer?': MaintainerResponseSchema,
  'executionMode?': ExecutionModeSchema,
  'applicationKeys?': 'string[]',
  default: type('boolean').describe(
    "Whether this plan is the project's default. At most one active plan per project is the default.",
  ),
  environments: type(FlagReleasePlanEnvironmentSchema).array(),
})

export type FlagReleasePlan = typeof FlagReleasePlanSchema.infer

export const FlagReleasePlanRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
  ),
  'description?': 'string',
  'maintainer?': MaintainerIdentifierSchema,
  'executionMode?': ExecutionModeSchema,
  'applicationKeys?': 'string[]',
  'default?': type('boolean').describe(
    "Whether this plan is the project's default. At most one active plan per project is the default. On update, omitting it demotes the current default.",
  ),
  environments: type(FlagReleasePlanEnvironmentSchema).array(),
})

export type FlagReleasePlanRequest = typeof FlagReleasePlanRequestSchema.infer

export const CreateFlagReleasePlanRequestSchema = type(FlagReleasePlanRequestSchema).and(
  type({
    key: type('string')
      .and(/^[a-zA-Z0-9][._\-a-zA-Z0-9]*$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  }),
)

export type CreateFlagReleasePlanRequest = typeof CreateFlagReleasePlanRequestSchema.infer

export const PutFlagReleasePlanRequestSchema = type(FlagReleasePlanRequestSchema).and(
  type({
    'version?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .describe(
        "Optional. The plan version this request was based on, from a\nprevious read. Plans start at version 1. When present it must\nmatch the plan's current version — on mismatch the request is\nrejected with 409 and no changes are applied, so a stale copy\ncan't silently overwrite a concurrent edit. When omitted, the\nplan's version is not checked.\n",
      ),
  }),
)

export type PutFlagReleasePlanRequest = typeof PutFlagReleasePlanRequestSchema.infer

export const FlagReleasePlansLinkSchema = type({ 'href?': 'string', 'type?': 'string' })

export type FlagReleasePlansLink = typeof FlagReleasePlansLinkSchema.infer

export const FlagReleasePlansPaginatedLinksSchema = type({
  'first?': FlagReleasePlansLinkSchema,
  'last?': FlagReleasePlansLinkSchema,
  'next?': FlagReleasePlansLinkSchema,
  'prev?': FlagReleasePlansLinkSchema,
  self: FlagReleasePlansLinkSchema,
})

export type FlagReleasePlansPaginatedLinks = typeof FlagReleasePlansPaginatedLinksSchema.infer

export const ListFlagReleasePlansResponseSchema = type({
  items: type(FlagReleasePlanSchema).array(),
  totalCount: type('number.integer').describe(
    'The total number of flag release plans in the project, before pagination.',
  ),
  '_links?': FlagReleasePlansPaginatedLinksSchema,
})

export type ListFlagReleasePlansResponse = typeof ListFlagReleasePlansResponseSchema.infer

export const SegmentInstructionSchema = type('unknown').describe(
  'A segment semantic patch instruction, such as <code>{"kind": "addIncludedTargets", "contextKind": "user", "values": ["user-key"]}</code>. The <code>kind</code> and the other fields follow the instructions for updating a segment with a semantic patch.',
)

export type SegmentInstruction = typeof SegmentInstructionSchema.infer

export const PostSegmentScheduledChangeInputSchema = type({
  executionDate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'comment?': type('string').describe('Optional comment describing the scheduled change'),
  instructions: type(SegmentInstructionSchema)
    .array()
    .describe('The segment semantic patch instructions to apply on the execution date'),
})

export type PostSegmentScheduledChangeInput = typeof PostSegmentScheduledChangeInputSchema.infer

export const PatchSegmentScheduledChangeInputSchema = type({
  'executionDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'comment?': type('string').describe(
    'The new comment describing the scheduled change. Leave out to keep the current comment, or send an empty string to clear it.',
  ),
}).narrow((data) => Object.keys(data).length >= 1)

export type PatchSegmentScheduledChangeInput = typeof PatchSegmentScheduledChangeInputSchema.infer

export const SegmentScheduledChangesLinkSchema = type({ 'href?': 'string', 'type?': 'string' })

export type SegmentScheduledChangesLink = typeof SegmentScheduledChangesLinkSchema.infer

export const SegmentScheduledChangeStatusSchema = type(
  "'pending' | 'inFlight' | 'failed'",
).describe(
  'Where the scheduled change is in its lifecycle. `pending` means the execution date is still in the future; `inFlight` means the change is being applied; `failed` means the change could not be applied on its execution date. More values may be added, so treat an unrecognized value as a change that has not been applied yet.\n',
)

export type SegmentScheduledChangeStatus = typeof SegmentScheduledChangeStatusSchema.infer

export const SegmentScheduledChangeSchema = type({
  _links: type({ '[string]': SegmentScheduledChangesLinkSchema }).describe(
    'The location and content type of related resources',
  ),
  status: SegmentScheduledChangeStatusSchema,
  _id: type('string').describe('The ID of this scheduled change'),
  _creationDate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '_maintainerId?': type('string').describe('The ID of the member who scheduled the change'),
  '_maintainerServiceTokenId?': type('string').describe(
    'The ID of the service token that scheduled the change',
  ),
  executionDate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'comment?': type('string').describe('The comment describing the scheduled change'),
  instructions: type(SegmentInstructionSchema)
    .array()
    .describe('The segment semantic patch instructions to apply on the execution date'),
})

export type SegmentScheduledChange = typeof SegmentScheduledChangeSchema.infer

export const SegmentScheduledChangesSchema = type({
  _links: type({ '[string]': SegmentScheduledChangesLinkSchema }).describe(
    'The location and content type of related resources',
  ),
  items: type(SegmentScheduledChangeSchema)
    .array()
    .describe(
      "The segment's scheduled changes that have not been applied yet, plus any that failed to apply, soonest first",
    ),
})

export type SegmentScheduledChanges = typeof SegmentScheduledChangesSchema.infer

export const CreateIpAllowlistEntryRequestSchema = type({
  ipAddress: 'string',
  'description?': 'string',
})

export type CreateIpAllowlistEntryRequest = typeof CreateIpAllowlistEntryRequestSchema.infer

export const IpAllowlistEntryResponseSchema = type({
  _id: type('string.uuid').describe('Unique identifier for the allowlist entry'),
  ipAddress: type('string').describe('IP address or CIDR block'),
  'description?': 'string',
  '_createdByMemberId?': 'string',
  _createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  _updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type IpAllowlistEntryResponse = typeof IpAllowlistEntryResponseSchema.infer

export const IPAllowlistSelfLinkSchema = type({ self: CoreLinkSchema })

export type IPAllowlistSelfLink = typeof IPAllowlistSelfLinkSchema.infer

export const IpAllowlistResponseSchema = type({
  '_links?': IPAllowlistSelfLinkSchema,
  sessionAllowlistEnabled: 'boolean',
  apiTokenAllowlistEnabled: 'boolean',
  'totalCount?': type('number.integer').describe(
    'The total number of entries matching the query, before pagination.',
  ),
  entries: type(IpAllowlistEntryResponseSchema).array(),
})

export type IpAllowlistResponse = typeof IpAllowlistResponseSchema.infer

export const PatchIpAllowlistConfigRequestSchema = type({
  'sessionAllowlistEnabled?': type('boolean').describe('Enable or disable session allowlist'),
  'apiTokenAllowlistEnabled?': type('boolean').describe('Enable or disable API token allowlist'),
  '+': 'reject',
})

export type PatchIpAllowlistConfigRequest = typeof PatchIpAllowlistConfigRequestSchema.infer

export const PatchIpAllowlistEntryRequestSchema = type({ description: 'string' })

export type PatchIpAllowlistEntryRequest = typeof PatchIpAllowlistEntryRequestSchema.infer

export const ViewResourceSummarySchema = type({
  flagCount: type('number.integer').describe('The number of flags associated with the view.'),
  segmentCount: type('number.integer').describe('The number of segments associated with the view.'),
})

export type ViewResourceSummary = typeof ViewResourceSummarySchema.infer

export const ViewSummarySchema = type({
  '_links?': ParentAndSelfLinksSchema,
  key: type('string').describe('The key of the view.'),
  name: type('string').describe('The human-readable name of the view.'),
  resourceSummary: ViewResourceSummarySchema,
})

export type ViewSummary = typeof ViewSummarySchema.infer

export const SdkKeyKindSchema = type("'sdk' | 'mobile'").describe(
  'The kind of SDK key. Can be either "sdk" (server-side) or "mobile" (mobile).',
)

export type SdkKeyKind = typeof SdkKeyKindSchema.infer

export const SdkKeySchema = type({
  '_links?': ParentAndSelfLinksSchema,
  kind: SdkKeyKindSchema,
  key: type('string').describe(
    'The user-defined identifying key of the SDK key. This is used solely to identify an SDK key and is distinct from the value field, which is the actual SDK key value.',
  ),
  name: type('string').describe('The human-readable name of the SDK key.'),
  'description?': type('string').describe('The optional description of the SDK key.'),
  'expiry?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  value: type('string').describe(
    'The string value of the SDK key. Use this when configuring your SDK.',
  ),
  isDefault: type('boolean').describe(
    'Indicates if this SDK key is the system-defined default for the environment. There may also be an expiring default SDK key for the environment (not possible with mobile keys).',
  ),
  '_createdByMemberId?': type('string').describe(
    'The ID of the member who created the SDK key. This field is immutable.',
  ),
  _createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  _updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  _version: type('number.integer').describe('The auto-incremented version number of the SDK key.'),
})

export type SdkKey = typeof SdkKeySchema.infer

export const SdkKeyForPutSdkKeyViewsSchema = type(SdkKeySchema).and(
  type({
    'viewSummaries?': type(ViewSummarySchema)
      .array()
      .describe('Summaries of views associated with the SDK key.'),
  }),
)

export type SdkKeyForPutSdkKeyViews = typeof SdkKeyForPutSdkKeyViewsSchema.infer

export const SdkKeysEnvironmentSummarySchema = type({
  _links: type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  key: type('string').describe('A project-unique key for the environment'),
  name: type('string').describe('A human-friendly name for the environment'),
  color: type('string').describe('The color used to indicate this environment in the UI'),
})

export type SdkKeysEnvironmentSummary = typeof SdkKeysEnvironmentSummarySchema.infer

export const SdkKeyListItemSchema = type(SdkKeySchema).and(
  type({
    'environmentSummary?': SdkKeysEnvironmentSummarySchema,
    'viewSummaries?': type(ViewSummarySchema)
      .array()
      .describe('Summaries of views associated with the SDK key.'),
  }),
)

export type SdkKeyListItem = typeof SdkKeyListItemSchema.infer

export const SdkKeysSelfLinkSchema = type({ self: CoreLinkSchema })

export type SdkKeysSelfLink = typeof SdkKeysSelfLinkSchema.infer

export const SdkKeysSchema = type({
  '_links?': SdkKeysSelfLinkSchema,
  items: type(SdkKeyListItemSchema).array(),
  totalCount: type('number.integer').describe(
    'The total number of SDK keys matching the query, before pagination.',
  ),
})

export type SdkKeys = typeof SdkKeysSchema.infer

export const SdkKeysForGetSdkKeysSchema = type({
  '_links?': SdkKeysSelfLinkSchema,
  items: type(SdkKeySchema).array(),
  totalCount: type('number.integer').describe(
    'The total number of SDK keys matching the query, before pagination.',
  ),
})

export type SdkKeysForGetSdkKeys = typeof SdkKeysForGetSdkKeysSchema.infer

export const SdkKeyPostSchema = type({
  'kind?': type("'sdk' | 'mobile'").describe(
    'The kind of SDK key. Can be either "sdk" (server-side) or "mobile" (mobile). Defaults to "sdk" when not explicitly defined.',
  ),
  key: type('string').describe('The user-defined key of the SDK key.'),
  name: type('string').describe('The human-readable name of the SDK key.'),
  'description?': type('string').describe('The optional description of the SDK key.'),
  'expiry?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'viewKeys?': type('string[]').describe('List of view keys to associate with the SDK key.'),
})

export type SdkKeyPost = typeof SdkKeyPostSchema.infer

export const SdkKeyPatchSchema = type({
  'name?': type('string').describe('(Optional)The human-readable name of the SDK key.'),
  'description?': type('string').describe('(Optional) The description of the SDK key.'),
  'expiry?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type SdkKeyPatch = typeof SdkKeyPatchSchema.infer

export const SdkKeyViewsPutSchema = type({
  viewKeys: type('string[]').describe(
    'The complete target list of view keys to associate with this SDK key. An empty array removes all views from the SDK key.',
  ),
})

export type SdkKeyViewsPut = typeof SdkKeyViewsPutSchema.infer

export const ObservabilityAlertSourceSchema = type({
  type: "'observabilityAlert'",
  alertId: 'number.integer',
})

export type ObservabilityAlertSource = typeof ObservabilityAlertSourceSchema.infer

export const AdaptiveTriggerSourceSchema = ObservabilityAlertSourceSchema

export type AdaptiveTriggerSource = typeof AdaptiveTriggerSourceSchema.infer

export const ExperimentationLinkSchema = type({ 'href?': 'string', 'type?': 'string' })

export type ExperimentationLink = typeof ExperimentationLinkSchema.infer

export const AdaptiveTriggersPaginatedLinksSchema = type({
  'first?': ExperimentationLinkSchema,
  'last?': ExperimentationLinkSchema,
  'next?': ExperimentationLinkSchema,
  'prev?': ExperimentationLinkSchema,
  self: ExperimentationLinkSchema,
})

export type AdaptiveTriggersPaginatedLinks = typeof AdaptiveTriggersPaginatedLinksSchema.infer

export const AdaptiveTriggerResourceKindSchema = type("'flag' | 'ai-config'")

export type AdaptiveTriggerResourceKind = typeof AdaptiveTriggerResourceKindSchema.infer

export const AdaptiveTriggerInstructionSchema = type({
  kind: "'updateFallthroughVariationOrRollout' | 'updateRuleVariationOrRollout'",
  variationId: 'string.uuid',
  'ruleId?': type('string.uuid').describe(
    'The targeting rule this adaptive trigger acts on. Required for updateRuleVariationOrRollout instructions.',
  ),
})

export type AdaptiveTriggerInstruction = typeof AdaptiveTriggerInstructionSchema.infer

export const AdaptiveTriggerTaskSchema = type({
  instructions: type(type(AdaptiveTriggerInstructionSchema).array()).and(type('unknown[] >= 1')),
})

export type AdaptiveTriggerTask = typeof AdaptiveTriggerTaskSchema.infer

export const AdaptiveTriggerSchema = type({
  id: 'string.uuid',
  name: 'string',
  resourceKind: AdaptiveTriggerResourceKindSchema,
  resourceKey: 'string',
  enabled: 'boolean',
  triggerSource: ObservabilityAlertSourceSchema,
  task: AdaptiveTriggerTaskSchema,
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AdaptiveTrigger = typeof AdaptiveTriggerSchema.infer

export const AdaptiveTriggersSchema = type({
  '_links?': AdaptiveTriggersPaginatedLinksSchema,
  items: type(AdaptiveTriggerSchema).array(),
  totalCount: 'number.integer',
})

export type AdaptiveTriggers = typeof AdaptiveTriggersSchema.infer

export const CreateAdaptiveTriggerRequestSchema = type({
  name: 'string',
  resourceKind: AdaptiveTriggerResourceKindSchema,
  resourceKey: 'string',
  triggerSource: ObservabilityAlertSourceSchema,
  task: AdaptiveTriggerTaskSchema,
})

export type CreateAdaptiveTriggerRequest = typeof CreateAdaptiveTriggerRequestSchema.infer

export const UpdateAdaptiveTriggerRequestSchema = type({
  'name?': 'string',
  'task?': AdaptiveTriggerTaskSchema,
}).narrow((data) => Object.keys(data).length >= 1)

export type UpdateAdaptiveTriggerRequest = typeof UpdateAdaptiveTriggerRequestSchema.infer

export const DeploymentStatusSchema = type('string')

export type DeploymentStatus = typeof DeploymentStatusSchema.infer

export const DeploymentKindSchema = type('string')

export type DeploymentKind = typeof DeploymentKindSchema.infer

export const FlagReferenceRepSchema = type({
  projectKey: type('string').describe('The project key'),
  flagKey: type('string').describe('The flag key'),
  referencesAdded: type('number.integer').describe('The number of references added'),
  referencesRemoved: type('number.integer').describe('The number of references removed'),
})

export type FlagReferenceRep = typeof FlagReferenceRepSchema.infer

export const FlagReferenceCollectionRepSchema = type({
  totalCount: type('number.integer').describe('The total number of flag references'),
  items: type(FlagReferenceRepSchema).array().describe('A list of flag references'),
})

export type FlagReferenceCollectionRep = typeof FlagReferenceCollectionRepSchema.infer

export const PullRequestLeadTimeRepSchema = type({
  codingDurationMs: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The coding duration in milliseconds'),
  'reviewDurationMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The review duration in milliseconds'),
  'maxWaitDurationMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The max wait duration between merge time and deploy start time in milliseconds'),
  'avgWaitDurationMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The average wait duration between merge time and deploy start time in milliseconds'),
  'maxDeployDurationMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The max deploy duration in milliseconds'),
  'avgDeployDurationMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The average deploy duration in milliseconds'),
  'maxTotalLeadTimeMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The max total lead time in milliseconds'),
  'avgTotalLeadTimeMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The average total lead time in milliseconds'),
})

export type PullRequestLeadTimeRep = typeof PullRequestLeadTimeRepSchema.infer

export const LeadTimeStagesRepSchema = type({
  codingDurationMs: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The coding duration in milliseconds'),
  'reviewDurationMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The review duration in milliseconds'),
  'waitDurationMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The wait duration between merge time and deploy start time in milliseconds'),
  'deployDurationMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The deploy duration in milliseconds'),
  'totalLeadTimeMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total lead time in milliseconds'),
})

export type LeadTimeStagesRep = typeof LeadTimeStagesRepSchema.infer

export const DeploymentCollectionRepSchema = scope({
  LinkSchema: LinkSchema,
  UnixMillisSchema: UnixMillisSchema,
  DeploymentStatusSchema: DeploymentStatusSchema,
  DeploymentKindSchema: DeploymentKindSchema,
  FlagReferenceCollectionRepSchema: FlagReferenceCollectionRepSchema,
  LeadTimeStagesRepSchema: LeadTimeStagesRepSchema,
  PullRequestLeadTimeRepSchema: PullRequestLeadTimeRepSchema,
  PullRequestRepSchema: {
    id: ['string.uuid', '@', 'The pull request internal ID'],
    externalId: ['string', '@', 'The pull request number'],
    title: ['string', '@', 'The pull request title'],
    status: ['string', '@', 'The pull request status'],
    author: ['string', '@', 'The pull request author'],
    createTime: ['UnixMillisSchema', '@', 'The pull request create time'],
    'mergeTime?': ['UnixMillisSchema', '@', 'The pull request merge time'],
    'mergeCommitKey?': ['string', '@', 'The pull request merge commit key'],
    baseCommitKey: ['string', '@', 'The pull request base commit key'],
    headCommitKey: ['string', '@', 'The pull request head commit key'],
    filesChanged: ['number.integer', '@', 'The number of files changed'],
    linesAdded: ['number.integer', '@', 'The number of lines added'],
    linesDeleted: ['number.integer', '@', 'The number of lines deleted'],
    url: ['string', '@', 'The pull request URL'],
    'deployments?': [
      'DeploymentCollectionRepSchema',
      '@',
      'A list of deployments associated with the pull request',
    ],
    'flagReferences?': [
      'FlagReferenceCollectionRepSchema',
      '@',
      'A list of flag references associated with the pull request',
    ],
    'leadTime?': [
      'PullRequestLeadTimeRepSchema',
      '@',
      'The lead time for the pull request in a given environment',
    ],
  },
  PullRequestCollectionRepSchema: {
    totalCount: ['number.integer', '@', 'The total number of pull requests'],
    items: ['PullRequestRepSchema[]', '@', 'A list of pull requests'],
    '_links?': [
      { '[string]': 'LinkSchema' },
      '@',
      'The location and content type of related resources',
    ],
  },
  DeploymentRepSchema: {
    id: ['string.uuid', '@', 'The deployment ID'],
    applicationKey: ['string', '@', 'The application key'],
    applicationVersion: ['string', '@', 'The application version'],
    startedAt: ['UnixMillisSchema', '@', 'The time the deployment started'],
    'endedAt?': ['UnixMillisSchema', '@', 'The time the deployment ended'],
    'durationMs?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The duration of the deployment in milliseconds'),
    status: ['DeploymentStatusSchema', '@', 'The status of the deployment'],
    kind: ['DeploymentKindSchema', '@', 'The kind of deployment'],
    active: ['boolean', '@', 'Whether the deployment is active'],
    'metadata?': [{ '[string]': 'unknown' }, '@', 'The metadata associated with the deployment'],
    archived: ['boolean', '@', 'Whether the deployment is archived'],
    environmentKey: ['string', '@', 'The environment key'],
    numberOfContributors: ['number.integer', '@', 'The number of contributors'],
    numberOfPullRequests: ['number.integer', '@', 'The number of pull requests'],
    linesAdded: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The number of lines added'),
    linesDeleted: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The number of lines deleted'),
    leadTime: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The total lead time from first commit to deployment end in milliseconds'),
    'pullRequests?': [
      'PullRequestCollectionRepSchema',
      '@',
      'The pull requests contained in the deployment',
    ],
    'flagReferences?': [
      'FlagReferenceCollectionRepSchema',
      '@',
      'The flag references contained in the deployment',
    ],
    'leadTimeStages?': ['LeadTimeStagesRepSchema', '@', 'The lead time stages for the deployment'],
  },
  DeploymentCollectionRepSchema: {
    totalCount: ['number.integer', '@', 'The total number of deployments'],
    items: ['DeploymentRepSchema[]', '@', 'A list of deployments'],
    '_links?': [
      { '[string]': 'LinkSchema' },
      '@',
      'The location and content type of related resources',
    ],
  },
}).export().DeploymentCollectionRepSchema

export type DeploymentCollectionRep = typeof DeploymentCollectionRepSchema.infer

export const DeploymentRepSchema = scope({
  LinkSchema: LinkSchema,
  UnixMillisSchema: UnixMillisSchema,
  DeploymentStatusSchema: DeploymentStatusSchema,
  DeploymentKindSchema: DeploymentKindSchema,
  FlagReferenceCollectionRepSchema: FlagReferenceCollectionRepSchema,
  LeadTimeStagesRepSchema: LeadTimeStagesRepSchema,
  PullRequestLeadTimeRepSchema: PullRequestLeadTimeRepSchema,
  PullRequestRepSchema: {
    id: ['string.uuid', '@', 'The pull request internal ID'],
    externalId: ['string', '@', 'The pull request number'],
    title: ['string', '@', 'The pull request title'],
    status: ['string', '@', 'The pull request status'],
    author: ['string', '@', 'The pull request author'],
    createTime: ['UnixMillisSchema', '@', 'The pull request create time'],
    'mergeTime?': ['UnixMillisSchema', '@', 'The pull request merge time'],
    'mergeCommitKey?': ['string', '@', 'The pull request merge commit key'],
    baseCommitKey: ['string', '@', 'The pull request base commit key'],
    headCommitKey: ['string', '@', 'The pull request head commit key'],
    filesChanged: ['number.integer', '@', 'The number of files changed'],
    linesAdded: ['number.integer', '@', 'The number of lines added'],
    linesDeleted: ['number.integer', '@', 'The number of lines deleted'],
    url: ['string', '@', 'The pull request URL'],
    'deployments?': [
      'DeploymentCollectionRepSchema',
      '@',
      'A list of deployments associated with the pull request',
    ],
    'flagReferences?': [
      'FlagReferenceCollectionRepSchema',
      '@',
      'A list of flag references associated with the pull request',
    ],
    'leadTime?': [
      'PullRequestLeadTimeRepSchema',
      '@',
      'The lead time for the pull request in a given environment',
    ],
  },
  PullRequestCollectionRepSchema: {
    totalCount: ['number.integer', '@', 'The total number of pull requests'],
    items: ['PullRequestRepSchema[]', '@', 'A list of pull requests'],
    '_links?': [
      { '[string]': 'LinkSchema' },
      '@',
      'The location and content type of related resources',
    ],
  },
  DeploymentRepSchema: {
    id: ['string.uuid', '@', 'The deployment ID'],
    applicationKey: ['string', '@', 'The application key'],
    applicationVersion: ['string', '@', 'The application version'],
    startedAt: ['UnixMillisSchema', '@', 'The time the deployment started'],
    'endedAt?': ['UnixMillisSchema', '@', 'The time the deployment ended'],
    'durationMs?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The duration of the deployment in milliseconds'),
    status: ['DeploymentStatusSchema', '@', 'The status of the deployment'],
    kind: ['DeploymentKindSchema', '@', 'The kind of deployment'],
    active: ['boolean', '@', 'Whether the deployment is active'],
    'metadata?': [{ '[string]': 'unknown' }, '@', 'The metadata associated with the deployment'],
    archived: ['boolean', '@', 'Whether the deployment is archived'],
    environmentKey: ['string', '@', 'The environment key'],
    numberOfContributors: ['number.integer', '@', 'The number of contributors'],
    numberOfPullRequests: ['number.integer', '@', 'The number of pull requests'],
    linesAdded: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The number of lines added'),
    linesDeleted: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The number of lines deleted'),
    leadTime: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The total lead time from first commit to deployment end in milliseconds'),
    'pullRequests?': [
      'PullRequestCollectionRepSchema',
      '@',
      'The pull requests contained in the deployment',
    ],
    'flagReferences?': [
      'FlagReferenceCollectionRepSchema',
      '@',
      'The flag references contained in the deployment',
    ],
    'leadTimeStages?': ['LeadTimeStagesRepSchema', '@', 'The lead time stages for the deployment'],
  },
  DeploymentCollectionRepSchema: {
    totalCount: ['number.integer', '@', 'The total number of deployments'],
    items: ['DeploymentRepSchema[]', '@', 'A list of deployments'],
    '_links?': [
      { '[string]': 'LinkSchema' },
      '@',
      'The location and content type of related resources',
    ],
  },
}).export().DeploymentRepSchema

export type DeploymentRep = typeof DeploymentRepSchema.infer

export const PullRequestCollectionRepSchema = scope({
  LinkSchema: LinkSchema,
  UnixMillisSchema: UnixMillisSchema,
  DeploymentStatusSchema: DeploymentStatusSchema,
  DeploymentKindSchema: DeploymentKindSchema,
  FlagReferenceCollectionRepSchema: FlagReferenceCollectionRepSchema,
  LeadTimeStagesRepSchema: LeadTimeStagesRepSchema,
  PullRequestLeadTimeRepSchema: PullRequestLeadTimeRepSchema,
  PullRequestRepSchema: {
    id: ['string.uuid', '@', 'The pull request internal ID'],
    externalId: ['string', '@', 'The pull request number'],
    title: ['string', '@', 'The pull request title'],
    status: ['string', '@', 'The pull request status'],
    author: ['string', '@', 'The pull request author'],
    createTime: ['UnixMillisSchema', '@', 'The pull request create time'],
    'mergeTime?': ['UnixMillisSchema', '@', 'The pull request merge time'],
    'mergeCommitKey?': ['string', '@', 'The pull request merge commit key'],
    baseCommitKey: ['string', '@', 'The pull request base commit key'],
    headCommitKey: ['string', '@', 'The pull request head commit key'],
    filesChanged: ['number.integer', '@', 'The number of files changed'],
    linesAdded: ['number.integer', '@', 'The number of lines added'],
    linesDeleted: ['number.integer', '@', 'The number of lines deleted'],
    url: ['string', '@', 'The pull request URL'],
    'deployments?': [
      'DeploymentCollectionRepSchema',
      '@',
      'A list of deployments associated with the pull request',
    ],
    'flagReferences?': [
      'FlagReferenceCollectionRepSchema',
      '@',
      'A list of flag references associated with the pull request',
    ],
    'leadTime?': [
      'PullRequestLeadTimeRepSchema',
      '@',
      'The lead time for the pull request in a given environment',
    ],
  },
  PullRequestCollectionRepSchema: {
    totalCount: ['number.integer', '@', 'The total number of pull requests'],
    items: ['PullRequestRepSchema[]', '@', 'A list of pull requests'],
    '_links?': [
      { '[string]': 'LinkSchema' },
      '@',
      'The location and content type of related resources',
    ],
  },
  DeploymentRepSchema: {
    id: ['string.uuid', '@', 'The deployment ID'],
    applicationKey: ['string', '@', 'The application key'],
    applicationVersion: ['string', '@', 'The application version'],
    startedAt: ['UnixMillisSchema', '@', 'The time the deployment started'],
    'endedAt?': ['UnixMillisSchema', '@', 'The time the deployment ended'],
    'durationMs?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The duration of the deployment in milliseconds'),
    status: ['DeploymentStatusSchema', '@', 'The status of the deployment'],
    kind: ['DeploymentKindSchema', '@', 'The kind of deployment'],
    active: ['boolean', '@', 'Whether the deployment is active'],
    'metadata?': [{ '[string]': 'unknown' }, '@', 'The metadata associated with the deployment'],
    archived: ['boolean', '@', 'Whether the deployment is archived'],
    environmentKey: ['string', '@', 'The environment key'],
    numberOfContributors: ['number.integer', '@', 'The number of contributors'],
    numberOfPullRequests: ['number.integer', '@', 'The number of pull requests'],
    linesAdded: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The number of lines added'),
    linesDeleted: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The number of lines deleted'),
    leadTime: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The total lead time from first commit to deployment end in milliseconds'),
    'pullRequests?': [
      'PullRequestCollectionRepSchema',
      '@',
      'The pull requests contained in the deployment',
    ],
    'flagReferences?': [
      'FlagReferenceCollectionRepSchema',
      '@',
      'The flag references contained in the deployment',
    ],
    'leadTimeStages?': ['LeadTimeStagesRepSchema', '@', 'The lead time stages for the deployment'],
  },
  DeploymentCollectionRepSchema: {
    totalCount: ['number.integer', '@', 'The total number of deployments'],
    items: ['DeploymentRepSchema[]', '@', 'A list of deployments'],
    '_links?': [
      { '[string]': 'LinkSchema' },
      '@',
      'The location and content type of related resources',
    ],
  },
}).export().PullRequestCollectionRepSchema

export type PullRequestCollectionRep = typeof PullRequestCollectionRepSchema.infer

export const PullRequestRepSchema = scope({
  LinkSchema: LinkSchema,
  UnixMillisSchema: UnixMillisSchema,
  DeploymentStatusSchema: DeploymentStatusSchema,
  DeploymentKindSchema: DeploymentKindSchema,
  FlagReferenceCollectionRepSchema: FlagReferenceCollectionRepSchema,
  LeadTimeStagesRepSchema: LeadTimeStagesRepSchema,
  PullRequestLeadTimeRepSchema: PullRequestLeadTimeRepSchema,
  PullRequestRepSchema: {
    id: ['string.uuid', '@', 'The pull request internal ID'],
    externalId: ['string', '@', 'The pull request number'],
    title: ['string', '@', 'The pull request title'],
    status: ['string', '@', 'The pull request status'],
    author: ['string', '@', 'The pull request author'],
    createTime: ['UnixMillisSchema', '@', 'The pull request create time'],
    'mergeTime?': ['UnixMillisSchema', '@', 'The pull request merge time'],
    'mergeCommitKey?': ['string', '@', 'The pull request merge commit key'],
    baseCommitKey: ['string', '@', 'The pull request base commit key'],
    headCommitKey: ['string', '@', 'The pull request head commit key'],
    filesChanged: ['number.integer', '@', 'The number of files changed'],
    linesAdded: ['number.integer', '@', 'The number of lines added'],
    linesDeleted: ['number.integer', '@', 'The number of lines deleted'],
    url: ['string', '@', 'The pull request URL'],
    'deployments?': [
      'DeploymentCollectionRepSchema',
      '@',
      'A list of deployments associated with the pull request',
    ],
    'flagReferences?': [
      'FlagReferenceCollectionRepSchema',
      '@',
      'A list of flag references associated with the pull request',
    ],
    'leadTime?': [
      'PullRequestLeadTimeRepSchema',
      '@',
      'The lead time for the pull request in a given environment',
    ],
  },
  PullRequestCollectionRepSchema: {
    totalCount: ['number.integer', '@', 'The total number of pull requests'],
    items: ['PullRequestRepSchema[]', '@', 'A list of pull requests'],
    '_links?': [
      { '[string]': 'LinkSchema' },
      '@',
      'The location and content type of related resources',
    ],
  },
  DeploymentRepSchema: {
    id: ['string.uuid', '@', 'The deployment ID'],
    applicationKey: ['string', '@', 'The application key'],
    applicationVersion: ['string', '@', 'The application version'],
    startedAt: ['UnixMillisSchema', '@', 'The time the deployment started'],
    'endedAt?': ['UnixMillisSchema', '@', 'The time the deployment ended'],
    'durationMs?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The duration of the deployment in milliseconds'),
    status: ['DeploymentStatusSchema', '@', 'The status of the deployment'],
    kind: ['DeploymentKindSchema', '@', 'The kind of deployment'],
    active: ['boolean', '@', 'Whether the deployment is active'],
    'metadata?': [{ '[string]': 'unknown' }, '@', 'The metadata associated with the deployment'],
    archived: ['boolean', '@', 'Whether the deployment is archived'],
    environmentKey: ['string', '@', 'The environment key'],
    numberOfContributors: ['number.integer', '@', 'The number of contributors'],
    numberOfPullRequests: ['number.integer', '@', 'The number of pull requests'],
    linesAdded: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The number of lines added'),
    linesDeleted: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The number of lines deleted'),
    leadTime: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The total lead time from first commit to deployment end in milliseconds'),
    'pullRequests?': [
      'PullRequestCollectionRepSchema',
      '@',
      'The pull requests contained in the deployment',
    ],
    'flagReferences?': [
      'FlagReferenceCollectionRepSchema',
      '@',
      'The flag references contained in the deployment',
    ],
    'leadTimeStages?': ['LeadTimeStagesRepSchema', '@', 'The lead time stages for the deployment'],
  },
  DeploymentCollectionRepSchema: {
    totalCount: ['number.integer', '@', 'The total number of deployments'],
    items: ['DeploymentRepSchema[]', '@', 'A list of deployments'],
    '_links?': [
      { '[string]': 'LinkSchema' },
      '@',
      'The location and content type of related resources',
    ],
  },
}).export().PullRequestRepSchema

export type PullRequestRep = typeof PullRequestRepSchema.infer

export const VariationEvalSummarySchema = type({
  'value?': type('unknown').describe('The variation value'),
  'before?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of evaluations in the ten minutes before the flag event'),
  'after?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of evaluations in the ten minutes after the flag event'),
})

export type VariationEvalSummary = typeof VariationEvalSummarySchema.infer

export const EvaluationsSummarySchema = type({
  'variations?': type(VariationEvalSummarySchema)
    .array()
    .describe('A list of variation evaluations'),
})

export type EvaluationsSummary = typeof EvaluationsSummarySchema.infer

export const EventTypeSchema = type('string')

export type EventType = typeof EventTypeSchema.infer

export const FailureReasonRepSchema = type({
  attribute: type('string').describe('The attribute that failed validation'),
  reason: type('string').describe('The reason the attribute failed validation'),
})

export type FailureReasonRep = typeof FailureReasonRepSchema.infer

export const FlagEventMemberRepSchema = type({
  id: type('string').describe('The member ID'),
  email: type('string').describe('The member email'),
  firstName: type('string').describe('The member first name'),
  lastName: type('string').describe('The member last name'),
})

export type FlagEventMemberRep = typeof FlagEventMemberRepSchema.infer

export const ImpactReasonSchema = type('string')

export type ImpactReason = typeof ImpactReasonSchema.infer

export const FlagEventImpactRepSchema = type({
  'size?': type("'none' | 'small' | 'medium' | 'large'").describe(
    'The size of the flag event impact. Sizes are defined as: none (0%), small (0-20%), medium (20-80%), large (>80%)',
  ),
  'percentage?': type('number').describe('The percentage of the flag event impact'),
  'reason?': ImpactReasonSchema.describe('The reason for the flag event impact'),
  'evaluationsSummary?': EvaluationsSummarySchema.describe(
    'A summary of the change in variation evaluations after the flag event',
  ),
})

export type FlagEventImpactRep = typeof FlagEventImpactRepSchema.infer

export const IterationStatusSchema = type('string')

export type IterationStatus = typeof IterationStatusSchema.infer

export const FlagEventExperimentIterationSchema = type({
  id: type('string').describe('The experiment iteration ID'),
  status: IterationStatusSchema.describe('The experiment iteration status'),
  startedAt: UnixMillisSchema.describe('Timestamp of when the iteration started'),
  'endedAt?': UnixMillisSchema.describe('Timestamp of when the iteration ended'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type FlagEventExperimentIteration = typeof FlagEventExperimentIterationSchema.infer

export const FlagEventExperimentSchema = type({
  key: type('string').describe('The experiment key'),
  name: type('string').describe('The experiment name'),
  iteration: FlagEventExperimentIterationSchema.describe('The experiment iteration'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type FlagEventExperiment = typeof FlagEventExperimentSchema.infer

export const FlagEventExperimentCollectionSchema = type({
  totalCount: type('number.integer').describe('The total number of experiments'),
  items: type(FlagEventExperimentSchema).array().describe('A list of experiments'),
})

export type FlagEventExperimentCollection = typeof FlagEventExperimentCollectionSchema.infer

export const FlagEventRepSchema = type({
  id: type('string.uuid').describe('The flag event ID'),
  projectId: type('string').describe('The project ID'),
  projectKey: type('string').describe('The project key'),
  'environmentId?': type('string').describe('The environment ID'),
  'environmentKey?': type('string').describe('The environment key'),
  flagKey: type('string').describe('The flag key'),
  eventType: EventTypeSchema.describe('The event type'),
  eventTime: UnixMillisSchema.describe('A Unix timestamp in milliseconds'),
  description: type('string').describe('The event description'),
  'auditLogEntryId?': type('string').describe('The audit log entry ID'),
  'member?': FlagEventMemberRepSchema.describe('The member data'),
  'actions?': type('string[]').describe('The resource actions'),
  impact: FlagEventImpactRepSchema.describe('The flag event evaluation impact'),
  'experiments?': FlagEventExperimentCollectionSchema.describe(
    'A list of experiment iterations related to the flag event',
  ),
})

export type FlagEventRep = typeof FlagEventRepSchema.infer

export const FlagEventCollectionRepSchema = type({
  totalCount: type('number.integer').describe('The total number of flag events'),
  items: type(FlagEventRepSchema).array().describe('A list of flag events'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type FlagEventCollectionRep = typeof FlagEventCollectionRepSchema.infer

export const InsightsMetricScoreIndicatorSchema = type('string')

export type InsightsMetricScoreIndicator = typeof InsightsMetricScoreIndicatorSchema.infer

export const InsightsMetricIndicatorRangeSchema = type({
  min: type('number.integer').describe('The minimum value for the indicator range'),
  max: type('number.integer').describe('The maximum value for the indicator range'),
})

export type InsightsMetricIndicatorRange = typeof InsightsMetricIndicatorRangeSchema.infer

export const InsightsMetricScoreSchema = scope({
  InsightsMetricScoreIndicatorSchema: InsightsMetricScoreIndicatorSchema,
  InsightsMetricIndicatorRangeSchema: InsightsMetricIndicatorRangeSchema,
  InsightsMetricScoreSchema: {
    score: ['number.integer', '@', 'The score for the metric'],
    'aggregateOf?': [
      'string[]',
      '@',
      'The keys of the metrics that were aggregated to calculate this score',
    ],
    'diffVsLastPeriod?': 'number.integer',
    indicator: ['InsightsMetricScoreIndicatorSchema', '@', 'The indicator for the score'],
    indicatorRange: [
      'InsightsMetricIndicatorRangeSchema',
      '@',
      'The indicator range for the score',
    ],
    'lastPeriod?': [
      'InsightsMetricScoreSchema',
      '@',
      'The score for the metric in the last period',
    ],
  },
}).export().InsightsMetricScoreSchema

export type InsightsMetricScore = typeof InsightsMetricScoreSchema.infer

export const InsightGroupScoresSchema = type({
  overall: InsightsMetricScoreSchema.describe('The overall score for the insight group'),
  deploymentFrequency: InsightsMetricScoreSchema.describe(
    'The deployment frequency score for the insight group',
  ),
  deploymentFailureRate: InsightsMetricScoreSchema.describe(
    'The deployment failure rate score for the insight group',
  ),
  leadTime: InsightsMetricScoreSchema.describe('The lead time score for the insight group'),
  impactSize: InsightsMetricScoreSchema.describe('The impact size score for the insight group'),
  experimentationCoverage: InsightsMetricScoreSchema.describe(
    'The Experimentation coverage score for the insight group',
  ),
  flagHealth: InsightsMetricScoreSchema.describe('The flag health score for the insight group'),
  velocity: InsightsMetricScoreSchema.describe('The velocity score for the insight group'),
  risk: InsightsMetricScoreSchema.describe('The risk score for the insight group'),
  efficiency: InsightsMetricScoreSchema.describe('The efficiency score for the insight group'),
  'creationRatio?': InsightsMetricScoreSchema.describe(
    'The creation ratio score for the insight group',
  ),
})

export type InsightGroupScores = typeof InsightGroupScoresSchema.infer

export const InsightPeriodSchema = type({
  startTime: UnixMillisSchema.describe('The start time of the period'),
  endTime: UnixMillisSchema.describe('The end time of the period'),
})

export type InsightPeriod = typeof InsightPeriodSchema.infer

export const InsightGroupCollectionScoreMetadataSchema = type({
  period: InsightPeriodSchema.describe('The time period for the score calculations'),
  lastPeriod: InsightPeriodSchema.describe(
    'The time period for the score calculations in the last period',
  ),
})

export type InsightGroupCollectionScoreMetadata =
  typeof InsightGroupCollectionScoreMetadataSchema.infer

export const InsightGroupSchema = type({
  'environment?': EnvironmentSchema.describe('Expanded details about the environment'),
  'scores?': InsightGroupScoresSchema.describe('The scores for the insight group'),
  'scoreMetadata?': InsightGroupCollectionScoreMetadataSchema.describe(
    'Metadata about the insight scores, when expanded',
  ),
  key: type('string').describe('The insight group key'),
  name: type('string').describe('The insight group name'),
  projectKey: type('string').describe('The project key'),
  environmentKey: type('string').describe('The environment key'),
  'applicationKeys?': type('string[]').describe('The application keys'),
  createdAt: UnixMillisSchema.describe('The time the insight group was created'),
})

export type InsightGroup = typeof InsightGroupSchema.infer

export const InsightGroupsCountByIndicatorSchema = type({
  excellent: type('number.integer').describe(
    'The number of insight groups with an excellent indicator',
  ),
  good: type('number.integer').describe('The number of insight groups with a good indicator'),
  fair: type('number.integer').describe('The number of insight groups with a fair indicator'),
  needsAttention: type('number.integer').describe(
    'The number of insight groups with a needs attention indicator',
  ),
  notCalculated: type('number.integer').describe(
    'The number of insight groups with a not calculated indicator',
  ),
  unknown: type('number.integer').describe(
    'The number of insight groups with an unknown indicator',
  ),
  total: type('number.integer').describe('The total number of insight groups'),
})

export type InsightGroupsCountByIndicator = typeof InsightGroupsCountByIndicatorSchema.infer

export const InsightGroupCollectionMetadataSchema = type({
  countByIndicator: InsightGroupsCountByIndicatorSchema,
})

export type InsightGroupCollectionMetadata = typeof InsightGroupCollectionMetadataSchema.infer

export const InsightGroupCollectionSchema = type({
  totalCount: type('number.integer').describe('The total number of insight groups'),
  items: type(InsightGroupSchema).array().describe('A list of insight groups'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
  'metadata?': InsightGroupCollectionMetadataSchema.describe('Metadata about the insight groups'),
  'scoreMetadata?': InsightGroupCollectionScoreMetadataSchema.describe(
    'Metadata about the insight scores, when expanded',
  ),
})

export type InsightGroupCollection = typeof InsightGroupCollectionSchema.infer

export const InsightScoresSchema = type({
  period: InsightPeriodSchema.describe('The time period for the scores'),
  lastPeriod: InsightPeriodSchema.describe('The time period for the scores in the last period'),
  scores: InsightGroupScoresSchema.describe('The scores for the insight groups'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type InsightScores = typeof InsightScoresSchema.infer

export const InsightsChartMetadataCustomValuesSchema = type({ '[string]': 'unknown' })

export type InsightsChartMetadataCustomValues = typeof InsightsChartMetadataCustomValuesSchema.infer

export const InsightsMetricTierDefinitionSchema = type({
  indicator: type('string').describe('Metric indicator tier'),
  description: type('string').describe('Metric indicator description'),
})

export type InsightsMetricTierDefinition = typeof InsightsMetricTierDefinitionSchema.infer

export const InsightsChartMetricSchema = type({
  indicator: type('string').describe('Metric indicator tier'),
  value: type('number').describe('Metric value'),
  unit: type('string').describe('Metric unit'),
  modifier: type('string').describe('Metric modifier'),
  tiers: type(InsightsMetricTierDefinitionSchema).array().describe('Metric indicator tiers'),
})

export type InsightsChartMetric = typeof InsightsChartMetricSchema.infer

export const InsightsChartMetricsSchema = type({ '[string]': InsightsChartMetricSchema })

export type InsightsChartMetrics = typeof InsightsChartMetricsSchema.infer

export const InsightsChartSeriesMetadataAxisSchema = type({
  unit: type('string').describe('Unit of the axis'),
})

export type InsightsChartSeriesMetadataAxis = typeof InsightsChartSeriesMetadataAxisSchema.infer

export const InsightsChartMetadataSchema = type({
  summary: InsightsChartMetadataCustomValuesSchema.describe('Metadata values'),
  'name?': type('string').describe('Name of the chart'),
  'metrics?': InsightsChartMetricsSchema.describe(
    'Metrics for the given chart data, included when expanded',
  ),
  xAxis: InsightsChartSeriesMetadataAxisSchema.describe('X-axis metadata'),
  yAxis: InsightsChartSeriesMetadataAxisSchema.describe('Y-axis metadata'),
})

export type InsightsChartMetadata = typeof InsightsChartMetadataSchema.infer

export const InsightsChartBoundsSchema = type({
  name: type('string').describe('Name of the bound'),
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Value of the bound'),
})

export type InsightsChartBounds = typeof InsightsChartBoundsSchema.infer

export const InsightsChartSeriesMetadataSchema = type({
  name: type('string').describe('Name of the series'),
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Aggregate count of the series values'),
  'bounds?': type(InsightsChartBoundsSchema).array().describe('Bounds for the series data'),
})

export type InsightsChartSeriesMetadata = typeof InsightsChartSeriesMetadataSchema.infer

export const InsightsChartSeriesDataPointSchema = type({
  x: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('X-axis value'),
  y: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Y-axis value'),
  'values?': type({ '[string]': 'unknown' }).describe('Additional values for the data point'),
})

export type InsightsChartSeriesDataPoint = typeof InsightsChartSeriesDataPointSchema.infer

export const InsightsChartSeriesSchema = type({
  metadata: InsightsChartSeriesMetadataSchema.describe('Metadata for the series'),
  data: type(InsightsChartSeriesDataPointSchema).array().describe('Data points for the series'),
})

export type InsightsChartSeries = typeof InsightsChartSeriesSchema.infer

export const InsightsChartSchema = type({
  metadata: InsightsChartMetadataSchema.describe('Metadata for the chart'),
  series: type(InsightsChartSeriesSchema).array().describe('Series data for the chart'),
})

export type InsightsChart = typeof InsightsChartSchema.infer

export const ProjectSummaryCollectionSchema = type({
  totalCount: 'number.integer',
  items: type(ProjectSummarySchema).array(),
  '_links?': type({ '[string]': LinkSchema }),
})

export type ProjectSummaryCollection = typeof ProjectSummaryCollectionSchema.infer

export const InsightsRepositorySchema = type({
  _id: type('string.uuid').describe('The repository ID'),
  version: type('number.integer').describe('The repository version'),
  key: type('string').describe('The repository key'),
  type: type('string').describe('The repository type'),
  url: type('string').describe('The repository URL'),
  mainBranch: type('string').describe('The repository main branch'),
  'projects?': ProjectSummaryCollectionSchema,
})

export type InsightsRepository = typeof InsightsRepositorySchema.infer

export const InsightsRepositoryCollectionSchema = type({
  totalCount: type('number.integer').describe('Total number of repositories'),
  items: type(InsightsRepositorySchema).array().describe('List of repositories'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type InsightsRepositoryCollection = typeof InsightsRepositoryCollectionSchema.infer

export const InsightsRepositoryProjectSchema = type({
  repositoryKey: type('string').describe('The repository key'),
  projectKey: type('string').describe('The project key'),
})

export type InsightsRepositoryProject = typeof InsightsRepositoryProjectSchema.infer

export const InsightsRepositoryProjectCollectionSchema = type({
  totalCount: type('number.integer').describe('Total number of repository project associations'),
  items: type(InsightsRepositoryProjectSchema)
    .array()
    .describe('List of repository project associations'),
  '_links?': type({ '[string]': LinkSchema }).describe(
    'The location and content type of related resources',
  ),
})

export type InsightsRepositoryProjectCollection =
  typeof InsightsRepositoryProjectCollectionSchema.infer

export const InsightsRepositoryProjectMappingsSchema = type({
  mappings: type(InsightsRepositoryProjectSchema).array(),
})

export type InsightsRepositoryProjectMappings = typeof InsightsRepositoryProjectMappingsSchema.infer

export const PostDeploymentEventInputSchema = type({
  projectKey: type('string').describe('The project key'),
  environmentKey: type('string').describe('The environment key'),
  applicationKey: type('string').describe(
    'The application key. This defines the granularity at which you want to view your insights metrics. Typically it is the name of one of the GitHub repositories that you use in this project.<br/><br/>LaunchDarkly automatically creates a new application each time you send a unique application key.',
  ),
  'applicationName?': type('string').describe(
    'The application name. This defines how the application is displayed',
  ),
  'applicationKind?': type("'server' | 'browser' | 'mobile'").describe(
    'The kind of application. Default: <code>server</code>',
  ),
  version: type('string').describe(
    'The application version. You can set the application version to any string that includes only letters, numbers, periods (<code>.</code>), hyphens (<code>-</code>), or underscores (<code>_</code>).<br/><br/>We recommend setting the application version to at least the first seven characters of the SHA or to the tag of the GitHub commit for this deployment.',
  ),
  'versionName?': type('string').describe(
    'The version name. This defines how the version is displayed',
  ),
  eventType: type("'started' | 'failed' | 'finished' | 'custom'").describe('The event type'),
  'eventTime?': UnixMillisSchema.describe(
    'The time, in Unix milliseconds, when the event occurred. If not included, the time will default to when the event is processed and stored in LaunchDarkly.',
  ),
  'eventMetadata?': type({ '[string]': 'unknown' }).describe(
    'A JSON object containing metadata about the event',
  ),
  'deploymentMetadata?': type({ '[string]': 'unknown' }).describe(
    'A JSON object containing metadata about the deployment',
  ),
})

export type PostDeploymentEventInput = typeof PostDeploymentEventInputSchema.infer

export const PostInsightGroupParamsSchema = type({
  name: type('string').describe('The name of the insight group'),
  key: type('string').describe('The key of the insight group'),
  projectKey: type('string').describe('The projectKey to be associated with the insight group'),
  environmentKey: type('string').describe(
    'The environmentKey to be associated with the insight group',
  ),
  'applicationKeys?': type('string[]').describe(
    'The application keys to associate with the insight group. If not provided, the insight group will include data from all applications.',
  ),
})

export type PostInsightGroupParams = typeof PostInsightGroupParamsSchema.infer

export const ValidationFailedErrorRepSchema = type({
  code: type('string').describe('Specific error code encountered'),
  message: type('string').describe('Description of the error'),
  errors: type(FailureReasonRepSchema).array().describe('List of validation errors'),
})

export type ValidationFailedErrorRep = typeof ValidationFailedErrorRepSchema.infer

export const ApiKeySecurityScheme = { type: 'apiKey', in: 'header', name: 'Authorization' }

export const CreateAnnouncementBodyRequestBody = {
  content: { 'application/json': { schema: CreateAnnouncementBodySchema } },
  description: 'Announcement request body',
  required: true,
}
export const UpdateAnnouncementBodyRequestBody = {
  content: { 'application/json': { schema: AnnouncementJSONPatchSchema } },
  description: 'Update announcement request body',
  required: true,
}

export const getApiV2Handler = defineHandler({
  response: { '~standard': RootResponseSchema['~standard'] },
})

export const getApiV2AccountRelayAutoConfigsHandler = defineHandler({
  response: { '~standard': RelayAutoConfigCollectionRepSchema['~standard'] },
})

export const postApiV2AccountRelayAutoConfigsHandler = defineHandler({
  json: { '~standard': RelayAutoConfigPostSchema['~standard'] },
  response: { '~standard': RelayAutoConfigRepSchema['~standard'] },
})

export const getApiV2AccountRelayAutoConfigsIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The relay auto config id') })['~standard'],
  },
  response: { '~standard': RelayAutoConfigRepSchema['~standard'] },
})

export const deleteApiV2AccountRelayAutoConfigsIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The relay auto config id') })['~standard'],
  },
})

export const patchApiV2AccountRelayAutoConfigsIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The relay auto config id') })['~standard'],
  },
  json: { '~standard': PatchWithCommentSchema['~standard'] },
  response: { '~standard': RelayAutoConfigRepSchema['~standard'] },
})

export const postApiV2AccountRelayAutoConfigsIdResetHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The Relay Proxy configuration ID') })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'expiry?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'An expiration time for the old Relay Proxy configuration key, expressed as a Unix epoch time in milliseconds. By default, the Relay Proxy configuration will expire immediately.',
        ),
    })['~standard'],
  },
  response: { '~standard': RelayAutoConfigRepSchema['~standard'] },
})

export const getApiV2ApplicationsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': type('string').describe(
        'Accepts filter by `key`, `name`, `kind`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of applications to return. Defaults to 10.'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
        ),
      'sort?': type('string').describe(
        'Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending.',
      ),
      'expand?': type('string').describe(
        'A comma-separated list of properties that can reveal additional information in the response. Options: `flags`.',
      ),
    })['~standard'],
  },
  response: { '~standard': ApplicationCollectionRepSchema['~standard'] },
})

export const getApiV2ApplicationsApplicationKeyHandler = defineHandler({
  param: {
    '~standard': type({ applicationKey: type('string').describe('The application key') })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'expand?': type('string').describe(
        'A comma-separated list of properties that can reveal additional information in the response. Options: `flags`.',
      ),
    })['~standard'],
  },
  response: { '~standard': ApplicationRepSchema['~standard'] },
})

export const deleteApiV2ApplicationsApplicationKeyHandler = defineHandler({
  param: {
    '~standard': type({ applicationKey: type('string').describe('The application key') })[
      '~standard'
    ],
  },
})

export const patchApiV2ApplicationsApplicationKeyHandler = defineHandler({
  param: {
    '~standard': type({ applicationKey: type('string').describe('The application key') })[
      '~standard'
    ],
  },
  json: { '~standard': JSONPatchSchema['~standard'] },
  response: { '~standard': ApplicationRepSchema['~standard'] },
})

export const getApiV2ApplicationsApplicationKeyVersionsHandler = defineHandler({
  param: {
    '~standard': type({ applicationKey: type('string').describe('The application key') })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'filter?': type('string').describe(
        'Accepts filter by `key`, `name`, `supported`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of versions to return. Defaults to 50.'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
        ),
      'sort?': type('string').describe(
        'Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending.',
      ),
    })['~standard'],
  },
  response: { '~standard': ApplicationVersionsCollectionRepSchema['~standard'] },
})

export const deleteApiV2ApplicationsApplicationKeyVersionsVersionKeyHandler = defineHandler({
  param: {
    '~standard': type({
      applicationKey: type('string').describe('The application key'),
      versionKey: type('string').describe('The application version key'),
    })['~standard'],
  },
})

export const patchApiV2ApplicationsApplicationKeyVersionsVersionKeyHandler = defineHandler({
  param: {
    '~standard': type({
      applicationKey: type('string').describe('The application key'),
      versionKey: type('string').describe('The application version key'),
    })['~standard'],
  },
  json: { '~standard': JSONPatchSchema['~standard'] },
  response: { '~standard': ApplicationVersionRepSchema['~standard'] },
})

export const getApiV2ApprovalRequestsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': type('string').describe(
        'A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above.',
      ),
      'expand?': type('string').describe(
        'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of approvals to return. Defaults to 20. Maximum limit is 200.'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
        ),
    })['~standard'],
  },
  response: { '~standard': ExpandableApprovalRequestsResponseSchema['~standard'] },
})

export const postApiV2ApprovalRequestsHandler = defineHandler({
  json: { '~standard': CreateApprovalRequestRequestSchema['~standard'] },
  response: { '~standard': ApprovalRequestResponseSchema['~standard'] },
})

export const getApiV2ApprovalRequestsIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The approval request ID') })['~standard'],
  },
  query: {
    '~standard': type({
      'expand?': type('string').describe(
        'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
      ),
    })['~standard'],
  },
  response: { '~standard': ExpandableApprovalRequestResponseSchema['~standard'] },
})

export const deleteApiV2ApprovalRequestsIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The approval request ID') })['~standard'],
  },
})

export const patchApiV2ApprovalRequestsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('The approval ID') })['~standard'] },
  json: { '~standard': ApprovalRequestPatchInputSchema['~standard'] },
  response: { '~standard': FlagConfigApprovalRequestResponseSchema['~standard'] },
})

export const postApiV2ApprovalRequestsIdApplyHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The approval request ID') })['~standard'],
  },
  json: { '~standard': PostApprovalRequestApplyRequestSchema['~standard'] },
  response: { '~standard': ApprovalRequestResponseSchema['~standard'] },
})

export const postApiV2ApprovalRequestsIdReviewsHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The approval request ID') })['~standard'],
  },
  json: { '~standard': PostApprovalRequestReviewRequestSchema['~standard'] },
  response: { '~standard': ApprovalRequestResponseSchema['~standard'] },
})

export const getApiV2AuditlogHandler = defineHandler({
  query: {
    '~standard': type({
      'before?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'A timestamp filter, expressed as a Unix epoch time in milliseconds.  All entries this returns occurred before the timestamp.',
        ),
      'after?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'A timestamp filter, expressed as a Unix epoch time in milliseconds. All entries this returns occurred after the timestamp.',
        ),
      'q?': type('string').describe(
        'Text to search for. You can search for the full or partial name of the resource.',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'A limit on the number of audit log entries that return. Set between 1 and 20. The default is 10.',
        ),
      'spec?': type('string').describe(
        'A resource specifier that lets you filter audit log listings by resource',
      ),
      'member?': type('string').describe(
        'A member ID that lets you filter audit log listings by the member who made the change. Repeat the parameter to filter by multiple members.',
      ),
      'token?': type('string').describe(
        'An access token ID that lets you filter audit log listings by the token that made the change. Repeat the parameter to filter by multiple tokens.',
      ),
    })['~standard'],
  },
  response: { '~standard': AuditLogEntryListingRepCollectionSchema['~standard'] },
})

export const postApiV2AuditlogHandler = defineHandler({
  query: {
    '~standard': type({
      'before?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'A timestamp filter, expressed as a Unix epoch time in milliseconds.  All entries returned occurred before the timestamp.',
        ),
      'after?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'A timestamp filter, expressed as a Unix epoch time in milliseconds. All entries returned occurred after the timestamp.',
        ),
      'q?': type('string').describe(
        'Text to search for. You can search for the full or partial name of the resource.',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'A limit on the number of audit log entries that return. Set between 1 and 20. The default is 10.',
        ),
      'member?': type('string').describe(
        'A member ID that lets you filter audit log listings by the member who made the change. Repeat the parameter to filter by multiple members.',
      ),
      'token?': type('string').describe(
        'An access token ID that lets you filter audit log listings by the token that made the change. Repeat the parameter to filter by multiple tokens.',
      ),
      'rollup?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          "Set to 1 to return rolled-up audit log entries, which group related changes into one entry. By default, entries aren't rolled up.",
        ),
    })['~standard'],
  },
  json: { '~standard': StatementPostListSchema['~standard'] },
  response: { '~standard': AuditLogEntryListingRepCollectionSchema['~standard'] },
})

export const postApiV2AuditlogCountsHandler = defineHandler({
  query: {
    '~standard': type({
      'before?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'A timestamp filter, expressed as a Unix epoch time in milliseconds. Defaults to now.',
        ),
      after: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('A timestamp filter, expressed as a Unix epoch time in milliseconds. Required.'),
      'buckets?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of time buckets to divide the range into. Default 50, max 500.'),
      'member?': type('string').describe(
        'A member ID that lets you filter counts to changes made by that member. Repeat the parameter to filter by multiple members.',
      ),
      'token?': type('string').describe(
        'An access token ID that lets you filter counts to changes made by that token. Repeat the parameter to filter by multiple tokens.',
      ),
    })['~standard'],
  },
  json: { '~standard': StatementPostListSchema['~standard'] },
  response: { '~standard': CountBucketsResultSchema['~standard'] },
})

export const getApiV2AuditlogIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The ID of the audit log entry') })[
      '~standard'
    ],
  },
  response: { '~standard': AuditLogEntryRepSchema['~standard'] },
})

export const getApiV2CallerIdentityHandler = defineHandler({
  response: { '~standard': CallerIdentityRepSchema['~standard'] },
})

export const getApiV2CodeRefsExtinctionsHandler = defineHandler({
  query: {
    '~standard': type({
      'repoName?': type('string').describe('Filter results to a specific repository'),
      'branchName?': type('string').describe(
        'Filter results to a specific branch. By default, only the default branch will be queried for extinctions.',
      ),
      'projKey?': type('string').describe('Filter results to a specific project'),
      'flagKey?': type('string').describe('Filter results to a specific flag key'),
      'from?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `to`.',
        ),
      'to?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `from`.',
        ),
    })['~standard'],
  },
  response: { '~standard': ExtinctionCollectionRepSchema['~standard'] },
})

export const getApiV2CodeRefsRepositoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'withBranches?': type('string').describe(
        'If set to any value, the endpoint returns repositories with associated branch data',
      ),
      'withReferencesForDefaultBranch?': type('string').describe(
        'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
      ),
      'projKey?': type('string').describe(
        'A LaunchDarkly project key. If provided, this filters code reference results to the specified project.',
      ),
      'flagKey?': type('string').describe(
        'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
      ),
    })['~standard'],
  },
  response: { '~standard': RepositoryCollectionRepSchema['~standard'] },
})

export const postApiV2CodeRefsRepositoriesHandler = defineHandler({
  json: { '~standard': RepositoryPostSchema['~standard'] },
  response: { '~standard': RepositoryRepSchema['~standard'] },
})

export const getApiV2CodeRefsRepositoriesRepoHandler = defineHandler({
  param: {
    '~standard': type({ repo: type('string').describe('The repository name') })['~standard'],
  },
  response: { '~standard': RepositoryRepSchema['~standard'] },
})

export const deleteApiV2CodeRefsRepositoriesRepoHandler = defineHandler({
  param: {
    '~standard': type({ repo: type('string').describe('The repository name') })['~standard'],
  },
})

export const patchApiV2CodeRefsRepositoriesRepoHandler = defineHandler({
  param: {
    '~standard': type({ repo: type('string').describe('The repository name') })['~standard'],
  },
  json: { '~standard': JSONPatchSchema['~standard'] },
  response: { '~standard': RepositoryRepSchema['~standard'] },
})

export const postApiV2CodeRefsRepositoriesRepoBranchDeleteTasksHandler = defineHandler({
  param: {
    '~standard': type({
      repo: type('string').describe('The repository name to delete branches for.'),
    })['~standard'],
  },
  json: { '~standard': type('string[]')['~standard'] },
})

export const getApiV2CodeRefsRepositoriesRepoBranchesHandler = defineHandler({
  param: {
    '~standard': type({ repo: type('string').describe('The repository name') })['~standard'],
  },
  response: { '~standard': BranchCollectionRepSchema['~standard'] },
})

export const getApiV2CodeRefsRepositoriesRepoBranchesBranchHandler = defineHandler({
  param: {
    '~standard': type({
      repo: type('string').describe('The repository name'),
      branch: type('string').describe('The url-encoded branch name'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'projKey?': type('string').describe('Filter results to a specific project'),
      'flagKey?': type('string').describe('Filter results to a specific flag key'),
    })['~standard'],
  },
  response: { '~standard': BranchRepSchema['~standard'] },
})

export const putApiV2CodeRefsRepositoriesRepoBranchesBranchHandler = defineHandler({
  param: {
    '~standard': type({
      repo: type('string').describe('The repository name'),
      branch: type('string').describe('The URL-encoded branch name'),
    })['~standard'],
  },
  json: { '~standard': PutBranchSchema['~standard'] },
})

export const postApiV2CodeRefsRepositoriesRepoBranchesBranchExtinctionEventsHandler = defineHandler(
  {
    param: {
      '~standard': type({
        repo: type('string').describe('The repository name'),
        branch: type('string').describe('The URL-encoded branch name'),
      })['~standard'],
    },
    json: { '~standard': ExtinctionListPostSchema['~standard'] },
  },
)

export const getApiV2CodeRefsStatisticsHandler = defineHandler({
  response: { '~standard': StatisticsRootSchema['~standard'] },
})

export const getApiV2CodeRefsStatisticsProjectKeyHandler = defineHandler({
  param: {
    '~standard': type({ projectKey: type('string').describe('The project key') })['~standard'],
  },
  query: {
    '~standard': type({
      'flagKey?': type('string').describe('Filter results to a specific flag key'),
    })['~standard'],
  },
  response: { '~standard': StatisticCollectionRepSchema['~standard'] },
})

export const getApiV2DestinationsHandler = defineHandler({
  response: { '~standard': DestinationsSchema['~standard'] },
})

export const postApiV2DestinationsGenerateWarehouseDestinationKeyPairHandler = defineHandler({
  response: { '~standard': GenerateWarehouseDestinationKeyPairPostRepSchema['~standard'] },
})

export const postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyGenerateTrustPolicyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projKey: type('string').describe('The project key'),
        envKey: type('string').describe('The environment key'),
      })['~standard'],
    },
    response: { '~standard': GenerateTrustPolicyPostRepSchema['~standard'] },
  })

export const postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyGenerateWarehouseDestinationKeyPairHandler =
  defineHandler({
    param: {
      '~standard': type({
        projKey: type('string').describe('The project key'),
        envKey: type('string').describe('The environment key'),
      })['~standard'],
    },
    response: { '~standard': GenerateWarehouseDestinationKeyPairPostRepSchema['~standard'] },
  })

export const postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyKindsKindCompleteSetupHandler =
  defineHandler({
    param: {
      '~standard': type({
        projKey: type('string').describe('The project key'),
        envKey: type('string').describe('The environment key'),
        kind: type('string').describe(
          'The destination kind (snowflake-v2, bigquery, clickhouse, redshift, databricks)',
        ),
      })['~standard'],
    },
    json: { '~standard': CompleteSetupPostBodySchema['~standard'] },
    response: { '~standard': DestinationSchema['~standard'] },
  })

export const postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyKindsKindSetupHandler =
  defineHandler({
    param: {
      '~standard': type({
        projKey: type('string').describe('The project key'),
        envKey: type('string').describe('The environment key'),
        kind: type('string').describe('The destination kind (snowflake-v2, redshift, clickhouse)'),
      })['~standard'],
    },
    json: { '~standard': WarehouseSetupScriptPostBodySchema['~standard'] },
    response: { '~standard': WarehouseDestinationSetupScriptRepSchema['~standard'] },
  })

export const postApiV2DestinationsProjectKeyEnvironmentKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
    })['~standard'],
  },
  json: { '~standard': DestinationPostSchema['~standard'] },
  response: { '~standard': DestinationSchema['~standard'] },
})

export const getApiV2DestinationsProjectKeyEnvironmentKeyIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
      id: type('string').describe('The Data Export destination ID'),
    })['~standard'],
  },
  response: { '~standard': DestinationSchema['~standard'] },
})

export const deleteApiV2DestinationsProjectKeyEnvironmentKeyIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
      id: type('string').describe('The Data Export destination ID'),
    })['~standard'],
  },
})

export const patchApiV2DestinationsProjectKeyEnvironmentKeyIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
      id: type('string').describe('The Data Export destination ID'),
    })['~standard'],
  },
  json: { '~standard': JSONPatchSchema['~standard'] },
  response: { '~standard': DestinationSchema['~standard'] },
})

export const getApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      featureFlagKey: type('string').describe('The feature flag key'),
    })['~standard'],
  },
  response: { '~standard': FlagLinkCollectionRepSchema['~standard'] },
})

export const postApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      featureFlagKey: type('string').describe('The feature flag key'),
    })['~standard'],
  },
  json: { '~standard': FlagLinkPostSchema['~standard'] },
  response: { '~standard': FlagLinkRepSchema['~standard'] },
})

export const deleteApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKeyIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      featureFlagKey: type('string').describe('The feature flag key'),
      id: type('string').describe('The flag link ID or Key'),
    })['~standard'],
  },
})

export const patchApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKeyIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      featureFlagKey: type('string').describe('The feature flag key'),
      id: type('string').describe('The flag link ID'),
    })['~standard'],
  },
  json: { '~standard': JSONPatchSchema['~standard'] },
  response: { '~standard': FlagLinkRepSchema['~standard'] },
})

export const getApiV2FlagStatusProjectKeyFeatureFlagKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      featureFlagKey: type('string').describe('The feature flag key'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'env?': type('string').describe('Optional environment filter') })[
      '~standard'
    ],
  },
  response: { '~standard': FeatureFlagStatusAcrossEnvironmentsSchema['~standard'] },
})

export const getApiV2FlagStatusesProjectKeyEnvironmentKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
    })['~standard'],
  },
  response: { '~standard': FeatureFlagStatusesSchema['~standard'] },
})

export const getApiV2FlagStatusesProjectKeyEnvironmentKeyFeatureFlagKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
      featureFlagKey: type('string').describe('The feature flag key'),
    })['~standard'],
  },
  response: { '~standard': FlagStatusRepSchema['~standard'] },
})

export const getApiV2FlagsProjectKeyHandler = defineHandler({
  param: {
    '~standard': type({ projectKey: type('string').describe('The project key') })['~standard'],
  },
  query: {
    '~standard': type({
      'env?': type('string').describe('Filter configurations by environment'),
      'tag?': type('string').describe('Filter feature flags by tag'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of feature flags to return. Defaults to 20.'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
        ),
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Deprecated, use `filter=archived:true` instead. A boolean to filter the list to archived flags. When this is absent, only unarchived flags will be returned',
        ),
      'summary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'By default, flags do _not_ include their lists of prerequisites, targets, or rules for each environment. Set `summary=0` and include the `env` query parameter to include these fields for each flag returned.',
        ),
      'filter?': type('string').describe(
        'A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields.',
      ),
      'sort?': type('string').describe(
        'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields.',
      ),
      'compare?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Deprecated, unavailable in API version `20240415`. A boolean to filter results by only flags that have differences between environments.',
        ),
      'expand?': type('string').describe(
        'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
      ),
    })['~standard'],
  },
  response: { '~standard': FeatureFlagsSchema['~standard'] },
})

export const postApiV2FlagsProjectKeyHandler = defineHandler({
  param: {
    '~standard': type({ projectKey: type('string').describe('The project key') })['~standard'],
  },
  query: {
    '~standard': type({
      'clone?': type('string').describe(
        'The key of the feature flag to be cloned. The key identifies the flag in your code. For example, setting `clone=flagKey` copies the full targeting configuration for all environments, including `on/off` state, from the original flag to the new flag.',
      ),
    })['~standard'],
  },
  json: { '~standard': FeatureFlagBodySchema['~standard'] },
  response: { '~standard': FeatureFlagSchema['~standard'] },
})

export const getApiV2FlagsProjectKeyEnvironmentKeyFeatureFlagKeyDependentFlagsHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      })['~standard'],
    },
    response: { '~standard': DependentFlagsByEnvironmentSchema['~standard'] },
  })

export const getApiV2FlagsProjectKeyFeatureFlagKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      featureFlagKey: type('string').describe('The feature flag key'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'env?': type('string').describe('Filter configurations by environment'),
      'expand?': type('string').describe(
        'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
      ),
    })['~standard'],
  },
  response: { '~standard': FeatureFlagSchema['~standard'] },
})

export const deleteApiV2FlagsProjectKeyFeatureFlagKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      featureFlagKey: type('string').describe(
        'The feature flag key. The key identifies the flag in your code.',
      ),
    })['~standard'],
  },
})

export const patchApiV2FlagsProjectKeyFeatureFlagKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      featureFlagKey: type('string').describe(
        'The feature flag key. The key identifies the flag in your code.',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'ignoreConflicts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If true, the patch will be applied even if it causes a pending scheduled change or approval request to fail.',
        ),
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If true, the patch will be validated but not persisted. Returns a preview of the flag after the patch is applied.',
        ),
    })['~standard'],
  },
  json: { '~standard': PatchWithCommentSchema['~standard'] },
  response: { '~standard': FeatureFlagSchema['~standard'] },
})

export const postApiV2FlagsProjectKeyFeatureFlagKeyCopyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      featureFlagKey: type('string').describe(
        'The feature flag key. The key identifies the flag in your code.',
      ),
    })['~standard'],
  },
  json: { '~standard': FlagCopyConfigPostSchema['~standard'] },
  response: { '~standard': FeatureFlagSchema['~standard'] },
})

export const getApiV2FlagsProjectKeyFeatureFlagKeyDependentFlagsHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      featureFlagKey: type('string').describe('The feature flag key'),
    })['~standard'],
  },
  response: { '~standard': MultiEnvironmentDependentFlagsSchema['~standard'] },
})

export const getApiV2FlagsProjectKeyFeatureFlagKeyExpiringTargetsEnvironmentKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      })['~standard'],
    },
    response: { '~standard': ExpiringTargetGetResponseSchema['~standard'] },
  })

export const patchApiV2FlagsProjectKeyFeatureFlagKeyExpiringTargetsEnvironmentKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      })['~standard'],
    },
    json: { '~standard': PatchFlagsRequestSchema['~standard'] },
    response: { '~standard': ExpiringTargetPatchResponseSchema['~standard'] },
  })

export const getApiV2FlagsProjectKeyFeatureFlagKeyExpiringUserTargetsEnvironmentKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      })['~standard'],
    },
    response: { '~standard': ExpiringUserTargetGetResponseSchema['~standard'] },
  })

export const patchApiV2FlagsProjectKeyFeatureFlagKeyExpiringUserTargetsEnvironmentKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      })['~standard'],
    },
    json: { '~standard': PatchFlagsRequestSchema['~standard'] },
    response: { '~standard': ExpiringUserTargetPatchResponseSchema['~standard'] },
  })

export const getApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
      featureFlagKey: type('string').describe('The feature flag key'),
    })['~standard'],
  },
  response: { '~standard': TriggerWorkflowCollectionRepSchema['~standard'] },
})

export const postApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
      featureFlagKey: type('string').describe('The feature flag key'),
    })['~standard'],
  },
  json: { '~standard': TriggerPostSchema['~standard'] },
  response: { '~standard': TriggerWorkflowRepSchema['~standard'] },
})

export const getApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      featureFlagKey: type('string').describe('The feature flag key'),
      environmentKey: type('string').describe('The environment key'),
      id: type('string').describe('The flag trigger ID'),
    })['~standard'],
  },
  response: { '~standard': TriggerWorkflowRepSchema['~standard'] },
})

export const deleteApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        id: type('string').describe('The flag trigger ID'),
      })['~standard'],
    },
  })

export const patchApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyIdHandler = defineHandler(
  {
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        id: type('string').describe('The flag trigger ID'),
      })['~standard'],
    },
    json: { '~standard': FlagTriggerInputSchema['~standard'] },
    response: { '~standard': TriggerWorkflowRepSchema['~standard'] },
  },
)

export const getApiV2FlagsProjectKeyFlagKeyReleaseHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      flagKey: type('string').describe('The flag key'),
    })['~standard'],
  },
  response: { '~standard': PipelineReleaseSchema['~standard'] },
})

export const deleteApiV2FlagsProjectKeyFlagKeyReleaseHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      flagKey: type('string').describe('The flag key'),
    })['~standard'],
  },
})

export const patchApiV2FlagsProjectKeyFlagKeyReleaseHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      flagKey: type('string').describe('The flag key'),
    })['~standard'],
  },
  json: { '~standard': JSONPatchSchema['~standard'] },
  response: { '~standard': PipelineReleaseSchema['~standard'] },
})

export const getApiV2IntegrationCapabilitiesBigSegmentStoreHandler = defineHandler({
  response: { '~standard': BigSegmentStoreIntegrationCollectionSchema['~standard'] },
})

export const postApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        integrationKey: type('string').describe(
          'The integration key, either `redis` or `dynamodb`',
        ),
      })['~standard'],
    },
    json: { '~standard': IntegrationDeliveryConfigurationPostSchema['~standard'] },
    response: { '~standard': BigSegmentStoreIntegrationSchema['~standard'] },
  })

export const getApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        integrationKey: type('string').describe(
          'The integration key, either `redis` or `dynamodb`',
        ),
        integrationId: type('string').describe('The integration ID'),
      })['~standard'],
    },
    response: { '~standard': BigSegmentStoreIntegrationSchema['~standard'] },
  })

export const deleteApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        integrationKey: type('string').describe(
          'The integration key, either `redis` or `dynamodb`',
        ),
        integrationId: type('string').describe('The integration ID'),
      })['~standard'],
    },
  })

export const patchApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        integrationKey: type('string').describe(
          'The integration key, either `redis` or `dynamodb`',
        ),
        integrationId: type('string').describe('The integration ID'),
      })['~standard'],
    },
    json: { '~standard': JSONPatchSchema['~standard'] },
    response: { '~standard': BigSegmentStoreIntegrationSchema['~standard'] },
  })

export const getApiV2IntegrationCapabilitiesFeatureStoreHandler = defineHandler({
  response: { '~standard': IntegrationDeliveryConfigurationCollectionSchema['~standard'] },
})

export const getApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      })['~standard'],
    },
    response: { '~standard': IntegrationDeliveryConfigurationCollectionSchema['~standard'] },
  })

export const postApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        integrationKey: type('string').describe('The integration key'),
      })['~standard'],
    },
    json: { '~standard': IntegrationDeliveryConfigurationPostSchema['~standard'] },
    response: { '~standard': IntegrationDeliveryConfigurationSchema['~standard'] },
  })

export const getApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        integrationKey: type('string').describe('The integration key'),
        id: type('string').describe('The configuration ID'),
      })['~standard'],
    },
    response: { '~standard': IntegrationDeliveryConfigurationSchema['~standard'] },
  })

export const deleteApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        integrationKey: type('string').describe('The integration key'),
        id: type('string').describe('The configuration ID'),
      })['~standard'],
    },
  })

export const patchApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        integrationKey: type('string').describe('The integration key'),
        id: type('string').describe('The configuration ID'),
      })['~standard'],
    },
    json: { '~standard': JSONPatchSchema['~standard'] },
    response: { '~standard': IntegrationDeliveryConfigurationSchema['~standard'] },
  })

export const postApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyIdValidateHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        integrationKey: type('string').describe('The integration key'),
        id: type('string').describe('The configuration ID'),
      })['~standard'],
    },
    response: { '~standard': IntegrationDeliveryConfigurationResponseSchema['~standard'] },
  })

export const getApiV2IntegrationCapabilitiesFlagImportHandler = defineHandler({
  response: { '~standard': FlagImportIntegrationCollectionSchema['~standard'] },
})

export const postApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        integrationKey: type('string').describe('The integration key'),
      })['~standard'],
    },
    json: { '~standard': FlagImportConfigurationPostSchema['~standard'] },
    response: { '~standard': FlagImportIntegrationSchema['~standard'] },
  })

export const getApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        integrationKey: type('string').describe('The integration key, for example, `split`'),
        integrationId: type('string').describe('The integration ID'),
      })['~standard'],
    },
    response: { '~standard': FlagImportIntegrationSchema['~standard'] },
  })

export const deleteApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        integrationKey: type('string').describe('The integration key'),
        integrationId: type('string').describe('The integration ID'),
      })['~standard'],
    },
  })

export const patchApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        integrationKey: type('string').describe('The integration key'),
        integrationId: type('string').describe('The integration ID'),
      })['~standard'],
    },
    json: { '~standard': JSONPatchSchema['~standard'] },
    response: { '~standard': FlagImportIntegrationSchema['~standard'] },
  })

export const postApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationIdTriggerHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        integrationKey: type('string').describe('The integration key'),
        integrationId: type('string').describe('The integration ID'),
      })['~standard'],
    },
  })

export const getApiV2IntegrationConfigurationsKeysIntegrationKeyHandler = defineHandler({
  param: {
    '~standard': type({
      integrationKey: type('string').describe(
        'A key that corresponds to the third-party integration you are configuring. For example, `mezmo`.',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'includePending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'When `true`, includes pending two-step setup drafts that were created using `/setup` but are not yet finalized. Defaults to `false`, which returns only active configurations.',
        ),
    })['~standard'],
  },
  response: { '~standard': IntegrationConfigurationCollectionRepSchema['~standard'] },
})

export const postApiV2IntegrationConfigurationsKeysIntegrationKeyHandler = defineHandler({
  param: {
    '~standard': type({ integrationKey: type('string').describe('The integration key') })[
      '~standard'
    ],
  },
  json: { '~standard': IntegrationConfigurationPostSchema['~standard'] },
  response: { '~standard': IntegrationConfigurationsRepSchema['~standard'] },
})

export const getApiV2IntegrationConfigurationsIntegrationConfigurationIdHandler = defineHandler({
  param: {
    '~standard': type({
      integrationConfigurationId: type('string').describe('Integration configuration ID'),
    })['~standard'],
  },
  response: { '~standard': IntegrationConfigurationsRepSchema['~standard'] },
})

export const deleteApiV2IntegrationConfigurationsIntegrationConfigurationIdHandler = defineHandler({
  param: {
    '~standard': type({
      integrationConfigurationId: type('string').describe(
        'The ID of the integration configuration to be deleted',
      ),
    })['~standard'],
  },
})

export const patchApiV2IntegrationConfigurationsIntegrationConfigurationIdHandler = defineHandler({
  param: {
    '~standard': type({
      integrationConfigurationId: type('string').describe(
        'The ID of the integration configuration',
      ),
    })['~standard'],
  },
  json: { '~standard': JSONPatchSchema['~standard'] },
  response: { '~standard': IntegrationConfigurationsRepSchema['~standard'] },
})

export const getApiV2IntegrationsIntegrationKeyHandler = defineHandler({
  param: {
    '~standard': type({ integrationKey: type('string').describe('The integration key') })[
      '~standard'
    ],
  },
  response: { '~standard': IntegrationsSchema['~standard'] },
})

export const postApiV2IntegrationsIntegrationKeyHandler = defineHandler({
  param: {
    '~standard': type({ integrationKey: type('string').describe('The integration key') })[
      '~standard'
    ],
  },
  json: { '~standard': SubscriptionPostSchema['~standard'] },
  response: { '~standard': IntegrationSchema['~standard'] },
})

export const getApiV2IntegrationsIntegrationKeyIdHandler = defineHandler({
  param: {
    '~standard': type({
      integrationKey: type('string').describe('The integration key'),
      id: type('string').describe('The subscription ID'),
    })['~standard'],
  },
  response: { '~standard': IntegrationSchema['~standard'] },
})

export const deleteApiV2IntegrationsIntegrationKeyIdHandler = defineHandler({
  param: {
    '~standard': type({
      integrationKey: type('string').describe('The integration key'),
      id: type('string').describe('The subscription ID'),
    })['~standard'],
  },
})

export const patchApiV2IntegrationsIntegrationKeyIdHandler = defineHandler({
  param: {
    '~standard': type({
      integrationKey: type('string').describe('The integration key'),
      id: type('string').describe('The ID of the audit log subscription'),
    })['~standard'],
  },
  json: { '~standard': JSONPatchSchema['~standard'] },
  response: { '~standard': IntegrationSchema['~standard'] },
})

export const getApiV2MembersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of members to return in the response. Defaults to 20.'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
        ),
      'filter?': type('string').describe(
        'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
      ),
      'expand?': type('string').describe(
        'A comma-separated list of properties that can reveal additional information in the response.',
      ),
      'sort?': type('string').describe(
        'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
      ),
    })['~standard'],
  },
  response: { '~standard': MembersSchema['~standard'] },
})

export const postApiV2MembersHandler = defineHandler({
  json: { '~standard': NewMemberFormListPostSchema['~standard'] },
  response: { '~standard': MembersSchema['~standard'] },
})

export const patchApiV2MembersHandler = defineHandler({
  json: { '~standard': MembersPatchInputSchema['~standard'] },
  response: { '~standard': BulkEditMembersRepSchema['~standard'] },
})

export const getApiV2MembersIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('The member ID') })['~standard'] },
  query: {
    '~standard': type({
      'expand?': type('string').describe(
        'A comma-separated list of properties that can reveal additional information in the response.',
      ),
    })['~standard'],
  },
  response: { '~standard': MemberSchema['~standard'] },
})

export const deleteApiV2MembersIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('The member ID') })['~standard'] },
})

export const patchApiV2MembersIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('The member ID') })['~standard'] },
  json: { '~standard': JSONPatchSchema['~standard'] },
  response: { '~standard': MemberSchema['~standard'] },
})

export const postApiV2MembersIdTeamsHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('The member ID') })['~standard'] },
  json: { '~standard': MemberTeamsPostInputSchema['~standard'] },
  response: { '~standard': MemberSchema['~standard'] },
})

export const getApiV2MetricsProjectKeyHandler = defineHandler({
  param: {
    '~standard': type({ projectKey: type('string').describe('The project key') })['~standard'],
  },
  query: {
    '~standard': type({
      'expand?': type('string').describe(
        'A comma-separated list of properties that can reveal additional information in the response.',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The number of metrics to return in the response. Defaults to 20. Maximum limit is 50.',
        ),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
        ),
      'sort?': type('string').describe(
        'A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `createdAt` or `name`.',
      ),
      'filter?': type('string').describe(
        "A comma-separated list of filters. This endpoint accepts filtering by `query`, `tags`, `eventKind`, `isNumeric`, `unitAggregationType`, `hasConnections`, `maintainerIds`, `maintainerTeamKey`, `view`, `dataSourceKeys`, `metricUsedIn`, `eventKeys`, and `versionIds`. To learn more about the filter syntax, read the 'Filtering metrics' section above.",
      ),
    })['~standard'],
  },
  response: { '~standard': MetricCollectionRepSchema['~standard'] },
})

export const postApiV2MetricsProjectKeyHandler = defineHandler({
  param: {
    '~standard': type({ projectKey: type('string').describe('The project key') })['~standard'],
  },
  json: { '~standard': MetricPostSchema['~standard'] },
  response: { '~standard': MetricRepSchema['~standard'] },
})

export const getApiV2MetricsProjectKeyMetricKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      metricKey: type('string').describe('The metric key'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expand?': type('string').describe(
        'A comma-separated list of properties that can reveal additional information in the response. Supported fields are `experiments`, `experimentCount`, `metricGroups`, `metricGroupCount`, `eventSources`, `guardedRollouts`, `guardedRolloutCount`, `lastUsedInExperiment`, and `lastUsedInGuardedRollout`.',
      ),
      'versionId?': type('string').describe('The specific version ID of the metric'),
    })['~standard'],
  },
  response: { '~standard': MetricRepSchema['~standard'] },
})

export const deleteApiV2MetricsProjectKeyMetricKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      metricKey: type('string').describe('The metric key'),
    })['~standard'],
  },
})

export const patchApiV2MetricsProjectKeyMetricKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      metricKey: type('string').describe('The metric key'),
    })['~standard'],
  },
  json: { '~standard': JSONPatchSchema['~standard'] },
  response: { '~standard': MetricRepSchema['~standard'] },
})

export const getApiV2OauthClientsHandler = defineHandler({
  response: { '~standard': ClientCollectionSchema['~standard'] },
})

export const postApiV2OauthClientsHandler = defineHandler({
  json: { '~standard': OauthClientPostSchema['~standard'] },
  response: { '~standard': ClientSchema['~standard'] },
})

export const getApiV2OauthClientsClientIdHandler = defineHandler({
  param: { '~standard': type({ clientId: type('string').describe('The client ID') })['~standard'] },
  response: { '~standard': ClientSchema['~standard'] },
})

export const deleteApiV2OauthClientsClientIdHandler = defineHandler({
  param: { '~standard': type({ clientId: type('string').describe('The client ID') })['~standard'] },
})

export const patchApiV2OauthClientsClientIdHandler = defineHandler({
  param: { '~standard': type({ clientId: type('string').describe('The client ID') })['~standard'] },
  json: { '~standard': JSONPatchSchema['~standard'] },
  response: { '~standard': ClientSchema['~standard'] },
})

export const getApiV2OpenapiJsonHandler = defineHandler({})

export const getApiV2ProjectsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of projects to return in the response. Defaults to 20.'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
        ),
      'filter?': type('string').describe(
        'A comma-separated list of filters. Each filter is constructed as `field:value`.',
      ),
      'sort?': type('string').describe(
        'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
      ),
      'expand?': type('string').describe(
        'A comma-separated list of properties that can reveal additional information in the response.',
      ),
    })['~standard'],
  },
  response: { '~standard': ProjectsSchema['~standard'] },
})

export const postApiV2ProjectsHandler = defineHandler({
  json: { '~standard': ProjectPostSchema['~standard'] },
  response: { '~standard': ProjectRepSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyHandler = defineHandler({
  param: {
    '~standard': type({ projectKey: type('string').describe('The project key.') })['~standard'],
  },
  query: {
    '~standard': type({
      'expand?': type('string').describe(
        'A comma-separated list of properties that can reveal additional information in the response.',
      ),
    })['~standard'],
  },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const deleteApiV2ProjectsProjectKeyHandler = defineHandler({
  param: {
    '~standard': type({ projectKey: type('string').describe('The project key') })['~standard'],
  },
})

export const patchApiV2ProjectsProjectKeyHandler = defineHandler({
  param: {
    '~standard': type({ projectKey: type('string').describe('The project key') })['~standard'],
  },
  json: { '~standard': JSONPatchSchema['~standard'] },
  response: { '~standard': ProjectRepSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyContextKindsHandler = defineHandler({
  param: {
    '~standard': type({ projectKey: type('string').describe('The project key') })['~standard'],
  },
  query: {
    '~standard': type({
      'expand?': type('string').describe(
        'A comma-separated list of properties that can reveal additional information in the response. Options: `environmentObservations`.',
      ),
    })['~standard'],
  },
  response: { '~standard': ContextKindsCollectionRepSchema['~standard'] },
})

export const putApiV2ProjectsProjectKeyContextKindsKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      key: type('string').describe('The context kind key'),
    })['~standard'],
  },
  json: { '~standard': UpsertContextKindPayloadSchema['~standard'] },
  response: { '~standard': UpsertResponseRepSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyEnvironmentsHandler = defineHandler({
  param: {
    '~standard': type({ projectKey: type('string').describe('The project key') })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of environments to return in the response. Defaults to 20.'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
        ),
      'filter?': type('string').describe(
        'A comma-separated list of filters. Each filter is of the form `field:value`.',
      ),
      'sort?': type('string').describe(
        'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
      ),
    })['~standard'],
  },
  response: { '~standard': EnvironmentsSchema['~standard'] },
})

export const postApiV2ProjectsProjectKeyEnvironmentsHandler = defineHandler({
  param: {
    '~standard': type({ projectKey: type('string').describe('The project key') })['~standard'],
  },
  json: { '~standard': EnvironmentPostSchema['~standard'] },
  response: { '~standard': EnvironmentSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
    })['~standard'],
  },
  response: { '~standard': EnvironmentSchema['~standard'] },
})

export const deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
    })['~standard'],
  },
})

export const patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
    })['~standard'],
  },
  json: { '~standard': JSONPatchSchema['~standard'] },
  response: { '~standard': EnvironmentSchema['~standard'] },
})

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyApiKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expiry?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The time at which you want the old SDK key to expire, in UNIX milliseconds. By default, the key expires immediately. During the period between this call and the time when the old SDK key expires, both the old SDK key and the new SDK key will work.',
        ),
    })['~standard'],
  },
  response: { '~standard': EnvironmentSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextAttributesHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'filter?': type('string').describe(
          'A comma-separated list of context filters. This endpoint only accepts `kind` filters, with the `equals` operator, and `name` filters, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specifies the maximum number of items in the collection to return (max: 100, default: 100)',
          ),
      })['~standard'],
    },
    response: { '~standard': ContextAttributeNamesCollectionSchema['~standard'] },
  })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextAttributesAttributeNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        attributeName: type('string').describe('The attribute name'),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'filter?': type('string').describe(
          'A comma-separated list of context filters. This endpoint requires a `kind` filter, with the `equals` operator, and also accepts a `value` filter, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specifies the maximum number of items in the collection to return (max: 100, default: 50)',
          ),
      })['~standard'],
    },
    response: { '~standard': ContextAttributeValuesCollectionSchema['~standard'] },
  })

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsSearchHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
          ),
        'continuationToken?': type('string').describe(
          'An opaque cursor that identifies the next page of results. You can use this for pagination, however, we recommend using the `next` link we provide instead.',
        ),
        'sort?': type('string').describe(
          'Deprecated. This endpoint does not support sorting. Requests that include this parameter are rejected with a `400` response, so omit it. Results are always sorted by context kind and key.',
        ),
        'filter?': type('string').describe(
          'A comma-separated list of context filters. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
        ),
        'includeTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Specifies whether to include or omit the total count of matching contexts. Defaults to true. The total count is approximate and may be omitted if it is unavailable.',
          ),
      })['~standard'],
    },
    json: { '~standard': ContextSearchSchema['~standard'] },
    response: { '~standard': ContextsSchema['~standard'] },
  })

export const putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsContextKindContextKeyFlagsFeatureFlagKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        contextKind: type('string').describe('The context kind'),
        contextKey: type('string').describe('The context key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      })['~standard'],
    },
    json: { '~standard': ValuePutSchema['~standard'] },
  })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsKindKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        kind: type('string').describe('The context kind'),
        key: type('string').describe('The context key'),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
          ),
        'continuationToken?': type('string').describe(
          'An opaque cursor that identifies the next page of results. You can use this for pagination, however, we recommend using the `next` link we provide instead.',
        ),
        'sort?': type('string').describe(
          'Deprecated. This endpoint does not support sorting. Requests that include this parameter are rejected with a `400` response, so omit it. Results are always sorted by context kind and key.',
        ),
        'filter?': type('string').describe(
          'A comma-separated list of context filters. This endpoint only accepts an `applicationId` filter. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
        ),
        'includeTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Specifies whether to include or omit the total count of matching contexts. Defaults to true.',
          ),
      })['~standard'],
    },
    response: { '~standard': ContextsSchema['~standard'] },
  })

export const deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsKindKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        kind: type('string').describe(
          'The context kind. Multi-contexts are not stored, so delete each single context.',
        ),
        key: type('string').describe('The context key'),
      })['~standard'],
    },
  })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsHandler = defineHandler(
  {
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The maximum number of experiments to return. Defaults to 20.'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
        'filter?': type('string').describe(
          'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
        ),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
        ),
        'lifecycleState?': type('string').describe(
          'A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments.',
        ),
      })['~standard'],
    },
    response: { '~standard': ExperimentCollectionRepSchema['~standard'] },
  },
)

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      })['~standard'],
    },
    json: { '~standard': ExperimentPostSchema['~standard'] },
    response: { '~standard': ExperimentSchema['~standard'] },
  })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        experimentKey: type('string').describe('The experiment key'),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
        ),
      })['~standard'],
    },
    response: { '~standard': ExperimentSchema['~standard'] },
  })

export const patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        experimentKey: type('string').describe('The experiment key'),
      })['~standard'],
    },
    json: { '~standard': ExperimentPatchInputSchema['~standard'] },
    response: { '~standard': ExperimentSchema['~standard'] },
  })

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKeyIterationsHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        experimentKey: type('string').describe('The experiment key'),
      })['~standard'],
    },
    json: { '~standard': IterationInputSchema['~standard'] },
    response: { '~standard': IterationRepSchema['~standard'] },
  })

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyFlagsEvaluateHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The number of feature flags to return. Defaults to -1, which returns all flags',
          ),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
        'sort?': type('string').describe(
          'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order',
        ),
        'filter?': type('string').describe(
          'A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above.',
        ),
      })['~standard'],
    },
    json: { '~standard': ContextInstanceSchema['~standard'] },
    response: { '~standard': ContextInstanceEvaluationsSchema['~standard'] },
  })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyFollowersHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
    })['~standard'],
  },
  response: { '~standard': FlagFollowersByProjEnvGetRepSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of holdouts to return in the response. Defaults to 20'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Where to start in the list. Use this with pagination. For example, an `offset` of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
        ),
    })['~standard'],
  },
  response: { '~standard': HoldoutsCollectionRepSchema['~standard'] },
})

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
    })['~standard'],
  },
  json: { '~standard': HoldoutPostRequestSchema['~standard'] },
  response: { '~standard': HoldoutRepSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsIdHoldoutIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        holdoutId: type('string').describe('The holdout experiment ID'),
      })['~standard'],
    },
    response: { '~standard': HoldoutRepSchema['~standard'] },
  })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsHoldoutKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        holdoutKey: type('string').describe('The holdout experiment key'),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above. Holdout experiment expansion fields have no prefix. Related experiment expansion fields have `rel-` as a prefix.',
        ),
      })['~standard'],
    },
    response: { '~standard': HoldoutDetailRepSchema['~standard'] },
  })

export const patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsHoldoutKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        holdoutKey: type('string').describe('The holdout key'),
      })['~standard'],
    },
    json: { '~standard': HoldoutPatchInputSchema['~standard'] },
    response: { '~standard': HoldoutRepSchema['~standard'] },
  })

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyMobileKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
    })['~standard'],
  },
  response: { '~standard': EnvironmentSchema['~standard'] },
})

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySegmentsEvaluateHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      })['~standard'],
    },
    json: { '~standard': ContextInstanceSchema['~standard'] },
    response: { '~standard': ContextInstanceSegmentMembershipsSchema['~standard'] },
  })

export const getApiV2ProjectsProjectKeyExperimentationSettingsHandler = defineHandler({
  param: {
    '~standard': type({ projectKey: type('string').describe('The project key') })['~standard'],
  },
  response: { '~standard': RandomizationSettingsRepSchema['~standard'] },
})

export const putApiV2ProjectsProjectKeyExperimentationSettingsHandler = defineHandler({
  param: {
    '~standard': type({ projectKey: type('string').describe('The project key') })['~standard'],
  },
  json: { '~standard': RandomizationSettingsPutSchema['~standard'] },
  response: { '~standard': RandomizationSettingsRepSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyExperimentsHandler = defineHandler({
  param: {
    '~standard': type({ projectKey: type('string').describe('The project key') })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The maximum number of experiments to return. Defaults to 20.'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
        ),
      'filter?': type('string').describe(
        'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
      ),
      'expand?': type('string').describe(
        'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
      ),
      'lifecycleState?': type('string').describe(
        'A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments.',
      ),
    })['~standard'],
  },
  response: { '~standard': ExperimentCollectionRepSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyFlagDefaultsHandler = defineHandler({
  param: {
    '~standard': type({ projectKey: type('string').describe('The project key') })['~standard'],
  },
  response: { '~standard': FlagDefaultsRepSchema['~standard'] },
})

export const putApiV2ProjectsProjectKeyFlagDefaultsHandler = defineHandler({
  param: {
    '~standard': type({ projectKey: type('string').describe('The project key') })['~standard'],
  },
  json: { '~standard': UpsertFlagDefaultsPayloadSchema['~standard'] },
  response: { '~standard': UpsertPayloadRepSchema['~standard'] },
})

export const patchApiV2ProjectsProjectKeyFlagDefaultsHandler = defineHandler({
  param: {
    '~standard': type({ projectKey: type('string').describe('The project key') })['~standard'],
  },
  json: { '~standard': JSONPatchSchema['~standard'] },
  response: { '~standard': UpsertPayloadRepSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
      })['~standard'],
    },
    response: { '~standard': FlagConfigApprovalRequestsResponseSchema['~standard'] },
  })

export const postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
      })['~standard'],
    },
    json: { '~standard': CreateFlagConfigApprovalRequestRequestSchema['~standard'] },
    response: { '~standard': FlagConfigApprovalRequestResponseSchema['~standard'] },
  })

export const postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsFlagCopyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key for the target environment'),
      })['~standard'],
    },
    json: { '~standard': CreateCopyFlagConfigApprovalRequestRequestSchema['~standard'] },
    response: { '~standard': FlagConfigApprovalRequestResponseSchema['~standard'] },
  })

export const getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The feature flag approval request ID'),
      })['~standard'],
    },
    response: { '~standard': FlagConfigApprovalRequestResponseSchema['~standard'] },
  })

export const deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The feature flag approval request ID'),
      })['~standard'],
    },
  })

export const patchApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The approval ID'),
      })['~standard'],
    },
    response: { '~standard': FlagConfigApprovalRequestResponseSchema['~standard'] },
  })

export const postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdApplyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The feature flag approval request ID'),
      })['~standard'],
    },
    json: { '~standard': PostApprovalRequestApplyRequestSchema['~standard'] },
    response: { '~standard': FlagConfigApprovalRequestResponseSchema['~standard'] },
  })

export const postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdReviewsHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The feature flag approval request ID'),
      })['~standard'],
    },
    json: { '~standard': PostApprovalRequestReviewRequestSchema['~standard'] },
    response: { '~standard': FlagConfigApprovalRequestResponseSchema['~standard'] },
  })

export const getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowersHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
      })['~standard'],
    },
    response: { '~standard': FlagFollowersGetRepSchema['~standard'] },
  })

export const putApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowersMemberIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        memberId: type('string').describe(
          'The memberId of the member to add as a follower of the flag. Reader roles can only add themselves.',
        ),
      })['~standard'],
    },
  })

export const deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowersMemberIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        memberId: type('string').describe(
          'The memberId of the member to remove as a follower of the flag. Reader roles can only remove themselves.',
        ),
      })['~standard'],
    },
  })

export const getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
      })['~standard'],
    },
    response: { '~standard': FeatureFlagScheduledChangesSchema['~standard'] },
  })

export const postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'ignoreConflicts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether to succeed (`true`) or fail (`false`) when these instructions conflict with existing scheduled changes',
          ),
      })['~standard'],
    },
    json: { '~standard': PostFlagScheduledChangesInputSchema['~standard'] },
    response: { '~standard': FeatureFlagScheduledChangeSchema['~standard'] },
  })

export const getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The scheduled change id'),
      })['~standard'],
    },
    response: { '~standard': FeatureFlagScheduledChangeSchema['~standard'] },
  })

export const deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The scheduled change id'),
      })['~standard'],
    },
  })

export const patchApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The scheduled change ID'),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'ignoreConflicts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether to succeed (`true`) or fail (`false`) when these new instructions conflict with existing scheduled changes',
          ),
      })['~standard'],
    },
    json: { '~standard': FlagScheduledChangesInputSchema['~standard'] },
    response: { '~standard': FeatureFlagScheduledChangeSchema['~standard'] },
  })

export const getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflowsHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'status?': type('string').describe(
          'Filter results by workflow status. Valid status filters are `active`, `completed`, and `failed`.',
        ),
        'sort?': type('string').describe(
          'A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `creationDate` or `stopDate`.',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The maximum number of workflows to return. Defaults to 20.'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
      })['~standard'],
    },
    response: { '~standard': CustomWorkflowsListingOutputSchema['~standard'] },
  })

export const postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflowsHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'templateKey?': type('string').describe(
          'The template key to apply as a starting point for the new workflow',
        ),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to call the endpoint in dry-run mode'),
      })['~standard'],
    },
    json: { '~standard': CustomWorkflowInputSchema['~standard'] },
    response: { '~standard': CustomWorkflowOutputSchema['~standard'] },
  })

export const getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflowsWorkflowIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        workflowId: type('string').describe('The workflow ID'),
      })['~standard'],
    },
    response: { '~standard': CustomWorkflowOutputSchema['~standard'] },
  })

export const deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflowsWorkflowIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        workflowId: type('string').describe('The workflow id'),
      })['~standard'],
    },
  })

export const postApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyMigrationSafetyIssuesHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        flagKey: type('string').describe('The migration flag key'),
        environmentKey: type('string').describe('The environment key'),
      })['~standard'],
    },
    json: { '~standard': FlagSempatchSchema['~standard'] },
    response: { '~standard': type(MigrationSafetyIssueRepSchema).array()['~standard'] },
  })

export const putApiV2ProjectsProjectKeyFlagsFlagKeyReleaseHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      flagKey: type('string').describe('The flag key'),
    })['~standard'],
  },
  json: { '~standard': CreatePipelineReleaseInputSchema['~standard'] },
  response: { '~standard': PipelineReleaseSchema['~standard'] },
})

export const putApiV2ProjectsProjectKeyFlagsFlagKeyReleasePhasesPhaseIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      flagKey: type('string').describe('The flag key'),
      phaseId: type('string').describe('The phase ID'),
    })['~standard'],
  },
  json: { '~standard': UpdatePhaseStatusInputSchema['~standard'] },
  response: { '~standard': PipelineReleaseSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyLayersHandler = defineHandler({
  param: {
    '~standard': type({ projectKey: type('string').describe('The project key') })['~standard'],
  },
  query: {
    '~standard': type({
      'filter?': type('string').describe(
        'A comma-separated list of filters. This endpoint only accepts filtering by `experimentKey`. The filter returns layers which include that experiment for the selected environment(s). For example: `filter=reservations.experimentKey contains expKey`.',
      ),
    })['~standard'],
  },
  response: { '~standard': LayerCollectionRepSchema['~standard'] },
})

export const postApiV2ProjectsProjectKeyLayersHandler = defineHandler({
  param: {
    '~standard': type({ projectKey: type('string').describe('The project key') })['~standard'],
  },
  json: { '~standard': LayerPostSchema['~standard'] },
  response: { '~standard': LayerRepSchema['~standard'] },
})

export const patchApiV2ProjectsProjectKeyLayersLayerKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      layerKey: type('string').describe('The layer key'),
    })['~standard'],
  },
  json: { '~standard': LayerPatchInputSchema['~standard'] },
  response: { '~standard': LayerRepSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyMetricGroupsHandler = defineHandler({
  param: {
    '~standard': type({ projectKey: type('string').describe('The project key') })['~standard'],
  },
  query: {
    '~standard': type({
      'filter?': type('string').describe(
        "Accepts filter by `experimentStatus`, `query`, `kind`, `hasConnections`, `maintainerIds`, and `maintainerTeamKey`. Example: `filter=experimentStatus equals 'running' and query equals 'test'`.",
      ),
      'sort?': type('string').describe(
        'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields.',
      ),
      'expand?': type('string').describe(
        'This parameter is reserved for future use and is not currently supported on this endpoint.',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The number of metric groups to return in the response. Defaults to 20. Maximum limit is 50.',
        ),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
        ),
    })['~standard'],
  },
  response: { '~standard': MetricGroupCollectionRepSchema['~standard'] },
})

export const postApiV2ProjectsProjectKeyMetricGroupsHandler = defineHandler({
  param: {
    '~standard': type({ projectKey: type('string').describe('The project key') })['~standard'],
  },
  json: { '~standard': MetricGroupPostSchema['~standard'] },
  response: { '~standard': MetricGroupRepSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyMetricGroupsMetricGroupKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      metricGroupKey: type('string').describe('The metric group key'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expand?': type('string').describe(
        'A comma-separated list of properties that can reveal additional information in the response.',
      ),
    })['~standard'],
  },
  response: { '~standard': MetricGroupRepSchema['~standard'] },
})

export const deleteApiV2ProjectsProjectKeyMetricGroupsMetricGroupKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      metricGroupKey: type('string').describe('The metric group key'),
    })['~standard'],
  },
})

export const patchApiV2ProjectsProjectKeyMetricGroupsMetricGroupKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      metricGroupKey: type('string').describe('The metric group key'),
    })['~standard'],
  },
  json: { '~standard': JSONPatchSchema['~standard'] },
  response: { '~standard': MetricGroupRepSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyReleasePipelinesHandler = defineHandler({
  param: {
    '~standard': type({ projectKey: type('string').describe('The project key') })['~standard'],
  },
  query: {
    '~standard': type({
      'filter?': type('string').describe(
        'A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields.',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The maximum number of items to return. Defaults to 20.'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
        ),
    })['~standard'],
  },
  response: { '~standard': ReleasePipelineCollectionSchema['~standard'] },
})

export const postApiV2ProjectsProjectKeyReleasePipelinesHandler = defineHandler({
  param: {
    '~standard': type({ projectKey: type('string').describe('The project key') })['~standard'],
  },
  json: { '~standard': CreateReleasePipelineInputSchema['~standard'] },
  response: { '~standard': ReleasePipelineSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyReleasePipelinesPipelineKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      pipelineKey: type('string').describe('The release pipeline key'),
    })['~standard'],
  },
  response: { '~standard': ReleasePipelineSchema['~standard'] },
})

export const putApiV2ProjectsProjectKeyReleasePipelinesPipelineKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      pipelineKey: type('string').describe('The release pipeline key'),
    })['~standard'],
  },
  json: { '~standard': UpdateReleasePipelineInputSchema['~standard'] },
  response: { '~standard': ReleasePipelineSchema['~standard'] },
})

export const deleteApiV2ProjectsProjectKeyReleasePipelinesPipelineKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      pipelineKey: type('string').describe('The release pipeline key'),
    })['~standard'],
  },
})

export const getApiV2ProjectsProjectKeyReleasePipelinesPipelineKeyReleasesHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      pipelineKey: type('string').describe('The pipeline key'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'filter?': type('string').describe(
        'Accepts filter by `status` and `activePhaseId`. `status` can take a value of `completed` or `active`. `activePhaseId` takes a UUID and will filter results down to releases active on the specified phase. Providing `status equals completed` along with an `activePhaseId` filter will return an error as they are disjoint sets of data. The combination of `status equals active` and `activePhaseId` will return the same results as `activePhaseId` alone.',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The maximum number of items to return. Defaults to 20.'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
        ),
    })['~standard'],
  },
  response: { '~standard': PipelineReleaseProgressionCollectionSchema['~standard'] },
})

export const getApiV2PublicIpListHandler = defineHandler({
  response: { '~standard': IpListSchema['~standard'] },
})

export const getApiV2RolesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The maximum number of custom roles to return. Defaults to 20.'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
        ),
    })['~standard'],
  },
  response: { '~standard': CustomRolesSchema['~standard'] },
})

export const postApiV2RolesHandler = defineHandler({
  json: { '~standard': CustomRolePostSchema['~standard'] },
  response: { '~standard': CustomRoleSchema['~standard'] },
})

export const getApiV2RolesCustomRoleKeyHandler = defineHandler({
  param: {
    '~standard': type({ customRoleKey: type('string').describe('The custom role key or ID') })[
      '~standard'
    ],
  },
  response: { '~standard': CustomRoleSchema['~standard'] },
})

export const deleteApiV2RolesCustomRoleKeyHandler = defineHandler({
  param: {
    '~standard': type({ customRoleKey: type('string').describe('The custom role key') })[
      '~standard'
    ],
  },
})

export const patchApiV2RolesCustomRoleKeyHandler = defineHandler({
  param: {
    '~standard': type({ customRoleKey: type('string').describe('The custom role key') })[
      '~standard'
    ],
  },
  json: { '~standard': PatchWithCommentSchema['~standard'] },
  response: { '~standard': CustomRoleSchema['~standard'] },
})

export const getApiV2SegmentsProjectKeyEnvironmentKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of segments to return. Defaults to 20.'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
        ),
      'sort?': type('string').describe(
        "Accepts sorting order and fields. Fields can be comma separated. Possible fields are 'creationDate', 'name', 'lastModified'. Example: `sort=name` sort by names ascending or `sort=-name,creationDate` sort by names descending and creationDate ascending.",
      ),
      'filter?': type('string').describe(
        "Accepts filter by `excludedKeys`, `external`, `includedKeys`, `query`, `tags`, `unbounded`, `view`. To learn more about the filter syntax, read the  'Filtering segments' section above.",
      ),
    })['~standard'],
  },
  response: { '~standard': UserSegmentsSchema['~standard'] },
})

export const postApiV2SegmentsProjectKeyEnvironmentKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
    })['~standard'],
  },
  json: { '~standard': SegmentBodySchema['~standard'] },
  response: { '~standard': UserSegmentSchema['~standard'] },
})

export const getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
      segmentKey: type('string').describe('The segment key'),
    })['~standard'],
  },
  response: { '~standard': UserSegmentSchema['~standard'] },
})

export const deleteApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
      segmentKey: type('string').describe('The segment key'),
    })['~standard'],
  },
})

export const patchApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
      segmentKey: type('string').describe('The segment key'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If true, the patch will be validated but not persisted. Returns a preview of the segment after the patch is applied.',
        ),
    })['~standard'],
  },
  json: { '~standard': PatchWithCommentSchema['~standard'] },
  response: { '~standard': UserSegmentSchema['~standard'] },
})

export const postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyContextsHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
      segmentKey: type('string').describe('The segment key'),
    })['~standard'],
  },
  json: { '~standard': SegmentUserStateSchema['~standard'] },
})

export const getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyContextsContextKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
        contextKey: type('string').describe('The context key'),
      })['~standard'],
    },
    response: { '~standard': BigSegmentTargetSchema['~standard'] },
  })

export const postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyExportsHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
      segmentKey: type('string').describe('The segment key'),
    })['~standard'],
  },
})

export const getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyExportsExportIDHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
        exportID: type('string').describe('The export ID'),
      })['~standard'],
    },
    response: { '~standard': ExportSchema['~standard'] },
  })

export const postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyImportsHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
      segmentKey: type('string').describe('The segment key'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'file?': type('File').describe('CSV file containing keys'),
      'mode?': type('string').describe('Import mode. Use either `merge` or `replace`'),
      'waitOnApprovals?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether to wait for approvals before processing the import'),
    })['~standard'],
  },
})

export const getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyImportsImportIDHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
        importID: type('string').describe('The import ID'),
      })['~standard'],
    },
    response: { '~standard': ImportSchema['~standard'] },
  })

export const postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyUsersHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
      segmentKey: type('string').describe('The segment key'),
    })['~standard'],
  },
  json: { '~standard': SegmentUserStateSchema['~standard'] },
})

export const getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyUsersUserKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
      segmentKey: type('string').describe('The segment key'),
      userKey: type('string').describe('The user key'),
    })['~standard'],
  },
  response: { '~standard': BigSegmentTargetSchema['~standard'] },
})

export const getApiV2SegmentsProjectKeySegmentKeyExpiringTargetsEnvironmentKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
      })['~standard'],
    },
    response: { '~standard': ExpiringTargetGetResponseSchema['~standard'] },
  })

export const patchApiV2SegmentsProjectKeySegmentKeyExpiringTargetsEnvironmentKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
      })['~standard'],
    },
    json: { '~standard': PatchSegmentExpiringTargetInputRepSchema['~standard'] },
    response: { '~standard': ExpiringTargetPatchResponseSchema['~standard'] },
  })

export const getApiV2SegmentsProjectKeySegmentKeyExpiringUserTargetsEnvironmentKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
      })['~standard'],
    },
    response: { '~standard': ExpiringUserTargetGetResponseSchema['~standard'] },
  })

export const patchApiV2SegmentsProjectKeySegmentKeyExpiringUserTargetsEnvironmentKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
      })['~standard'],
    },
    json: { '~standard': PatchSegmentRequestSchema['~standard'] },
    response: { '~standard': ExpiringUserTargetPatchResponseSchema['~standard'] },
  })

export const getApiV2TeamsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of teams to return in the response. Defaults to 20.'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
        ),
      'filter?': type('string').describe(
        'A comma-separated list of filters. Each filter is constructed as `field:value`.',
      ),
      'sort?': type('string').describe(
        'A comma-separated list of fields to sort by. Fields are sorted in ascending order by default. Prefix a field with `-` to sort in descending order. Supported fields: `name`, `memberCount`.',
      ),
      'expand?': type('string').describe(
        'A comma-separated list of properties that can reveal additional information in the response.',
      ),
    })['~standard'],
  },
  response: { '~standard': TeamsSchema['~standard'] },
})

export const postApiV2TeamsHandler = defineHandler({
  query: {
    '~standard': type({
      'expand?': type('string').describe(
        'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
      ),
    })['~standard'],
  },
  json: { '~standard': TeamPostInputSchema['~standard'] },
  response: { '~standard': TeamSchema['~standard'] },
})

export const patchApiV2TeamsHandler = defineHandler({
  json: { '~standard': TeamsPatchInputSchema['~standard'] },
  response: { '~standard': BulkEditTeamsRepSchema['~standard'] },
})

export const getApiV2TeamsTeamKeyHandler = defineHandler({
  param: { '~standard': type({ teamKey: type('string').describe('The team key.') })['~standard'] },
  query: {
    '~standard': type({
      'expand?': type('string').describe(
        'A comma-separated list of properties that can reveal additional information in the response.',
      ),
    })['~standard'],
  },
  response: { '~standard': TeamSchema['~standard'] },
})

export const deleteApiV2TeamsTeamKeyHandler = defineHandler({
  param: { '~standard': type({ teamKey: type('string').describe('The team key') })['~standard'] },
})

export const patchApiV2TeamsTeamKeyHandler = defineHandler({
  param: { '~standard': type({ teamKey: type('string').describe('The team key') })['~standard'] },
  query: {
    '~standard': type({
      'expand?': type('string').describe(
        'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
      ),
    })['~standard'],
  },
  json: { '~standard': TeamPatchInputSchema['~standard'] },
  response: { '~standard': TeamSchema['~standard'] },
})

export const getApiV2TeamsTeamKeyMaintainersHandler = defineHandler({
  param: { '~standard': type({ teamKey: type('string').describe('The team key') })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of maintainers to return in the response. Defaults to 20.'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
        ),
    })['~standard'],
  },
  response: { '~standard': TeamMaintainersSchema['~standard'] },
})

export const postApiV2TeamsTeamKeyMembersHandler = defineHandler({
  param: { '~standard': type({ teamKey: type('string').describe('The team key') })['~standard'] },
  form: {
    '~standard': type({ 'file?': type('File').describe('CSV file containing email addresses') })[
      '~standard'
    ],
  },
  response: { '~standard': TeamImportsRepSchema['~standard'] },
})

export const getApiV2TeamsTeamKeyRolesHandler = defineHandler({
  param: { '~standard': type({ teamKey: type('string').describe('The team key') })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of roles to return in the response. Defaults to 20.'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
        ),
    })['~standard'],
  },
  response: { '~standard': TeamCustomRolesSchema['~standard'] },
})

export const getApiV2TemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'summary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether the entire template object or just a summary should be returned'),
      'search?': type('string').describe(
        'The substring in either the name or description of a template',
      ),
    })['~standard'],
  },
  response: { '~standard': WorkflowTemplatesListingOutputRepSchema['~standard'] },
})

export const postApiV2TemplatesHandler = defineHandler({
  json: { '~standard': CreateWorkflowTemplateInputSchema['~standard'] },
  response: { '~standard': WorkflowTemplateOutputSchema['~standard'] },
})

export const deleteApiV2TemplatesTemplateKeyHandler = defineHandler({
  param: {
    '~standard': type({ templateKey: type('string').describe('The template key') })['~standard'],
  },
})

export const getApiV2TokensHandler = defineHandler({
  query: {
    '~standard': type({
      'showAll?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "If set to true, and the authentication access token has the 'Admin' role, personal access tokens for all members will be retrieved.",
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of access tokens to return in the response. Defaults to 25.'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
        ),
    })['~standard'],
  },
  response: { '~standard': TokensSchema['~standard'] },
})

export const postApiV2TokensHandler = defineHandler({
  json: { '~standard': AccessTokenPostSchema['~standard'] },
  response: { '~standard': TokenSchema['~standard'] },
})

export const getApiV2TokensIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The ID of the access token') })['~standard'],
  },
  response: { '~standard': TokenSchema['~standard'] },
})

export const deleteApiV2TokensIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The ID of the access token to update') })[
      '~standard'
    ],
  },
})

export const patchApiV2TokensIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The ID of the access token to update') })[
      '~standard'
    ],
  },
  json: { '~standard': JSONPatchSchema['~standard'] },
  response: { '~standard': TokenSchema['~standard'] },
})

export const postApiV2TokensIdResetHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The ID of the access token to update') })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'expiry?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'An expiration time for the old token key, expressed as a Unix epoch time in milliseconds. By default, the token will expire immediately.',
        ),
    })['~standard'],
  },
  response: { '~standard': TokenSchema['~standard'] },
})

export const getApiV2UsageAiRunsHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
      ),
      'to?': type('string').describe(
        'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
      ),
      'projectKey?': type('string').describe(
        'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      ),
      'environmentKey?': type('string').describe(
        'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
      ),
      'sdkName?': type('string').describe(
        'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
      ),
      'sdkVersion?': type('string').describe(
        'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
      ),
      'sdkType?': type('string').describe(
        'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
      ),
      'groupBy?': type('string').describe(
        'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkVersion`, `sdkType`.',
      ),
      'aggregationType?': type('string').describe(
        'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
      ),
      'granularity?': type('string').describe(
        'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
      ),
    })['~standard'],
  },
  response: { '~standard': SeriesListRepSchema['~standard'] },
})

export const getApiV2UsageClientsideContextsHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
      ),
      'to?': type('string').describe(
        'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
      ),
      'projectKey?': type('string').describe(
        'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      ),
      'environmentKey?': type('string').describe(
        'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
      ),
      'contextKind?': type('string').describe(
        'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
      ),
      'sdkName?': type('string').describe(
        'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
      ),
      'anonymous?': type('string').describe(
        'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
      ),
      'groupBy?': type('string').describe(
        'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
      ),
      'aggregationType?': type('string').describe(
        'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
      ),
      'granularity?': type('string').describe(
        'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
      ),
    })['~standard'],
  },
  response: { '~standard': SeriesListRepSchema['~standard'] },
})

export const getApiV2UsageClientsideMauHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
      ),
      'to?': type('string').describe(
        'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
      ),
      'projectKey?': type('string').describe(
        'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      ),
      'environmentKey?': type('string').describe(
        'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
      ),
      'sdkName?': type('string').describe(
        'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
      ),
      'anonymous?': type('string').describe(
        'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
      ),
      'groupBy?': type('string').describe(
        'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
      ),
      'aggregationType?': type('string').describe(
        'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
      ),
      'granularity?': type('string').describe(
        'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
      ),
    })['~standard'],
  },
  response: { '~standard': SeriesListRepSchema['~standard'] },
})

export const getApiV2UsageDataExportEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
      ),
      'to?': type('string').describe(
        'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
      ),
      'projectKey?': type('string').describe(
        "A project key to filter results by. Without `groupBy=projectId`, filters to the project's current environments so retained pre-materialization usage remains visible. Can be specified multiple times, one query parameter per project key.",
      ),
      'environmentKey?': type('string').describe(
        'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
      ),
      'eventKind?': type('string').describe(
        'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
      ),
      'destinationKind?': type('string').describe(
        'A Streaming configuration kind to filter results by. Values preserve raw product identity; `snowflake` is legacy Streaming Snowflake and is distinct from Warehouse `snowflake-v2`. Can be specified multiple times.<br/>Valid values: `kinesis`, `google-pubsub`, `mparticle`, `segment`, `azure-event-hubs`, `snowflake`, `unknown`.',
      ),
      'groupBy?': type('string').describe(
        "If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension. `projectId` requires one or more explicit `projectKey` filters and is capped at 100 selected projects. `destinationId` returns one series per streaming destination with `destinationName` metadata, plus `destinationViewable` when the destination is in the current configuration. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. A destination ID absent from the current configuration is named `Unknown historical destination`. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.<br/>Valid values: `projectId`, `environmentId`, `eventKind`, `destinationKind`, `destinationId`.",
      ),
      'aggregationType?': type('string').describe(
        'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
      ),
      'granularity?': type('string').describe(
        'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
      ),
    })['~standard'],
  },
  response: { '~standard': DataExportSeriesListRepSchema['~standard'] },
})

export const getApiV2UsageEvaluationsProjectKeyEnvironmentKeyFeatureFlagKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
      featureFlagKey: type('string').describe('The feature flag key'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
      ),
      'to?': type('string').describe(
        'The series of data returned ends at this timestamp. Defaults to the current time.',
      ),
      'tz?': type('string').describe(
        'The timezone to use for breaks between days when returning daily data.',
      ),
    })['~standard'],
  },
  response: { '~standard': SeriesListRepSchema['~standard'] },
})

export const getApiV2UsageEventsTypeHandler = defineHandler({
  param: {
    '~standard': type({
      type: type('string').describe(
        'The type of event to retrieve. Must be either `received` or `published`.',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The series of data returned starts from this timestamp. Defaults to 24 hours ago.',
      ),
      'to?': type('string').describe(
        'The series of data returned ends at this timestamp. Defaults to the current time.',
      ),
    })['~standard'],
  },
  response: { '~standard': SeriesListRepSchema['~standard'] },
})

export const getApiV2UsageExperimentationEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
      ),
      'to?': type('string').describe(
        'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
      ),
      'projectKey?': type('string').describe(
        "A project key to filter results by. Without `environmentKey`, filters to the project's current environments. Can be specified multiple times, one query parameter per project key.",
      ),
      'environmentKey?': type('string').describe(
        'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
      ),
      'eventKey?': type('string').describe(
        'An event key to filter results by. Can be specified multiple times, one query parameter per event key.',
      ),
      'eventKind?': type('string').describe(
        'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
      ),
      'groupBy?': type('string').describe(
        'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `environmentId`, `eventKey`, `eventKind`.',
      ),
      'aggregationType?': type('string').describe(
        'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
      ),
      'granularity?': type('string').describe(
        'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
      ),
    })['~standard'],
  },
  response: { '~standard': SeriesListRepSchema['~standard'] },
})

export const getApiV2UsageExperimentationKeysHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
      ),
      'to?': type('string').describe(
        'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
      ),
      'projectKey?': type('string').describe(
        'A project key to filter results by. Without `environmentKey`, filters by project, including projects that currently have no environments. Can be specified multiple times, one query parameter per project key.',
      ),
      'environmentKey?': type('string').describe(
        'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
      ),
      'experimentId?': type('string').describe(
        'An experiment ID to filter results by. Can be specified multiple times, one query parameter per experiment ID.',
      ),
      'groupBy?': type('string').describe(
        'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `experimentId`.',
      ),
      'aggregationType?': type('string').describe(
        'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
      ),
      'granularity?': type('string').describe(
        'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
      ),
    })['~standard'],
  },
  response: { '~standard': SeriesListRepSchema['~standard'] },
})

export const getApiV2UsageMauHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
      ),
      'to?': type('string').describe(
        'The series of data returned ends at this timestamp. Defaults to the current time.',
      ),
      'project?': type('string').describe(
        'A project key to filter results to. Can be specified multiple times, one query parameter per project key, to view data for multiple projects.',
      ),
      'environment?': type('string').describe(
        'An environment key to filter results to. When using this parameter, exactly one project key must also be set. Can be specified multiple times as separate query parameters to view data for multiple environments within a single project.',
      ),
      'sdktype?': type('string').describe(
        'An SDK type to filter results to. Can be specified multiple times, one query parameter per SDK type. Valid values: client, server',
      ),
      'sdk?': type('string').describe(
        'An SDK name to filter results to. Can be specified multiple times, one query parameter per SDK.',
      ),
      'anonymous?': type('string').describe(
        'If specified, filters results to either anonymous or nonanonymous users.',
      ),
      'groupby?': type('string').describe(
        'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions (for example, to group by both project and SDK). Valid values: project, environment, sdktype, sdk, anonymous, contextKind, sdkAppId',
      ),
      'aggregationType?': type('string').describe(
        'If specified, queries for rolling 30-day, month-to-date, or daily incremental counts. Default is rolling 30-day. Valid values: rolling_30d, month_to_date, daily_incremental',
      ),
      'contextKind?': type('string').describe(
        'Filters results to the specified context kinds. Can be specified multiple times, one query parameter per context kind. If not set, queries for the user context kind.',
      ),
    })['~standard'],
  },
  response: { '~standard': SeriesListRepSchema['~standard'] },
})

export const getApiV2UsageMauBycategoryHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
      ),
      'to?': type('string').describe(
        'The series of data returned ends at this timestamp. Defaults to the current time.',
      ),
    })['~standard'],
  },
  response: { '~standard': SeriesListRepSchema['~standard'] },
})

export const getApiV2UsageMauSdksHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The data returned starts from this timestamp. Defaults to seven days ago. The timestamp is in Unix milliseconds, for example, 1656694800000.',
      ),
      'to?': type('string').describe(
        'The data returned ends at this timestamp. Defaults to the current time. The timestamp is in Unix milliseconds, for example, 1657904400000.',
      ),
      'sdktype?': type('string').describe(
        'The type of SDK with monthly active users (MAU) to list. Must be either `client` or `server`.',
      ),
    })['~standard'],
  },
  response: { '~standard': SdkListRepSchema['~standard'] },
})

export const getApiV2UsageObservabilityErrorsHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
      ),
      'to?': type('string').describe(
        'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
      ),
      'projectKey?': type('string').describe(
        'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      ),
      'granularity?': type('string').describe(
        'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
      ),
      'aggregationType?': type('string').describe(
        'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
      ),
    })['~standard'],
  },
  response: { '~standard': SeriesListRepSchema['~standard'] },
})

export const getApiV2UsageObservabilityLogsHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
      ),
      'to?': type('string').describe(
        'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
      ),
      'projectKey?': type('string').describe(
        'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      ),
      'granularity?': type('string').describe(
        'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
      ),
      'aggregationType?': type('string').describe(
        'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
      ),
    })['~standard'],
  },
  response: { '~standard': SeriesListRepSchema['~standard'] },
})

export const getApiV2UsageObservabilityMetricsHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
      ),
      'to?': type('string').describe(
        'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
      ),
      'projectKey?': type('string').describe(
        'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      ),
      'granularity?': type('string').describe(
        'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `hourly`, `daily`, and `monthly`; **average** supports `hourly`, `daily`, and `monthly`.',
      ),
      'aggregationType?': type('string').describe(
        'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `average`.',
      ),
    })['~standard'],
  },
  response: { '~standard': SeriesListRepSchema['~standard'] },
})

export const getApiV2UsageObservabilitySessionsHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
      ),
      'to?': type('string').describe(
        'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
      ),
      'projectKey?': type('string').describe(
        'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      ),
      'granularity?': type('string').describe(
        'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
      ),
      'aggregationType?': type('string').describe(
        'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
      ),
    })['~standard'],
  },
  response: { '~standard': SeriesListRepSchema['~standard'] },
})

export const getApiV2UsageObservabilityTracesHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
      ),
      'to?': type('string').describe(
        'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
      ),
      'projectKey?': type('string').describe(
        'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      ),
      'granularity?': type('string').describe(
        'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
      ),
      'aggregationType?': type('string').describe(
        'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
      ),
    })['~standard'],
  },
  response: { '~standard': SeriesListRepSchema['~standard'] },
})

export const getApiV2UsageSdkVersionsAllHandler = defineHandler({
  query: {
    '~standard': type({
      'environmentId?': type('string').describe('Filter to a specific environment ID.'),
      'projectId?': type('string').describe('Filter to a specific project ID.'),
      'sdkName?': type('string').describe('Filter to a specific SDK name.'),
      'sdkType?': type('string').describe(
        "Filter to a specific SDK type (for example, 'server', 'browser', 'mobile').",
      ),
      'sdkAppId?': type('string').describe('Filter to a specific SDK application ID.'),
      'connectionType?': type('string').describe(
        "Filter to a specific connection type (for example, 'direct', 'proxy').",
      ),
    })['~standard'],
  },
  response: { '~standard': type(SdkVersionDetailsRepSchema).array()['~standard'] },
})

export const getApiV2UsageSdkVersionsDetailsHandler = defineHandler({
  response: { '~standard': type(SdkVersionDetailsRepSchema).array()['~standard'] },
})

export const getApiV2UsageServersideContextsHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
      ),
      'to?': type('string').describe(
        'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
      ),
      'projectKey?': type('string').describe(
        'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      ),
      'environmentKey?': type('string').describe(
        'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
      ),
      'contextKind?': type('string').describe(
        'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
      ),
      'sdkName?': type('string').describe(
        'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
      ),
      'anonymous?': type('string').describe(
        'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
      ),
      'groupBy?': type('string').describe(
        'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
      ),
      'aggregationType?': type('string').describe(
        'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
      ),
      'granularity?': type('string').describe(
        'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
      ),
    })['~standard'],
  },
  response: { '~standard': SeriesListRepSchema['~standard'] },
})

export const getApiV2UsageServiceConnectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
      ),
      'to?': type('string').describe(
        'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
      ),
      'projectKey?': type('string').describe(
        'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      ),
      'environmentKey?': type('string').describe(
        'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
      ),
      'connectionType?': type('string').describe(
        'A connection type to filter results by. Can be specified multiple times, one query parameter per connection type.',
      ),
      'relayVersion?': type('string').describe(
        'A relay version to filter results by. Can be specified multiple times, one query parameter per relay version.',
      ),
      'sdkName?': type('string').describe(
        'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
      ),
      'sdkVersion?': type('string').describe(
        'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
      ),
      'sdkType?': type('string').describe(
        'Deprecated. This endpoint reports server-side connections only, so `server` is the only value that returns data and omitting the parameter is equivalent. Any other value returns an empty series. To report client-side connections, use `GET /api/v2/usage/streams/{source}`.',
      ),
      'sdkAppId?': type('string').describe(
        'An SDK app ID to filter results by. Can be specified multiple times, one query parameter per SDK app ID.',
      ),
      'groupBy?': type('string').describe(
        'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `connectionType`, `relayVersion`, `sdkName`, `sdkVersion`, `sdkAppId`.<br/>`sdkType` is no longer offered: this endpoint reports server-side connections only, so grouping by it returns a single group. It is still accepted, for compatibility.',
      ),
      'aggregationType?': type('string').describe(
        'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
      ),
      'granularity?': type('string').describe(
        'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
      ),
    })['~standard'],
  },
  response: { '~standard': SeriesListRepFloatSchema['~standard'] },
})

export const getApiV2UsageStreamsSourceHandler = defineHandler({
  param: {
    '~standard': type({
      source: type('string').describe(
        'The source of streaming connections to describe. Must be either `client` or `server`.',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
      ),
      'to?': type('string').describe(
        'The series of data returned ends at this timestamp. Defaults to the current time.',
      ),
      'tz?': type('string').describe(
        'The timezone to use for breaks between days when returning daily data.',
      ),
    })['~standard'],
  },
  response: { '~standard': SeriesListRepSchema['~standard'] },
})

export const getApiV2UsageStreamsSourceBysdkversionHandler = defineHandler({
  param: {
    '~standard': type({
      source: type('string').describe(
        'The source of streaming connections to describe. Must be either `client` or `server`.',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The series of data returned starts from this timestamp. Defaults to 24 hours ago.',
      ),
      'to?': type('string').describe(
        'The series of data returned ends at this timestamp. Defaults to the current time.',
      ),
      'tz?': type('string').describe(
        'The timezone to use for breaks between days when returning daily data.',
      ),
      'sdk?': type('string').describe(
        'If included, this filters the returned series to only those that match this SDK name.',
      ),
      'version?': type('string').describe(
        'If included, this filters the returned series to only those that match this SDK version.',
      ),
    })['~standard'],
  },
  response: { '~standard': SeriesListRepSchema['~standard'] },
})

export const getApiV2UsageStreamsSourceSdkversionsHandler = defineHandler({
  param: {
    '~standard': type({
      source: type('string').describe(
        'The source of streaming connections to describe. Must be either `client` or `server`.',
      ),
    })['~standard'],
  },
  response: { '~standard': SdkVersionListRepSchema['~standard'] },
})

export const getApiV2UsageTotalContextsHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
      ),
      'to?': type('string').describe(
        'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
      ),
      'projectKey?': type('string').describe(
        'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      ),
      'environmentKey?': type('string').describe(
        'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
      ),
      'contextKind?': type('string').describe(
        'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
      ),
      'sdkName?': type('string').describe(
        'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
      ),
      'sdkType?': type('string').describe(
        'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
      ),
      'anonymous?': type('string').describe(
        'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
      ),
      'groupBy?': type('string').describe(
        'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
      ),
      'aggregationType?': type('string').describe(
        'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
      ),
      'granularity?': type('string').describe(
        'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
      ),
    })['~standard'],
  },
  response: { '~standard': SeriesListRepSchema['~standard'] },
})

export const getApiV2UsageTotalMauHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
      ),
      'to?': type('string').describe(
        'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
      ),
      'projectKey?': type('string').describe(
        'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      ),
      'environmentKey?': type('string').describe(
        'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
      ),
      'sdkName?': type('string').describe(
        'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
      ),
      'sdkType?': type('string').describe(
        'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
      ),
      'anonymous?': type('string').describe(
        'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
      ),
      'groupBy?': type('string').describe(
        'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
      ),
      'aggregationType?': type('string').describe(
        'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
      ),
      'granularity?': type('string').describe(
        'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
      ),
    })['~standard'],
  },
  response: { '~standard': SeriesListRepSchema['~standard'] },
})

export const getApiV2UsageVegaAiHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
      ),
      'to?': type('string').describe(
        'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
      ),
      'projectKey?': type('string').describe(
        'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      ),
      'granularity?': type('string').describe(
        'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
      ),
      'aggregationType?': type('string').describe(
        'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
      ),
    })['~standard'],
  },
  response: { '~standard': SeriesListRepSchema['~standard'] },
})

export const getApiV2UsageWarehouseExportHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type('string').describe(
        'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
      ),
      'to?': type('string').describe(
        'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
      ),
      'projectKey?': type('string').describe(
        'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      ),
      'environmentKey?': type('string').describe(
        'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
      ),
      'destinationKind?': type('string').describe(
        'A Warehouse configuration kind to filter results by. Cannot be combined with `destination`. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`, `s3`.',
      ),
      'destination?': type('string').describe(
        'A Warehouse configuration kind to filter results by. Cannot be combined with `destinationKind`. Existing behavior is unchanged. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`.',
      ),
      'groupBy?': type('string').describe(
        "If specified, returns data for each distinct value of the given field. Can be specified multiple times.<br/>Valid values: `projectId`, `environmentId`, `destination`, `destinationKind`, `destinationId`. `destination` and `destinationKind` return the same raw Warehouse configuration kinds. `destinationId` returns one series per warehouse destination with `destinationName` metadata. When a current destination you can view matches, its `destinationId` is the LaunchDarkly destination ID, with `destinationViewable`. Otherwise, it is the warehouse provider's destination ID, named `Unknown destination`. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.",
      ),
      'aggregationType?': type('string').describe(
        'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
      ),
      'granularity?': type('string').describe(
        'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
      ),
    })['~standard'],
  },
  response: { '~standard': DataExportSeriesListRepSchema['~standard'] },
})

export const getApiV2UserSearchProjectKeyEnvironmentKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'q?': type('string').describe(
        'Full-text search for users based on name, first name, last name, e-mail address, or key',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
        ),
      'searchAfter?': type('string').describe(
        'Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead.',
      ),
      'filter?': type('string').describe(
        'A comma-separated list of user attribute filters. Each filter is in the form of attributeKey:attributeValue',
      ),
    })['~standard'],
  },
  response: { '~standard': UsersSchema['~standard'] },
})

export const getApiV2UsersProjectKeyEnvironmentKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of elements to return per page'),
      'searchAfter?': type('string').describe(
        'Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead.',
      ),
    })['~standard'],
  },
  response: { '~standard': UsersRepSchema['~standard'] },
})

export const getApiV2UsersProjectKeyEnvironmentKeyUserKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
      userKey: type('string').describe('The user key'),
    })['~standard'],
  },
  response: { '~standard': UserRecordSchema['~standard'] },
})

export const getApiV2UsersProjectKeyEnvironmentKeyUserKeyFlagsHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
      userKey: type('string').describe('The user key'),
    })['~standard'],
  },
  response: { '~standard': UserFlagSettingsSchema['~standard'] },
})

export const getApiV2UsersProjectKeyEnvironmentKeyUserKeyFlagsFeatureFlagKeyHandler = defineHandler(
  {
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        userKey: type('string').describe('The user key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      })['~standard'],
    },
    response: { '~standard': UserFlagSettingSchema['~standard'] },
  },
)

export const putApiV2UsersProjectKeyEnvironmentKeyUserKeyFlagsFeatureFlagKeyHandler = defineHandler(
  {
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        userKey: type('string').describe('The user key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      })['~standard'],
    },
    json: { '~standard': ValuePutSchema['~standard'] },
  },
)

export const getApiV2UsersProjectKeyUserKeyExpiringUserTargetsEnvironmentKeyHandler = defineHandler(
  {
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        userKey: type('string').describe('The user key'),
        environmentKey: type('string').describe('The environment key'),
      })['~standard'],
    },
    response: { '~standard': ExpiringUserTargetGetResponseSchema['~standard'] },
  },
)

export const patchApiV2UsersProjectKeyUserKeyExpiringUserTargetsEnvironmentKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: type('string').describe('The project key'),
        userKey: type('string').describe('The user key'),
        environmentKey: type('string').describe('The environment key'),
      })['~standard'],
    },
    json: { '~standard': PatchUsersRequestSchema['~standard'] },
    response: { '~standard': ExpiringUserTargetPatchResponseSchema['~standard'] },
  })

export const getApiV2VersionsHandler = defineHandler({
  response: { '~standard': VersionsRepSchema['~standard'] },
})

export const getApiV2WebhooksHandler = defineHandler({
  response: { '~standard': WebhooksSchema['~standard'] },
})

export const postApiV2WebhooksHandler = defineHandler({
  json: { '~standard': WebhookPostSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getApiV2WebhooksIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The ID of the webhook') })['~standard'],
  },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const deleteApiV2WebhooksIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The ID of the webhook to delete') })[
      '~standard'
    ],
  },
})

export const patchApiV2WebhooksIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The ID of the webhook to update') })[
      '~standard'
    ],
  },
  json: { '~standard': JSONPatchSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getApiV2TagsHandler = defineHandler({
  query: {
    '~standard': type({
      'kind?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'pre?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'asOf?': 'string',
    })['~standard'],
  },
  response: { '~standard': TagsCollectionSchema['~standard'] },
})

export const getApiV2UsageDataExportEventsProjectsRankingHandler = defineHandler({
  query: {
    '~standard': type({
      from: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      to: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'source?': 'string',
      'dimension?': 'string',
      'projectKey?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
  response: { '~standard': DataExportProjectRankingRepSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyAiConfigsConfigKeyTargetingHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', configKey: 'string' })['~standard'] },
  response: { '~standard': AIConfigTargetingSchema['~standard'] },
})

export const patchApiV2ProjectsProjectKeyAiConfigsConfigKeyTargetingHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', configKey: 'string' })['~standard'] },
  json: { '~standard': AIConfigTargetingPatchSchema['~standard'] },
  response: { '~standard': AIConfigTargetingSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyAiConfigsHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'sort?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
    })['~standard'],
  },
  response: { '~standard': AIConfigsSchema['~standard'] },
})

export const postApiV2ProjectsProjectKeyAiConfigsHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string' })['~standard'] },
  json: { '~standard': AIConfigPostSchema['~standard'] },
  response: { '~standard': AIConfigSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyAiConfigsConfigKeyHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', configKey: 'string' })['~standard'] },
  response: { '~standard': AIConfigSchema['~standard'] },
})

export const deleteApiV2ProjectsProjectKeyAiConfigsConfigKeyHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', configKey: 'string' })['~standard'] },
})

export const patchApiV2ProjectsProjectKeyAiConfigsConfigKeyHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', configKey: 'string' })['~standard'] },
  json: { '~standard': AIConfigPatchSchema['~standard'] },
  response: { '~standard': AIConfigSchema['~standard'] },
})

export const postApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', configKey: 'string' })['~standard'] },
  json: { '~standard': AIConfigVariationPostSchema['~standard'] },
  response: { '~standard': AIConfigVariationSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKeyHandler =
  defineHandler({
    param: {
      '~standard': type({ projectKey: 'string', configKey: 'string', variationKey: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': AIConfigVariationsResponseSchema['~standard'] },
  })

export const deleteApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKeyHandler =
  defineHandler({
    param: {
      '~standard': type({ projectKey: 'string', configKey: 'string', variationKey: 'string' })[
        '~standard'
      ],
    },
  })

export const patchApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKeyHandler =
  defineHandler({
    param: {
      '~standard': type({ projectKey: 'string', configKey: 'string', variationKey: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': AIConfigVariationPatchSchema['~standard'] },
    response: { '~standard': AIConfigVariationSchema['~standard'] },
  })

export const getApiV2ProjectsProjectKeyAiConfigsQuickStatsHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string' })['~standard'] },
  query: { '~standard': type({ env: 'string' })['~standard'] },
  response: { '~standard': QuickStatsSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyAiConfigsConfigKeyMetricsHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', configKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      from: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      to: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      env: 'string',
      'contextKind?': 'string',
      'contextKey?': 'string',
      'includeShadow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': MetricsSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyAiConfigsConfigKeyMetricsByVariationHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', configKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      from: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      to: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      env: 'string',
      'contextKind?': 'string',
      'contextKey?': 'string',
      'includeShadow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': MetricsByVariationSchema['~standard'] },
})

export const postApiV2ProjectsProjectKeyAiConfigsModelConfigsRestrictedHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string' })['~standard'] },
  json: { '~standard': RestrictedModelsRequestSchema['~standard'] },
  response: { '~standard': RestrictedModelsResponseSchema['~standard'] },
})

export const deleteApiV2ProjectsProjectKeyAiConfigsModelConfigsRestrictedHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string' })['~standard'] },
  json: { '~standard': RestrictedModelsRequestSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyAiConfigsModelConfigsHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'restricted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': 'string',
      'filter?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ModelConfigSchema).array()['~standard'] },
})

export const postApiV2ProjectsProjectKeyAiConfigsModelConfigsHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string' })['~standard'] },
  json: { '~standard': ModelConfigPostSchema['~standard'] },
  response: { '~standard': ModelConfigSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKeyHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', modelConfigKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'version?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': ModelConfigSchema['~standard'] },
})

export const deleteApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKeyHandler =
  defineHandler({
    param: { '~standard': type({ projectKey: 'string', modelConfigKey: 'string' })['~standard'] },
  })

export const patchApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKeyHandler = defineHandler(
  {
    param: { '~standard': type({ projectKey: 'string', modelConfigKey: 'string' })['~standard'] },
    json: { '~standard': ModelConfigPatchSchema['~standard'] },
    response: { '~standard': ModelConfigSchema['~standard'] },
  },
)

export const getApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKeyVersionsHandler =
  defineHandler({
    param: { '~standard': type({ projectKey: 'string', modelConfigKey: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    response: { '~standard': ModelConfigsSchema['~standard'] },
  })

export const getApiV2ProjectsProjectKeyAiToolsHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'sort?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
    })['~standard'],
  },
  response: { '~standard': AIToolsSchema['~standard'] },
})

export const postApiV2ProjectsProjectKeyAiToolsHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string' })['~standard'] },
  json: { '~standard': AIToolPostSchema['~standard'] },
  response: { '~standard': AIToolSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyAiToolsToolKeyVersionsHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', toolKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'sort?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AIToolsSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyAiToolsToolKeyReferencesHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', toolKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ToolReferencesSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyAiToolsToolKeyHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', toolKey: 'string' })['~standard'] },
  response: { '~standard': AIToolSchema['~standard'] },
})

export const deleteApiV2ProjectsProjectKeyAiToolsToolKeyHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', toolKey: 'string' })['~standard'] },
})

export const patchApiV2ProjectsProjectKeyAiToolsToolKeyHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', toolKey: 'string' })['~standard'] },
  json: { '~standard': AIToolPatchSchema['~standard'] },
  response: { '~standard': AIToolSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
    })['~standard'],
  },
  response: { '~standard': PromptSnippetsSchema['~standard'] },
})

export const postApiV2ProjectsProjectKeyAiConfigsPromptSnippetsHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string' })['~standard'] },
  json: { '~standard': PromptSnippetPostSchema['~standard'] },
  response: { '~standard': PromptSnippetSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', snippetKey: 'string' })['~standard'] },
  response: { '~standard': PromptSnippetSchema['~standard'] },
})

export const deleteApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', snippetKey: 'string' })['~standard'] },
})

export const patchApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', snippetKey: 'string' })['~standard'] },
  json: { '~standard': PromptSnippetPatchSchema['~standard'] },
  response: { '~standard': PromptSnippetSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyReferencesHandler =
  defineHandler({
    param: { '~standard': type({ projectKey: 'string', snippetKey: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    response: { '~standard': SnippetReferencesSchema['~standard'] },
  })

export const getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyVersionsHandler =
  defineHandler({
    param: { '~standard': type({ projectKey: 'string', snippetKey: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    response: { '~standard': PromptSnippetsSchema['~standard'] },
  })

export const getApiV2ProjectsProjectKeyAiConfigsSkillsHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': AgentSkillsSchema['~standard'] },
})

export const postApiV2ProjectsProjectKeyAiConfigsSkillsHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string' })['~standard'] },
  json: { '~standard': AgentSkillPostSchema['~standard'] },
  response: { '~standard': AgentSkillSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', skillKey: 'string' })['~standard'] },
  response: { '~standard': AgentSkillSchema['~standard'] },
})

export const deleteApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', skillKey: 'string' })['~standard'] },
})

export const patchApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', skillKey: 'string' })['~standard'] },
  json: { '~standard': AgentSkillPatchSchema['~standard'] },
  response: { '~standard': AgentSkillSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyReferencesHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', skillKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AgentSkillReferencesSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyVersionsHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', skillKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AgentSkillsSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyAgentGraphsHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
  response: { '~standard': AgentGraphsSchema['~standard'] },
})

export const postApiV2ProjectsProjectKeyAgentGraphsHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string' })['~standard'] },
  header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
  json: { '~standard': AgentGraphPostSchema['~standard'] },
  response: { '~standard': AgentGraphSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyAgentGraphsGraphKeyHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', graphKey: 'string' })['~standard'] },
  header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
  response: { '~standard': AgentGraphSchema['~standard'] },
})

export const deleteApiV2ProjectsProjectKeyAgentGraphsGraphKeyHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', graphKey: 'string' })['~standard'] },
  header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
})

export const patchApiV2ProjectsProjectKeyAgentGraphsGraphKeyHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', graphKey: 'string' })['~standard'] },
  header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
  json: { '~standard': AgentGraphPatchSchema['~standard'] },
  response: { '~standard': AgentGraphSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyAgentOptimizationsHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
    })['~standard'],
  },
  response: { '~standard': AgentOptimizationsSchema['~standard'] },
})

export const postApiV2ProjectsProjectKeyAgentOptimizationsHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string' })['~standard'] },
  json: { '~standard': AgentOptimizationPostSchema['~standard'] },
  response: { '~standard': AgentOptimizationSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', optimizationKey: 'string' })['~standard'] },
  response: { '~standard': AgentOptimizationSchema['~standard'] },
})

export const deleteApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', optimizationKey: 'string' })['~standard'] },
})

export const patchApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', optimizationKey: 'string' })['~standard'] },
  json: { '~standard': AgentOptimizationPatchSchema['~standard'] },
  response: { '~standard': AgentOptimizationSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResultsHandler =
  defineHandler({
    param: { '~standard': type({ projectKey: 'string', optimizationKey: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    response: { '~standard': AgentOptimizationResultsSchema['~standard'] },
  })

export const postApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResultsHandler =
  defineHandler({
    param: { '~standard': type({ projectKey: 'string', optimizationKey: 'string' })['~standard'] },
    json: { '~standard': AgentOptimizationResultPostSchema['~standard'] },
    response: { '~standard': AgentOptimizationResultSchema['~standard'] },
  })

export const getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyAllResultsHandler =
  defineHandler({
    param: { '~standard': type({ projectKey: 'string', optimizationKey: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    response: { '~standard': AgentOptimizationResultsSchema['~standard'] },
  })

export const getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRunsHandler = defineHandler(
  {
    param: { '~standard': type({ projectKey: 'string', optimizationKey: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    response: { '~standard': AgentOptimizationRunsSchema['~standard'] },
  },
)

export const deleteApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRunsRunIdHandler =
  defineHandler({
    param: {
      '~standard': type({ projectKey: 'string', optimizationKey: 'string', runId: 'string.uuid' })[
        '~standard'
      ],
    },
    header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
  })

export const getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRunsRunIdResultsHandler =
  defineHandler({
    param: {
      '~standard': type({ projectKey: 'string', optimizationKey: 'string', runId: 'string.uuid' })[
        '~standard'
      ],
    },
    response: { '~standard': AgentOptimizationResultsSchema['~standard'] },
  })

export const patchApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResultsResultIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: 'string',
        optimizationKey: 'string',
        resultId: 'string.uuid',
      })['~standard'],
    },
    json: { '~standard': AgentOptimizationResultPatchSchema['~standard'] },
    response: { '~standard': AgentOptimizationResultSchema['~standard'] },
  })

export const getApiV2AnnouncementsHandler = defineHandler({
  query: {
    '~standard': type({
      'status?': "'active' | 'inactive' | 'scheduled'",
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GetAnnouncementsPublic200ResponseSchema['~standard'] },
})

export const postApiV2AnnouncementsHandler = defineHandler({
  json: { '~standard': CreateAnnouncementBodySchema['~standard'] },
  response: { '~standard': AnnouncementResponseSchema['~standard'] },
})

export const deleteApiV2AnnouncementsAnnouncementIdHandler = defineHandler({
  param: { '~standard': type({ announcementId: 'string' })['~standard'] },
})

export const patchApiV2AnnouncementsAnnouncementIdHandler = defineHandler({
  param: { '~standard': type({ announcementId: 'string' })['~standard'] },
  json: { '~standard': AnnouncementJSONPatchSchema['~standard'] },
  response: { '~standard': AnnouncementResponseSchema['~standard'] },
})

export const getApiV2ApprovalRequestsProjectsProjectKeySettingsHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'environmentKey?': 'string',
      'resourceKind?': 'string',
      'expand?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
  response: { '~standard': ApprovalRequestSettingsSchema['~standard'] },
})

export const patchApiV2ApprovalRequestsProjectsProjectKeySettingsHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string' })['~standard'] },
  header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
  json: { '~standard': ApprovalRequestSettingsPatchSchema['~standard'] },
  response: { '~standard': ApprovalRequestSettingsSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyViewsHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'sort?': "'key' | 'name' | 'updatedAt'",
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'flagsSummary' | 'segmentsSummary' | 'metricsSummary' | 'aiConfigsSummary' | 'resourceSummary'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': ViewsSchema['~standard'] },
})

export const postApiV2ProjectsProjectKeyViewsHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string' })['~standard'] },
  json: { '~standard': ViewPostSchema['~standard'] },
  response: { '~standard': ViewSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyViewsViewKeyHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', viewKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'sort?': "'key' | 'name' | 'updatedAt'",
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'allFlags' | 'allSegments' | 'allMetrics' | 'allAIConfigs' | 'allResources' | 'maintainer' | 'flagsSummary' | 'segmentsSummary' | 'metricsSummary' | 'aiConfigsSummary' | 'resourceSummary'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': ViewSchema['~standard'] },
})

export const deleteApiV2ProjectsProjectKeyViewsViewKeyHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', viewKey: 'string' })['~standard'] },
})

export const patchApiV2ProjectsProjectKeyViewsViewKeyHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', viewKey: 'string' })['~standard'] },
  json: { '~standard': ViewPatchSchema['~standard'] },
  response: { '~standard': ViewSchema['~standard'] },
})

export const postApiV2ProjectsProjectKeyViewsViewKeyLinkResourceTypeHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: 'string',
      viewKey: 'string',
      resourceType: "'flags' | 'segments' | 'aiConfigs'",
    })['~standard'],
  },
  json: { '~standard': ViewLinkRequestSchema['~standard'] },
  response: { '~standard': LinkResourceSuccessResponseSchema['~standard'] },
})

export const deleteApiV2ProjectsProjectKeyViewsViewKeyLinkResourceTypeHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: 'string',
      viewKey: 'string',
      resourceType: "'flags' | 'segments' | 'aiConfigs'",
    })['~standard'],
  },
  json: { '~standard': ViewLinkRequestSchema['~standard'] },
  response: { '~standard': UnlinkResourceSuccessResponseSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyViewsViewKeyLinkedResourceTypeHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: 'string',
      viewKey: 'string',
      resourceType: "'flags' | 'segments' | 'aiConfigs'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': "'linkedAt' | 'name'",
      'query?': 'string',
      'filter?': 'string',
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'maintainer' | 'resourceDetails'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': ViewLinkedResourcesSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyViewAssociationsResourceTypeResourceKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: 'string',
        resourceType: "'flags' | 'segments' | 'aiConfigs'",
        resourceKey: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'environmentId?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    response: { '~standard': ViewsSchema['~standard'] },
  })

export const getApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleasesHandler =
  defineHandler({
    param: {
      '~standard': type({ projectKey: 'string', flagKey: 'string', environmentKey: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'filter?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        '_snapshot?': 'string',
      })['~standard'],
    },
    header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
    response: { '~standard': EnvironmentReleaseCollectionSchema['~standard'] },
  })

export const postApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleasesHandler =
  defineHandler({
    param: {
      '~standard': type({ projectKey: 'string', flagKey: 'string', environmentKey: 'string' })[
        '~standard'
      ],
    },
    header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
    json: { '~standard': StartEnvironmentReleaseRequestSchema['~standard'] },
    response: { '~standard': EnvironmentReleaseSchema['~standard'] },
  })

export const getApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleasesReleaseIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: 'string',
        flagKey: 'string',
        environmentKey: 'string',
        releaseId: 'string.uuid',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'metrics'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      })['~standard'],
    },
    header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
    response: { '~standard': EnvironmentReleaseSchema['~standard'] },
  })

export const putApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleasesReleaseIdStopHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: 'string',
        flagKey: 'string',
        environmentKey: 'string',
        releaseId: 'string.uuid',
      })['~standard'],
    },
    header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
    json: { '~standard': StopEnvironmentReleaseRequestSchema['~standard'] },
    response: { '~standard': EnvironmentReleaseSchema['~standard'] },
  })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansHandler =
  defineHandler({
    param: { '~standard': type({ projectKey: 'string', environmentKey: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
    response: { '~standard': EnvironmentReleasePlansSchema['~standard'] },
  })

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansHandler =
  defineHandler({
    param: { '~standard': type({ projectKey: 'string', environmentKey: 'string' })['~standard'] },
    header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
    json: { '~standard': PostEnvironmentReleasePlanRequestSchema['~standard'] },
    response: { '~standard': EnvironmentReleasePlanSchema['~standard'] },
  })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: 'string',
        environmentKey: 'string',
        releasePlanKey: 'string',
      })['~standard'],
    },
    header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
    response: { '~standard': EnvironmentReleasePlanSchema['~standard'] },
  })

export const putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: 'string',
        environmentKey: 'string',
        releasePlanKey: 'string',
      })['~standard'],
    },
    header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
    json: { '~standard': PutEnvironmentReleasePlanRequestSchema['~standard'] },
    response: { '~standard': EnvironmentReleasePlanSchema['~standard'] },
  })

export const deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: 'string',
        environmentKey: 'string',
        releasePlanKey: 'string',
      })['~standard'],
    },
    header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
  })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlanHandler =
  defineHandler({
    param: { '~standard': type({ projectKey: 'string', environmentKey: 'string' })['~standard'] },
    header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
    response: { '~standard': EnvironmentReleasePlanSchema['~standard'] },
  })

export const putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlanHandler =
  defineHandler({
    param: { '~standard': type({ projectKey: 'string', environmentKey: 'string' })['~standard'] },
    header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
    json: { '~standard': PutDefaultEnvironmentReleasePlanRequestSchema['~standard'] },
    response: { '~standard': EnvironmentReleasePlanSchema['~standard'] },
  })

export const deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlanHandler =
  defineHandler({
    param: { '~standard': type({ projectKey: 'string', environmentKey: 'string' })['~standard'] },
    header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
  })

export const getApiV2ProjectsProjectKeyFlagReleasePlansHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
  response: { '~standard': ListFlagReleasePlansResponseSchema['~standard'] },
})

export const postApiV2ProjectsProjectKeyFlagReleasePlansHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
  json: { '~standard': CreateFlagReleasePlanRequestSchema['~standard'] },
  response: { '~standard': FlagReleasePlanSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyFlagReleasePlansPlanKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      planKey: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
  response: { '~standard': FlagReleasePlanSchema['~standard'] },
})

export const putApiV2ProjectsProjectKeyFlagReleasePlansPlanKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      planKey: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
  json: { '~standard': PutFlagReleasePlanRequestSchema['~standard'] },
  response: { '~standard': FlagReleasePlanSchema['~standard'] },
})

export const deleteApiV2ProjectsProjectKeyFlagReleasePlansPlanKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectKey: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      planKey: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
})

export const getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesHandler =
  defineHandler({
    param: {
      '~standard': type({ projectKey: 'string', environmentKey: 'string', segmentKey: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': SegmentScheduledChangesSchema['~standard'] },
  })

export const postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesHandler =
  defineHandler({
    param: {
      '~standard': type({ projectKey: 'string', environmentKey: 'string', segmentKey: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': PostSegmentScheduledChangeInputSchema['~standard'] },
    response: { '~standard': SegmentScheduledChangeSchema['~standard'] },
  })

export const getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: 'string',
        environmentKey: 'string',
        segmentKey: 'string',
        id: 'string',
      })['~standard'],
    },
    response: { '~standard': SegmentScheduledChangeSchema['~standard'] },
  })

export const deleteApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: 'string',
        environmentKey: 'string',
        segmentKey: 'string',
        id: 'string',
      })['~standard'],
    },
  })

export const patchApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: 'string',
        environmentKey: 'string',
        segmentKey: 'string',
        id: 'string',
      })['~standard'],
    },
    json: { '~standard': PatchSegmentScheduledChangeInputSchema['~standard'] },
    response: { '~standard': SegmentScheduledChangeSchema['~standard'] },
  })

export const getApiV2AccountIpAllowlistHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': IpAllowlistResponseSchema['~standard'] },
})

export const postApiV2AccountIpAllowlistHandler = defineHandler({
  json: { '~standard': CreateIpAllowlistEntryRequestSchema['~standard'] },
  response: { '~standard': IpAllowlistEntryResponseSchema['~standard'] },
})

export const patchApiV2AccountIpAllowlistHandler = defineHandler({
  json: { '~standard': PatchIpAllowlistConfigRequestSchema['~standard'] },
  response: { '~standard': IpAllowlistResponseSchema['~standard'] },
})

export const deleteApiV2AccountIpAllowlistIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchApiV2AccountIpAllowlistIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': PatchIpAllowlistEntryRequestSchema['~standard'] },
  response: { '~standard': IpAllowlistEntryResponseSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeySdkKeysHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': 'string',
      'sort?': "'createdAt' | '-createdAt' | 'environmentKey'",
    })['~standard'],
  },
  header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
  response: { '~standard': SdkKeysSchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', environmentKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': "'createdAt' | '-createdAt'",
    })['~standard'],
  },
  header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
  response: { '~standard': SdkKeysForGetSdkKeysSchema['~standard'] },
})

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysHandler = defineHandler({
  param: { '~standard': type({ projectKey: 'string', environmentKey: 'string' })['~standard'] },
  header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
  json: { '~standard': SdkKeyPostSchema['~standard'] },
  response: { '~standard': SdkKeySchema['~standard'] },
})

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKeyHandler =
  defineHandler({
    param: {
      '~standard': type({ projectKey: 'string', environmentKey: 'string', sdkKeyKey: 'string' })[
        '~standard'
      ],
    },
    header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
    response: { '~standard': SdkKeySchema['~standard'] },
  })

export const deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKeyHandler =
  defineHandler({
    param: {
      '~standard': type({ projectKey: 'string', environmentKey: 'string', sdkKeyKey: 'string' })[
        '~standard'
      ],
    },
    header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
  })

export const patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKeyHandler =
  defineHandler({
    param: {
      '~standard': type({ projectKey: 'string', environmentKey: 'string', sdkKeyKey: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
    json: { '~standard': SdkKeyPatchSchema['~standard'] },
    response: { '~standard': SdkKeySchema['~standard'] },
  })

export const putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKeyViewsHandler =
  defineHandler({
    param: {
      '~standard': type({ projectKey: 'string', environmentKey: 'string', sdkKeyKey: 'string' })[
        '~standard'
      ],
    },
    query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
    header: { '~standard': type({ 'ld-api-version': "'beta'" })['~standard'] },
    json: { '~standard': SdkKeyViewsPutSchema['~standard'] },
    response: { '~standard': SdkKeyForPutSdkKeyViewsSchema['~standard'] },
  })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersHandler =
  defineHandler({
    param: { '~standard': type({ projectKey: 'string', environmentKey: 'string' })['~standard'] },
    query: {
      '~standard': type({
        resourceKind: AdaptiveTriggerResourceKindSchema,
        resourceKey: 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      })['~standard'],
    },
    response: { '~standard': AdaptiveTriggersSchema['~standard'] },
  })

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersHandler =
  defineHandler({
    param: { '~standard': type({ projectKey: 'string', environmentKey: 'string' })['~standard'] },
    json: { '~standard': CreateAdaptiveTriggerRequestSchema['~standard'] },
    response: { '~standard': AdaptiveTriggerSchema['~standard'] },
  })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: 'string',
        environmentKey: 'string',
        triggerID: 'string.uuid',
      })['~standard'],
    },
    response: { '~standard': AdaptiveTriggerSchema['~standard'] },
  })

export const deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: 'string',
        environmentKey: 'string',
        triggerID: 'string.uuid',
      })['~standard'],
    },
  })

export const patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: 'string',
        environmentKey: 'string',
        triggerID: 'string.uuid',
      })['~standard'],
    },
    json: { '~standard': UpdateAdaptiveTriggerRequestSchema['~standard'] },
    response: { '~standard': AdaptiveTriggerSchema['~standard'] },
  })

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDEnableHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: 'string',
        environmentKey: 'string',
        triggerID: 'string.uuid',
      })['~standard'],
    },
  })

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDDisableHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectKey: 'string',
        environmentKey: 'string',
        triggerID: 'string.uuid',
      })['~standard'],
    },
  })

export const getApiV2EngineeringInsightsChartsDeploymentsFrequencyHandler = defineHandler({
  query: {
    '~standard': type({
      'projectKey?': type('string').describe('The project key'),
      'environmentKey?': type('string').describe('The environment key'),
      'applicationKey?': type('string').describe('Comma separated list of application keys'),
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'bucketType?': type('string').describe(
        'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
      ),
      'bucketMs?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
        ),
      'groupBy?': type('string').describe('Options: `application`, `kind`'),
      'expand?': type('string').describe('Options: `metrics`'),
    })['~standard'],
  },
  response: { '~standard': InsightsChartSchema['~standard'] },
})

export const getApiV2EngineeringInsightsChartsFlagsStaleHandler = defineHandler({
  query: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
      'applicationKey?': type('string').describe('Comma separated list of application keys'),
      'groupBy?': type('string').describe('Property to group results by. Options: `maintainer`'),
      'maintainerId?': type('string').describe(
        'Comma-separated list of individual maintainers to filter results.',
      ),
      'maintainerTeamKey?': type('string').describe(
        'Comma-separated list of team maintainer keys to filter results.',
      ),
      'expand?': type('string').describe('Options: `metrics`'),
    })['~standard'],
  },
  response: { '~standard': InsightsChartSchema['~standard'] },
})

export const getApiV2EngineeringInsightsChartsFlagsStatusHandler = defineHandler({
  query: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
      'applicationKey?': type('string').describe('Comma separated list of application keys'),
    })['~standard'],
  },
  response: { '~standard': InsightsChartSchema['~standard'] },
})

export const getApiV2EngineeringInsightsChartsLeadTimeHandler = defineHandler({
  query: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      'environmentKey?': type('string').describe('The environment key'),
      'applicationKey?': type('string').describe('Comma separated list of application keys'),
      'from?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unix timestamp in milliseconds. Default value is 7 days ago.'),
      'to?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unix timestamp in milliseconds. Default value is now.'),
      'bucketType?': type('string').describe(
        'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
      ),
      'bucketMs?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
        ),
      'groupBy?': type('string').describe('Options: `application`, `stage`. Default: `stage`.'),
      'expand?': type('string').describe('Options: `metrics`, `percentiles`.'),
    })['~standard'],
  },
  response: { '~standard': InsightsChartSchema['~standard'] },
})

export const getApiV2EngineeringInsightsChartsReleasesFrequencyHandler = defineHandler({
  query: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
      'applicationKey?': type('string').describe('Comma separated list of application keys'),
      'hasExperiments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Filter events to those associated with an experiment (`true`) or without an experiment (`false`)',
        ),
      'global?': type('string').describe(
        'Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude`',
      ),
      'groupBy?': type('string').describe('Property to group results by. Options: `impact`'),
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'bucketType?': type('string').describe(
        'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
      ),
      'bucketMs?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
        ),
      'expand?': type('string').describe('Options: `metrics`'),
    })['~standard'],
  },
  response: { '~standard': InsightsChartSchema['~standard'] },
})

export const postApiV2EngineeringInsightsDeploymentEventsHandler = defineHandler({
  json: { '~standard': PostDeploymentEventInputSchema['~standard'] },
})

export const getApiV2EngineeringInsightsDeploymentsHandler = defineHandler({
  query: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
      'applicationKey?': type('string').describe('Comma separated list of application keys'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of deployments to return. Default is 20. Maximum allowed is 100.'),
      'expand?': type('string').describe(
        'Expand properties in response. Options: `pullRequests`, `flagReferences`',
      ),
      'from?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unix timestamp in milliseconds. Default value is 7 days ago.'),
      'to?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unix timestamp in milliseconds. Default value is now.'),
      'after?': type('string').describe('Identifier used for pagination'),
      'before?': type('string').describe('Identifier used for pagination'),
      'kind?': type('string').describe('The deployment kind'),
      'status?': type('string').describe('The deployment status'),
    })['~standard'],
  },
  response: { '~standard': DeploymentCollectionRepSchema['~standard'] },
})

export const getApiV2EngineeringInsightsDeploymentsDeploymentIDHandler = defineHandler({
  param: {
    '~standard': type({ deploymentID: type('string').describe('The deployment ID') })['~standard'],
  },
  query: {
    '~standard': type({
      'expand?': type('string').describe(
        'Expand properties in response. Options: `pullRequests`, `flagReferences`',
      ),
    })['~standard'],
  },
  response: { '~standard': DeploymentRepSchema['~standard'] },
})

export const patchApiV2EngineeringInsightsDeploymentsDeploymentIDHandler = defineHandler({
  param: {
    '~standard': type({ deploymentID: type('string').describe('The deployment ID') })['~standard'],
  },
  json: { '~standard': JSONPatchSchema['~standard'] },
  response: { '~standard': DeploymentRepSchema['~standard'] },
})

export const getApiV2EngineeringInsightsFlagEventsHandler = defineHandler({
  query: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
      'applicationKey?': type('string').describe('Comma separated list of application keys'),
      'query?': type('string').describe('Filter events by flag key'),
      'impactSize?': type('string').describe(
        'Filter events by impact size. A small impact created a less than 20% change in the proportion of end users receiving one or more flag variations. A medium impact created between a 20%-80% change. A large impact created a more than 80% change. Options: `none`, `small`, `medium`, `large`',
      ),
      'hasExperiments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Filter events to those associated with an experiment (`true`) or without an experiment (`false`)',
        ),
      'global?': type('string').describe(
        'Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude`',
      ),
      'expand?': type('string').describe('Expand properties in response. Options: `experiments`'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of deployments to return. Default is 20. Maximum allowed is 100.'),
      'from?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unix timestamp in milliseconds. Default value is 7 days ago.'),
      'to?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unix timestamp in milliseconds. Default value is now.'),
      'after?': type('string').describe('Identifier used for pagination'),
      'before?': type('string').describe('Identifier used for pagination'),
    })['~standard'],
  },
  response: { '~standard': FlagEventCollectionRepSchema['~standard'] },
})

export const postApiV2EngineeringInsightsInsightsGroupHandler = defineHandler({
  json: { '~standard': PostInsightGroupParamsSchema['~standard'] },
  response: { '~standard': InsightGroupSchema['~standard'] },
})

export const getApiV2EngineeringInsightsInsightsGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The number of insight groups to return. Default is 20. Must be between 1 and 20 inclusive.',
        ),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
        ),
      'sort?': type('string').describe(
        'Sort flag list by field. Prefix field with <code>-</code> to sort in descending order. Allowed fields: name',
      ),
      'query?': type('string').describe('Filter list of insights groups by name.'),
      'expand?': type('string').describe('Options: `scores`, `environment`, `metadata`'),
    })['~standard'],
  },
  response: { '~standard': InsightGroupCollectionSchema['~standard'] },
})

export const getApiV2EngineeringInsightsInsightsGroupsInsightGroupKeyHandler = defineHandler({
  param: {
    '~standard': type({ insightGroupKey: type('string').describe('The insight group key') })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({ 'expand?': type('string').describe('Options: `scores`, `environment`') })[
      '~standard'
    ],
  },
  response: { '~standard': InsightGroupSchema['~standard'] },
})

export const deleteApiV2EngineeringInsightsInsightsGroupsInsightGroupKeyHandler = defineHandler({
  param: {
    '~standard': type({ insightGroupKey: type('string').describe('The insight group key') })[
      '~standard'
    ],
  },
})

export const patchApiV2EngineeringInsightsInsightsGroupsInsightGroupKeyHandler = defineHandler({
  param: {
    '~standard': type({ insightGroupKey: type('string').describe('The insight group key') })[
      '~standard'
    ],
  },
  json: { '~standard': JSONPatchSchema['~standard'] },
  response: { '~standard': InsightGroupSchema['~standard'] },
})

export const getApiV2EngineeringInsightsInsightsScoresHandler = defineHandler({
  query: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      environmentKey: type('string').describe('The environment key'),
      'applicationKey?': type('string').describe('Comma separated list of application keys'),
    })['~standard'],
  },
  response: { '~standard': InsightScoresSchema['~standard'] },
})

export const getApiV2EngineeringInsightsPullRequestsHandler = defineHandler({
  query: {
    '~standard': type({
      projectKey: type('string').describe('The project key'),
      'environmentKey?': type('string').describe(
        "Required if you are using the <code>sort</code> parameter's <code>leadTime</code> option to sort pull requests.",
      ),
      'applicationKey?': type('string').describe(
        'Filter the results to pull requests deployed to a comma separated list of applications',
      ),
      'status?': type('string').describe(
        'Filter results to pull requests with the given status. Options: `open`, `merged`, `closed`, `deployed`.',
      ),
      'query?': type('string').describe('Filter list of pull requests by title or author'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of pull requests to return. Default is 20. Maximum allowed is 100.'),
      'expand?': type('string').describe(
        'Expand properties in response. Options: `deployments`, `flagReferences`, `leadTime`.',
      ),
      'sort?': type('string').describe(
        'Sort results. Requires the `environmentKey` to be set. Options: `leadTime` (asc) and `-leadTime` (desc). When query option is excluded, default sort is by created or merged date.',
      ),
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after?': type('string').describe('Identifier used for pagination'),
      'before?': type('string').describe('Identifier used for pagination'),
    })['~standard'],
  },
  response: { '~standard': PullRequestCollectionRepSchema['~standard'] },
})

export const getApiV2EngineeringInsightsRepositoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'expand?': type('string').describe('Expand properties in response. Options: `projects`'),
    })['~standard'],
  },
  response: { '~standard': InsightsRepositoryCollectionSchema['~standard'] },
})

export const putApiV2EngineeringInsightsRepositoriesProjectsHandler = defineHandler({
  json: { '~standard': InsightsRepositoryProjectMappingsSchema['~standard'] },
  response: { '~standard': InsightsRepositoryProjectCollectionSchema['~standard'] },
})

export const deleteApiV2EngineeringInsightsRepositoriesRepositoryKeyProjectsProjectKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        repositoryKey: type('string').describe('The repository key'),
        projectKey: type('string').describe('The project key'),
      })['~standard'],
    },
  })
