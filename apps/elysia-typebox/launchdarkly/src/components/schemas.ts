import { t } from 'elysia'

export const AIConfigRepSchema = t.Object({
  key: t.String({ example: 'aiconfig-key-123abc', description: 'The key of the AI Config' }),
  name: t.String({ example: 'AI Config 1', description: 'The name of the AI Config' }),
})

export const ActionIdentifierSchema = t.String()

export const ActionSpecifierSchema = t.String()

export const AccessDeniedReasonSchema = t.Object({
  resources: t.Optional(
    t.Array(t.String(), {
      example: ['proj/*:env/*;qa_*:/flag/*'],
      description: 'Resource specifier strings',
    }),
  ),
  notResources: t.Optional(
    t.Array(t.String(), {
      description:
        'Targeted resources are the resources NOT in this list. The <code>resources</code> and <code>notActions</code> fields must be empty to use this field.',
    }),
  ),
  actions: t.Optional(
    t.Array(ActionSpecifierSchema, {
      example: ['*'],
      description: 'Actions to perform on a resource',
    }),
  ),
  notActions: t.Optional(
    t.Array(ActionSpecifierSchema, {
      description:
        'Targeted actions are the actions NOT in this list. The <code>actions</code> and <code>notResources</code> fields must be empty to use this field.',
    }),
  ),
  effect: t.UnionEnum(['allow', 'deny'], {
    example: 'allow',
    description: 'Whether this statement should allow or deny actions on the resources.',
    default: undefined,
  }),
  role_name: t.Optional(t.String()),
})

export const AccessDeniedSchema = t.Object({
  action: ActionIdentifierSchema,
  reason: AccessDeniedReasonSchema,
})

export const AccessAllowedReasonSchema = t.Object({
  resources: t.Optional(
    t.Array(t.String(), {
      example: ['proj/*:env/*;qa_*:/flag/*'],
      description: 'Resource specifier strings',
    }),
  ),
  notResources: t.Optional(
    t.Array(t.String(), {
      description:
        'Targeted resources are the resources NOT in this list. The <code>resources</code> and <code>notActions</code> fields must be empty to use this field.',
    }),
  ),
  actions: t.Optional(
    t.Array(ActionSpecifierSchema, {
      example: ['*'],
      description: 'Actions to perform on a resource',
    }),
  ),
  notActions: t.Optional(
    t.Array(ActionSpecifierSchema, {
      description:
        'Targeted actions are the actions NOT in this list. The <code>actions</code> and <code>notResources</code> fields must be empty to use this field.',
    }),
  ),
  effect: t.UnionEnum(['allow', 'deny'], {
    example: 'allow',
    description: 'Whether this statement should allow or deny actions on the resources.',
    default: undefined,
  }),
  role_name: t.Optional(t.String()),
})

export const AccessAllowedRepSchema = t.Object({
  action: ActionIdentifierSchema,
  reason: AccessAllowedReasonSchema,
})

export const AccessSchema = t.Object({
  denied: t.Array(AccessDeniedSchema),
  allowed: t.Array(AccessAllowedRepSchema),
})

export const StatementPostSchema = t.Object({
  resources: t.Optional(
    t.Array(t.String(), {
      example: ['proj/*:env/*:flag/*;testing-tag'],
      description: 'Resource specifier strings',
    }),
  ),
  notResources: t.Optional(
    t.Array(t.String(), {
      description:
        'Targeted resources are the resources NOT in this list. The <code>resources</code> field must be empty to use this field.',
    }),
  ),
  actions: t.Optional(
    t.Array(ActionSpecifierSchema, {
      example: ['*'],
      description: 'Actions to perform on a resource',
    }),
  ),
  notActions: t.Optional(
    t.Array(ActionSpecifierSchema, {
      description:
        'Targeted actions are the actions NOT in this list. The <code>actions</code> field must be empty to use this field.',
    }),
  ),
  effect: t.UnionEnum(['allow', 'deny'], {
    example: 'allow',
    description: 'Whether this statement should allow or deny actions on the resources.',
    default: undefined,
  }),
})

export const UnixMillisSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const AccessTokenPostSchema = t.Object({
  name: t.Optional(t.String({ description: 'A human-friendly name for the access token' })),
  description: t.Optional(t.String({ description: 'A description for the access token' })),
  role: t.Optional(
    t.UnionEnum(['reader', 'writer', 'admin'], {
      description: 'Base role for the token',
      default: undefined,
    }),
  ),
  customRoleIds: t.Optional(
    t.Array(t.String(), {
      description: 'A list of custom role IDs to use as access limits for the access token',
    }),
  ),
  inlineRole: t.Optional(
    t.Array(StatementPostSchema, {
      description:
        'A JSON array of statements represented as JSON objects with three attributes: effect, resources, actions. May be used in place of a role.',
    }),
  ),
  serviceToken: t.Optional(t.Boolean({ description: 'Whether the token is a service token' })),
  defaultApiVersion: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The default API version for this token' }),
  ),
  expiry: t.Optional(UnixMillisSchema),
})

export const ActionInputSchema = t.Object({ instructions: t.Optional(t.Unknown()) })

export const InstructionSchema = t.Record(t.String(), t.Unknown())

export const InstructionsSchema = t.Array(InstructionSchema)

export const ActionOutputSchema = t.Object({
  kind: t.String({ example: 'patch', description: 'The type of action for this stage' }),
  instructions: InstructionsSchema,
})

export const VariationSummarySchema = t.Object({
  rules: t.Integer({ maximum: 9007199254740991 }),
  nullRules: t.Integer({ maximum: 9007199254740991 }),
  targets: t.Integer({ maximum: 9007199254740991 }),
  contextTargets: t.Integer({ maximum: 9007199254740991 }),
  isFallthrough: t.Optional(t.Boolean()),
  isOff: t.Optional(t.Boolean()),
  rollout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  bucketBy: t.Optional(t.String()),
})

export const AllVariationsSummarySchema = t.Record(t.String(), VariationSummarySchema)

export const AnalysisConfigInputSchema = t.Object({
  bayesianThreshold: t.Optional(
    t.String({
      example: '10',
      description:
        'The threshold for the Probability to Beat Baseline (PBBL) and Probability to Be Best (PBB) comparisons for the Bayesian results analysis approach.',
    }),
  ),
  significanceThreshold: t.Optional(
    t.String({
      example: '5',
      description: 'The significance threshold for the frequentist results analysis approach.',
    }),
  ),
  testDirection: t.Optional(
    t.String({
      description: 'The test sided direction for the frequentist results analysis approach.',
    }),
  ),
  multipleComparisonCorrectionMethod: t.Optional(
    t.UnionEnum(['bonferroni', 'benjamini-hochberg'], {
      example: 'bonferroni',
      description: 'The method to use for multiple comparison correction.',
      default: undefined,
    }),
  ),
  multipleComparisonCorrectionScope: t.Optional(
    t.UnionEnum(['variations', 'variations-and-metrics', 'metrics'], {
      example: 'variations',
      description: 'The scope of the multiple comparison correction.',
      default: undefined,
    }),
  ),
  sequentialTestingEnabled: t.Optional(
    t.Boolean({ description: 'Whether sequential testing is enabled for Frequentist analysis' }),
  ),
})

export const AnalysisConfigRepSchema = t.Object({
  bayesianThreshold: t.Optional(
    t.String({
      description:
        'The threshold for the Probability to Beat Baseline (PBBL) and Probability to Be Best (PBB) comparisons for the Bayesian results analysis approach.  Value should be between 0-100 inclusive.',
    }),
  ),
  significanceThreshold: t.Optional(
    t.String({
      description:
        'The significance threshold for the frequentist results analysis approach. Value should be between 0.0-1.0 inclusive.',
    }),
  ),
  testDirection: t.Optional(
    t.String({
      description: 'The test sided direction for the frequentist results analysis approach.',
    }),
  ),
  multipleComparisonCorrectionMethod: t.Optional(
    t.UnionEnum(['bonferroni', 'benjamini-hochberg'], {
      description: 'The method for multiple comparison correction.',
      default: undefined,
    }),
  ),
  multipleComparisonCorrectionScope: t.Optional(
    t.UnionEnum(['variations', 'variations-and-metrics', 'metrics'], {
      description: 'The scope for multiple comparison correction.',
      default: undefined,
    }),
  ),
  sequentialTestingEnabled: t.Optional(
    t.Boolean({ description: 'Whether sequential testing is enabled for Frequentist analysis' }),
  ),
})

export const LinkSchema = t.Object({ href: t.Optional(t.String()), type: t.Optional(t.String()) })

export const FlagListingRepSchema = t.Object({
  name: t.String({ example: 'Example flag', description: 'The flag name' }),
  key: t.String({ example: 'flag-key-123abc', description: 'The flag key' }),
  _links: t.Optional(t.Record(t.String(), LinkSchema)),
  _site: t.Optional(LinkSchema),
})

export const ApplicationFlagCollectionRepSchema = t.Object({
  items: t.Optional(
    t.Array(FlagListingRepSchema, {
      description: 'A list of the flags that have been evaluated by the application',
    }),
  ),
  totalCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The number of flags that have been evaluated by the application',
    }),
  ),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
})

export const MemberSummarySchema = t.Object({
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      self: { href: '/api/v2/members/569f183514f4432160000007', type: 'application/json' },
    },
    description: 'The location and content type of related resources',
  }),
  _id: t.String({ example: '569f183514f4432160000007', description: "The member's ID" }),
  firstName: t.Optional(t.String({ example: 'Ariel', description: "The member's first name" })),
  lastName: t.Optional(t.String({ example: 'Flores', description: "The member's last name" })),
  role: t.String({
    example: 'admin',
    description:
      "The member's base role. If the member has no additional roles, this role will be in effect.",
  }),
  email: t.String({ example: 'ariel@acme.com', description: "The member's email address" }),
})

export const MemberTeamSummaryRepSchema = t.Object({
  customRoleKeys: t.Array(t.String(), {
    example: ['access-to-test-projects'],
    description: 'A list of keys of the custom roles this team has access to',
  }),
  key: t.String({ example: 'team-key-123abc', description: 'The team key' }),
  _links: t.Optional(t.Record(t.String(), LinkSchema)),
  name: t.String({ example: 'QA Team', description: 'The team name' }),
})

export const ApplicationMaintainerRepSchema = t.Object({
  member: t.Optional(MemberSummarySchema),
  team: t.Optional(MemberTeamSummaryRepSchema),
})

export const ApplicationRepSchema = t.Object({
  flags: t.Optional(ApplicationFlagCollectionRepSchema),
  _access: t.Optional(AccessSchema),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
  _version: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Version of the application' }),
  ),
  autoAdded: t.Boolean({
    example: true,
    description:
      'Whether the application was automatically created because it was included in a context when a LaunchDarkly SDK evaluated a feature flag, or was created through the LaunchDarkly UI or REST API.',
  }),
  creationDate: t.Optional(UnixMillisSchema),
  description: t.Optional(
    t.String({ example: 'The LaunchDarkly Cafe app', description: 'The application description' }),
  ),
  key: t.String({
    example: 'com.launchdarkly.cafe',
    description: 'The unique identifier of this application',
  }),
  kind: t.UnionEnum(['browser', 'mobile', 'server'], {
    example: 'mobile',
    description: 'To distinguish the kind of application',
    default: undefined,
  }),
  _maintainer: t.Optional(ApplicationMaintainerRepSchema),
  name: t.String({ example: 'LaunchDarklyCafe', description: 'The name of the application' }),
})

export const ApplicationCollectionRepSchema = t.Object({
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
  items: t.Optional(t.Array(ApplicationRepSchema, { description: 'A list of applications' })),
  totalCount: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'The number of applications' }),
  ),
})

export const ApplicationVersionRepSchema = t.Object({
  _access: t.Optional(AccessSchema),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
  _version: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Version of the application version' }),
  ),
  autoAdded: t.Boolean({
    example: true,
    description:
      'Whether the application version was automatically created, because it was included in a context when a LaunchDarkly SDK evaluated a feature flag, or if the application version was created through the LaunchDarkly UI or REST API. ',
  }),
  creationDate: t.Optional(UnixMillisSchema),
  key: t.String({ example: '2', description: 'The unique identifier of this application version' }),
  name: t.String({ example: '01.02.03', description: 'The name of this version' }),
  supported: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Whether this version is supported. Only applicable if the application <code>kind</code> is <code>mobile</code>.',
    }),
  ),
})

export const ApplicationVersionsCollectionRepSchema = t.Object({
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
  items: t.Optional(
    t.Array(ApplicationVersionRepSchema, {
      description: 'A list of the versions for this application',
    }),
  ),
  totalCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The number of versions for this application',
    }),
  ),
})

export const ApprovalRequestServiceKindSchema = t.String()

export const ReviewResponseSchema = t.Object({
  _id: t.String({ example: '12ab3c45de678910abc12345', description: 'The approval request ID' }),
  kind: t.UnionEnum(['approve', 'decline', 'comment'], {
    example: 'approve',
    description: 'The type of review action to take',
    default: undefined,
  }),
  creationDate: t.Optional(UnixMillisSchema),
  comment: t.Optional(
    t.String({ example: 'Approved!', description: 'A comment describing the approval response' }),
  ),
  memberId: t.Optional(
    t.String({
      example: '12ab3c45de678910abc12345',
      description: 'ID of account member that reviewed request',
    }),
  ),
  serviceTokenId: t.Optional(
    t.String({
      example: '12ab3c45de678910abc12345',
      description: 'ID of account service token that reviewed request',
    }),
  ),
})

export const ConflictSchema = t.Object({
  instruction: t.Optional(InstructionSchema),
  reason: t.Optional(t.String({ description: 'Reason why the conflict exists' })),
})

export const IntegrationStatusSchema = t.Object({ display: t.String(), value: t.String() })

export const IntegrationMetadataSchema = t.Object({
  externalId: t.String(),
  externalStatus: IntegrationStatusSchema,
  externalUrl: t.String(),
  lastChecked: UnixMillisSchema,
})

export const CopiedFromEnvSchema = t.Object({
  key: t.String({ example: 'source-flag-key-123abc', description: 'Key of feature flag copied' }),
  version: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Version of feature flag copied',
    }),
  ),
})

export const CustomWorkflowStageMetaSchema = t.Object({
  index: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The zero-based index of the workflow stage',
    }),
  ),
  name: t.Optional(t.String({ example: 'Stage 1', description: 'The name of the workflow stage' })),
})

export const CustomWorkflowMetaSchema = t.Object({
  name: t.Optional(
    t.String({
      example: 'Example workflow name',
      description: 'The name of the workflow stage that required this approval request',
    }),
  ),
  stage: t.Optional(CustomWorkflowStageMetaSchema),
})

export const ApprovalSettingsSchema = t.Object({
  required: t.Boolean({
    example: true,
    description: 'If approvals are required for this environment',
  }),
  bypassApprovalsForPendingChanges: t.Boolean({
    example: false,
    description: 'Whether to skip approvals for pending changes',
  }),
  minNumApprovals: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'Sets the amount of approvals required before a member can apply a change. The minimum is one and the maximum is five.',
  }),
  canReviewOwnRequest: t.Boolean({
    example: false,
    description: 'Allow someone who makes an approval request to apply their own change',
  }),
  canApplyDeclinedChanges: t.Boolean({
    example: true,
    description: 'Allow applying the change as long as at least one person has approved',
  }),
  autoApplyApprovedChanges: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Automatically apply changes that have been approved by all reviewers. This field is only applicable for approval services other than LaunchDarkly.',
    }),
  ),
  serviceKind: t.String({
    example: 'launchdarkly',
    description: 'Which service to use for managing approvals',
  }),
  serviceConfig: t.Record(t.String(), t.Unknown(), { example: {} }),
  requiredApprovalTags: t.Array(t.String(), {
    example: ['require-approval'],
    description:
      'Require approval only on flags with the provided tags. Otherwise all flags will require approval.',
  }),
  serviceKindConfigurationId: t.Optional(
    t.String({
      example: '1ef45a85-218f-4428-a8b2-a97e5f56c258',
      description:
        'Optional field for integration configuration ID of a custom approval integration. This is an Enterprise-only feature.',
    }),
  ),
})

export const ApprovalRequestResponseSchema = t.Object({
  _id: t.String({
    example: '12ab3c45de678910abc12345',
    description: 'The ID of this approval request',
  }),
  _version: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Version of the approval request',
  }),
  creationDate: UnixMillisSchema,
  serviceKind: ApprovalRequestServiceKindSchema,
  requestorId: t.Optional(
    t.String({
      example: '12ab3c45de678910abc12345',
      description: 'The ID of the member who requested the approval',
    }),
  ),
  description: t.Optional(
    t.String({
      example: 'example: request approval from someone',
      description: 'A human-friendly name for the approval request',
    }),
  ),
  reviewStatus: t.UnionEnum(['approved', 'declined', 'pending'], {
    example: 'pending',
    description: 'Current status of the review of this approval request',
    default: undefined,
  }),
  allReviews: t.Array(ReviewResponseSchema, {
    description: 'An array of individual reviews of this approval request',
  }),
  notifyMemberIds: t.Array(t.String(), {
    example: ['1234a56b7c89d012345e678f'],
    description:
      'An array of member IDs. These members are notified to review the approval request.',
  }),
  notifyTeamKeys: t.Optional(
    t.Array(t.String(), {
      example: ['example-reviewer-team'],
      description:
        'An array of team keys, if teams were specified when the approval request was created. The members of these teams are listed in <code>notifyMemberIds</code>, resolved when the request was made. Team membership may have changed since then.',
    }),
  ),
  appliedDate: t.Optional(UnixMillisSchema),
  appliedByMemberId: t.Optional(
    t.String({
      example: '1234a56b7c89d012345e678f',
      description: 'The member ID of the member who applied the approval request',
    }),
  ),
  appliedByServiceTokenId: t.Optional(
    t.String({
      example: '1234a56b7c89d012345e678f',
      description: 'The service token ID of the service token which applied the approval request',
    }),
  ),
  status: t.UnionEnum(['pending', 'completed', 'failed', 'scheduled'], {
    example: 'pending',
    description: 'Current status of the approval request',
    default: undefined,
  }),
  instructions: InstructionsSchema,
  conflicts: t.Array(ConflictSchema, {
    description: 'Details on any conflicting approval requests',
  }),
  _links: t.Record(t.String(), t.Unknown(), {
    description: 'The location and content type of related resources',
  }),
  executionDate: t.Optional(UnixMillisSchema),
  operatingOnId: t.Optional(
    t.String({
      example: '12ab3c45de678910abc12345',
      description: 'ID of scheduled change to edit or delete',
    }),
  ),
  integrationMetadata: t.Optional(IntegrationMetadataSchema),
  source: t.Optional(CopiedFromEnvSchema),
  customWorkflowMetadata: t.Optional(CustomWorkflowMetaSchema),
  resourceId: t.Optional(t.String({ description: 'String representation of a resource' })),
  approvalSettings: t.Optional(ApprovalSettingsSchema),
})

export const HeaderItemsSchema = t.Object({
  name: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const HMACSignatureSchema = t.Object({
  headerName: t.Optional(t.String()),
  hmacSecretFormVariableKey: t.Optional(t.String()),
})

export const EndpointSchema = t.Object({
  headers: t.Optional(t.Array(HeaderItemsSchema)),
  hmacSignature: t.Optional(HMACSignatureSchema),
  method: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const DynamicOptionFiltersItemsSchema = t.Object({
  attribute: t.Optional(t.String()),
  variableKey: t.Optional(t.String()),
})

export const OptionsArraySchema = t.Object({
  label: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const DynamicOptionsParserSchema = t.Object({
  optionsItems: t.Optional(OptionsArraySchema),
  optionsPath: t.Optional(t.String()),
})

export const DynamicOptionsSourceSchema = t.Object({
  key: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const DynamicOptionsSchema = t.Object({
  allowUnknownValue: t.Optional(t.Boolean()),
  endpoint: t.Optional(EndpointSchema),
  filters: t.Optional(t.Array(DynamicOptionFiltersItemsSchema)),
  parser: t.Optional(DynamicOptionsParserSchema),
  source: t.Optional(DynamicOptionsSourceSchema),
})

export const FormVariableSchema = t.Object({
  key: t.Optional(t.String()),
  name: t.Optional(t.String()),
  type: t.Optional(t.String()),
  description: t.Optional(t.String()),
  placeholder: t.Optional(t.String()),
  isOptional: t.Optional(t.Boolean()),
  defaultValue: t.Optional(t.Unknown()),
  allowedValues: t.Optional(t.Array(t.String())),
  dynamicOptions: t.Optional(DynamicOptionsSchema),
})

export const ApprovalsCapabilityConfigSchema = t.Object({
  additionalFormVariables: t.Optional(
    t.Array(FormVariableSchema, {
      example: 'invalid example',
      description: 'The additional form variables for the approvals capability',
    }),
  ),
})

export const AssignedToRepSchema = t.Object({
  membersCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of individual members this role is assigned to',
    }),
  ),
  teamsCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of teams this role is assigned to',
    }),
  ),
})

export const AssignmentDataSourceInputSchema = t.Object({
  key: t.String({
    example: 'my-assignment-data-source',
    description: 'The key of the assignment data source to use for this iteration',
  }),
  experimentId: t.Optional(
    t.String({
      example: 'experiment-123',
      description:
        'The experiment identifier in the assignment data source. You can omit this while the experiment is a draft, but it must be set before you start the experiment.',
    }),
  ),
  startTime: t.Optional(UnixMillisSchema),
  endTime: t.Optional(UnixMillisSchema),
})

export const EnvironmentSummarySchema = t.Object({
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      self: {
        href: '/api/v2/projects/my-project/environments/my-environment',
        type: 'application/json',
      },
    },
    description: 'The location and content type of related resources',
  }),
  key: t.String({
    example: 'environment-key-123abc',
    description: 'A project-unique key for the environment',
  }),
  name: t.String({
    example: 'My Environment',
    description: 'A human-friendly name for the environment',
  }),
  color: t.String({
    example: 'F5A623',
    description: 'The color used to indicate this environment in the UI',
  }),
})

export const PipelineReleaseStrategySchema = t.String()

export const PipelineReleaseGuardianConfigurationSchema = t.Object({
  monitoringWindowMilliseconds: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 60000,
    description: 'The monitoring window in milliseconds',
  }),
  rolloutWeight: t.Integer({
    maximum: 9007199254740991,
    example: 50,
    description: 'The rollout weight percentage',
  }),
  rollbackOnRegression: t.Boolean({
    example: true,
    description: 'Whether or not to roll back on regression',
  }),
  randomizationUnit: t.Optional(
    t.String({ example: 'user', description: 'The randomization unit for the measured rollout' }),
  ),
})

export const AudienceConfigurationSchema = t.Object({
  releaseStrategy: PipelineReleaseStrategySchema,
  requireApproval: t.Boolean({
    example: true,
    description: 'Whether or not the audience requires approval',
  }),
  notifyMemberIds: t.Optional(
    t.Array(t.String(), {
      example: ['1234a56b7c89d012345e678f'],
      description:
        'An array of member IDs. These members are notified to review the approval request.',
    }),
  ),
  notifyTeamKeys: t.Optional(
    t.Array(t.String(), {
      example: ['example-reviewer-team'],
      description:
        'An array of team keys. The members of these teams are notified to review the approval request.',
    }),
  ),
  releaseGuardianConfiguration: t.Optional(PipelineReleaseGuardianConfigurationSchema),
})

export const AudienceSchema = t.Object({
  environment: t.Optional(EnvironmentSummarySchema),
  name: t.String({ example: 'Phase 1 - Testing', description: 'The release phase name' }),
  configuration: t.Optional(AudienceConfigurationSchema),
  segmentKeys: t.Optional(
    t.Array(t.String(), { example: ['segment-key-123abc'], description: 'A list of segment keys' }),
  ),
})

export const AudiencePostSchema = t.Object({
  environmentKey: t.String({ description: 'A project-unique key for the environment.' }),
  name: t.String({ description: 'The audience name' }),
  segmentKeys: t.Optional(
    t.Array(t.String(), { description: 'Segments targeted by this audience.' }),
  ),
  configuration: t.Optional(AudienceConfigurationSchema),
})

export const AudienceStatusSchema = t.String()

export const AudiencesSchema = t.Array(AudienceSchema)

export const ResourceAccessSchema = t.Object({
  action: t.Optional(ActionIdentifierSchema),
  resource: t.Optional(t.String()),
})

export const ResourceKindSchema = t.String()

export const RelatedFlagSchema = t.Object({ key: t.String() })

export const RelatedExperimentSchema = t.Object({ key: t.String() })

export const RelatedAIConfigSchema = t.Object({ key: t.String() })

export const SubjectDataRepSchema = t.Object({
  _links: t.Optional(t.Record(t.String(), LinkSchema)),
  name: t.Optional(t.String({ description: "The subject's name" })),
  avatarUrl: t.Optional(t.String({ description: "The subject's avatar" })),
})

export const MemberDataRepSchema = t.Object({
  _links: t.Optional(t.Record(t.String(), LinkSchema)),
  _id: t.Optional(t.String({ example: '507f1f77bcf86cd799439011', description: 'The member ID' })),
  email: t.Optional(t.String({ example: 'ariel@acme.com', description: 'The member email' })),
  firstName: t.Optional(t.String({ example: 'Ariel', description: 'The member first name' })),
  lastName: t.Optional(t.String({ example: 'Flores', description: 'The member last name' })),
})

export const TokenSummarySchema = t.Object({
  _links: t.Optional(t.Record(t.String(), LinkSchema)),
  _id: t.Optional(t.String()),
  name: t.Optional(t.String({ example: 'DevOps token', description: 'The name of the token' })),
  ending: t.Optional(
    t.String({ example: '2345', description: 'The last few characters of the token' }),
  ),
  serviceToken: t.Optional(
    t.Boolean({ example: false, description: 'Whether this is a service token' }),
  ),
})

export const AuthorizedAppDataRepSchema = t.Object({
  _links: t.Optional(t.Record(t.String(), LinkSchema)),
  _id: t.Optional(t.String({ description: 'The ID of the authorized application' })),
  isScim: t.Optional(
    t.Boolean({ description: 'Whether the application is authorized through SCIM' }),
  ),
  name: t.Optional(t.String({ description: 'The authorized application name' })),
  iconUrl: t.Optional(
    t.String({ description: 'The icon for this authorized application, if it has one' }),
  ),
  maintainerName: t.Optional(
    t.String({ description: 'The name of the maintainer for this authorized application' }),
  ),
  isAgent: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Whether this application acted on behalf of the member in this entry. When true, the member and the application are co-authors of the change rather than the member acting alone. Omitted for applications that act on their own.',
    }),
  ),
})

export const TargetResourceRepSchema = t.Object({
  _links: t.Optional(t.Record(t.String(), LinkSchema)),
  name: t.Optional(
    t.String({ example: 'Example flag name', description: 'The name of the resource' }),
  ),
  resources: t.Optional(
    t.Array(t.String(), {
      example: ['proj/example-project:env/production:flag/example-flag'],
      description: 'The resource specifier',
    }),
  ),
})

export const ParentResourceRepSchema = t.Object({
  _links: t.Optional(t.Record(t.String(), LinkSchema)),
  name: t.Optional(t.String({ description: 'The name of the parent resource' })),
  resource: t.Optional(t.String({ description: "The parent's resource specifier" })),
})

export const AuditLogEntryListingRepSchema = t.Object({
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
  _id: t.String({
    example: '1234a56b7c89d012345e678f',
    description: 'The ID of the audit log entry',
  }),
  _accountId: t.String({
    example: '1234a56b7c89d012345e678f',
    description: 'The ID of the account to which this audit log entry belongs',
  }),
  date: UnixMillisSchema,
  accesses: t.Array(ResourceAccessSchema, {
    description: 'Details on the actions performed and resources acted on in this audit log entry',
  }),
  kind: ResourceKindSchema,
  name: t.String({
    example: 'Example feature flag',
    description: 'The name of the resource this audit log entry refers to',
  }),
  description: t.String({
    example: 'Example, turning on the flag for testing',
    description: 'Description of the change recorded in the audit log entry',
  }),
  shortDescription: t.String({
    example: 'Example, turning on the flag',
    description: 'Shorter version of the change recorded in the audit log entry',
  }),
  comment: t.Optional(
    t.String({
      example: 'This is an automated test',
      description: 'Optional comment for the audit log entry',
    }),
  ),
  relatedFlag: t.Optional(RelatedFlagSchema),
  relatedExperiment: t.Optional(RelatedExperimentSchema),
  relatedAIConfig: t.Optional(RelatedAIConfigSchema),
  subject: t.Optional(SubjectDataRepSchema),
  member: t.Optional(MemberDataRepSchema),
  token: t.Optional(TokenSummarySchema),
  app: t.Optional(AuthorizedAppDataRepSchema),
  titleVerb: t.Optional(
    t.String({
      example: 'turned on the flag',
      description: 'The action and resource recorded in this audit log entry',
    }),
  ),
  title: t.Optional(
    t.String({
      description:
        'A description of what occurred, in the format <code>member</code> <code>titleVerb</code> <code>target</code>',
    }),
  ),
  target: t.Optional(TargetResourceRepSchema),
  parent: t.Optional(ParentResourceRepSchema),
})

export const AuditLogEntryListingRepCollectionSchema = t.Object({
  items: t.Array(AuditLogEntryListingRepSchema, { description: 'An array of audit log entries' }),
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
})

export const AuditLogEntryRepSchema = t.Object({
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
  _id: t.String({
    example: '1234a56b7c89d012345e678f',
    description: 'The ID of the audit log entry',
  }),
  _accountId: t.String({
    example: '1234a56b7c89d012345e678f',
    description: 'The ID of the account to which this audit log entry belongs',
  }),
  date: UnixMillisSchema,
  accesses: t.Array(ResourceAccessSchema, {
    description: 'Details on the actions performed and resources acted on in this audit log entry',
  }),
  kind: ResourceKindSchema,
  name: t.String({
    example: 'Example feature flag',
    description: 'The name of the resource this audit log entry refers to',
  }),
  description: t.String({
    example: 'Example, turning on the flag for testing',
    description: 'Description of the change recorded in the audit log entry',
  }),
  shortDescription: t.String({
    example: 'Example, turning on the flag',
    description: 'Shorter version of the change recorded in the audit log entry',
  }),
  comment: t.Optional(
    t.String({
      example: 'This is an automated test',
      description: 'Optional comment for the audit log entry',
    }),
  ),
  relatedFlag: t.Optional(RelatedFlagSchema),
  relatedExperiment: t.Optional(RelatedExperimentSchema),
  relatedAIConfig: t.Optional(RelatedAIConfigSchema),
  subject: t.Optional(SubjectDataRepSchema),
  member: t.Optional(MemberDataRepSchema),
  token: t.Optional(TokenSummarySchema),
  app: t.Optional(AuthorizedAppDataRepSchema),
  titleVerb: t.Optional(
    t.String({
      example: 'turned on the flag',
      description: 'The action and resource recorded in this audit log entry',
    }),
  ),
  title: t.Optional(
    t.String({
      description:
        'A description of what occurred, in the format <code>member</code> <code>titleVerb</code> <code>target</code>',
    }),
  ),
  target: t.Optional(TargetResourceRepSchema),
  parent: t.Optional(ParentResourceRepSchema),
  delta: t.Optional(t.Unknown()),
  triggerBody: t.Optional(t.Unknown()),
  merge: t.Optional(t.Unknown()),
  previousVersion: t.Optional(t.Unknown()),
  currentVersion: t.Optional(t.Unknown()),
  subentries: t.Optional(t.Array(AuditLogEntryListingRepSchema)),
})

export const StatementPostListSchema = t.Array(StatementPostSchema)

export const AuditLogEventsHookCapabilityConfigPostSchema = t.Object({
  statements: t.Optional(StatementPostListSchema),
})

export const StatementSchema = t.Object({
  resources: t.Optional(
    t.Array(t.String(), {
      example: ['proj/*:env/*;qa_*:/flag/*'],
      description: 'Resource specifier strings',
    }),
  ),
  notResources: t.Optional(
    t.Array(t.String(), {
      description:
        'Targeted resources are the resources NOT in this list. The <code>resources</code> and <code>notActions</code> fields must be empty to use this field.',
    }),
  ),
  actions: t.Optional(
    t.Array(ActionSpecifierSchema, {
      example: ['*'],
      description: 'Actions to perform on a resource',
    }),
  ),
  notActions: t.Optional(
    t.Array(ActionSpecifierSchema, {
      description:
        'Targeted actions are the actions NOT in this list. The <code>actions</code> and <code>notResources</code> fields must be empty to use this field.',
    }),
  ),
  effect: t.UnionEnum(['allow', 'deny'], {
    example: 'allow',
    description: 'Whether this statement should allow or deny actions on the resources.',
    default: undefined,
  }),
})

export const AuditLogEventsHookCapabilityConfigRepSchema = t.Object({
  statements: t.Optional(
    t.Array(StatementSchema, {
      description: 'The set of resources you wish to subscribe to audit log notifications for.',
    }),
  ),
})

export const BigSegmentStoreIntegrationLinksSchema = t.Object({
  self: LinkSchema,
  parent: LinkSchema,
  project: LinkSchema,
  environment: LinkSchema,
})

export const FormVariableConfigSchema = t.Record(t.String(), t.Unknown())

export const StoreIntegrationErrorSchema = t.Object({
  statusCode: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  message: t.Optional(t.String()),
  timestamp: t.Optional(UnixMillisSchema),
})

export const BigSegmentStoreStatusSchema = t.Object({
  available: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Whether the persistent store integration is fully synchronized with the LaunchDarkly environment, and the <code>lastSync</code> occurred within a few minutes',
    }),
  ),
  potentiallyStale: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Whether the persistent store integration may not be fully synchronized with the LaunchDarkly environment. <code>true</code> if the integration could be stale.',
    }),
  ),
  lastSync: t.Optional(UnixMillisSchema),
  lastError: t.Optional(UnixMillisSchema),
  errors: t.Optional(t.Array(StoreIntegrationErrorSchema)),
})

export const BigSegmentStoreIntegrationSchema = t.Object({
  _links: BigSegmentStoreIntegrationLinksSchema,
  _id: t.String({ example: '12ab3c4d5ef1a2345bcde67f', description: 'The integration ID' }),
  integrationKey: t.UnionEnum(['redis', 'dynamodb'], {
    example: 'redis',
    description: 'The integration key',
    default: undefined,
  }),
  projectKey: t.String({ example: 'default', description: 'The project key' }),
  environmentKey: t.String({ example: 'development', description: 'The environment key' }),
  config: FormVariableConfigSchema,
  on: t.Boolean({ example: true, description: 'Whether the configuration is turned on' }),
  tags: t.Array(t.String(), { example: [], description: 'List of tags for this configuration' }),
  name: t.String({
    example: 'Development environment configuration',
    description: 'Name of the configuration',
  }),
  version: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Version of the current configuration',
  }),
  _access: t.Optional(AccessSchema),
  _status: BigSegmentStoreStatusSchema,
})

export const BigSegmentStoreIntegrationCollectionLinksSchema = t.Object({
  self: LinkSchema,
  parent: t.Optional(LinkSchema),
})

export const BigSegmentStoreIntegrationCollectionSchema = t.Object({
  _links: BigSegmentStoreIntegrationCollectionLinksSchema,
  items: t.Array(BigSegmentStoreIntegrationSchema, {
    description: 'An array of persistent store integration configurations',
  }),
})

export const BigSegmentTargetSchema = t.Object({
  userKey: t.String({ description: 'The target key' }),
  included: t.Boolean({
    description:
      'Indicates whether the target is included.<br />Included targets are always segment members, regardless of segment rules.',
  }),
  excluded: t.Boolean({
    description:
      'Indicates whether the target is excluded.<br />Segment rules bypass excluded targets, so they will never be included based on rules. Excluded targets may still be included explicitly.',
  }),
})

export const BooleanDefaultsSchema = t.Object({
  trueDisplayName: t.Optional(
    t.String({
      example: 'True',
      description:
        'The display name for the true variation, displayed in the LaunchDarkly user interface',
    }),
  ),
  falseDisplayName: t.Optional(
    t.String({
      example: 'False',
      description:
        'The display name for the false variation, displayed in the LaunchDarkly user interface',
    }),
  ),
  trueDescription: t.Optional(
    t.String({ example: 'serve true', description: 'The description for the true variation' }),
  ),
  falseDescription: t.Optional(
    t.String({ example: 'serve false', description: 'The description for the false variation' }),
  ),
  onVariation: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description:
        "The variation index of the flag variation to use for the default targeting behavior when a flag's targeting is on and the target did not match any rules",
    }),
  ),
  offVariation: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        "The variation index of the flag variation to use for the default targeting behavior when a flag's targeting is off",
    }),
  ),
})

export const BooleanFlagDefaultsSchema = t.Object({
  trueDisplayName: t.String({
    example: 'True',
    description:
      'The display name for the true variation, displayed in the LaunchDarkly user interface',
  }),
  falseDisplayName: t.String({
    example: 'False',
    description:
      'The display name for the false variation, displayed in the LaunchDarkly user interface',
  }),
  trueDescription: t.String({
    example: 'serve true',
    description: 'The description for the true variation',
  }),
  falseDescription: t.String({
    example: 'serve false',
    description: 'The description for the false variation',
  }),
  onVariation: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description:
      "The variation index of the flag variation to use for the default targeting behavior when a flag's targeting is on and the target did not match any rules",
  }),
  offVariation: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      "The variation index of the flag variation to use for the default targeting behavior when a flag's targeting is off",
  }),
})

export const HunkRepSchema = t.Object({
  startingLineNumber: t.Integer({
    maximum: 9007199254740991,
    example: 45,
    description: 'Line number of beginning of code reference hunk',
  }),
  lines: t.Optional(
    t.String({
      example: "var enableFeature = 'enable-feature';",
      description: 'Contextual lines of code that include the referenced feature flag',
    }),
  ),
  projKey: t.Optional(t.String({ example: 'default', description: 'The project key' })),
  flagKey: t.Optional(t.String({ example: 'enable-feature', description: 'The feature flag key' })),
  aliases: t.Optional(
    t.Array(t.String(), {
      example: ['enableFeature', 'EnableFeature'],
      description: 'An array of flag key aliases',
    }),
  ),
})

export const ReferenceRepSchema = t.Object({
  path: t.String({ example: '/main/index.js', description: 'File path of the reference' }),
  hint: t.Optional(
    t.String({ example: 'javascript', description: 'Programming language used in the file' }),
  ),
  hunks: t.Array(HunkRepSchema),
})

export const BranchRepSchema = t.Object({
  name: t.String({ example: 'main', description: 'The branch name' }),
  head: t.String({
    example: 'a94a8fe5ccb19ba61c4c0873d391e987982fbbd3',
    description: 'An ID representing the branch HEAD. For example, a commit SHA.',
  }),
  updateSequenceId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 25,
      description: 'An optional ID used to prevent older data from overwriting newer data',
    }),
  ),
  syncTime: UnixMillisSchema,
  references: t.Optional(
    t.Array(ReferenceRepSchema, { description: 'An array of flag references found on the branch' }),
  ),
  _links: t.Record(t.String(), t.Unknown(), {
    description: 'The location and content type of related resources',
  }),
})

export const BranchCollectionRepSchema = t.Object({
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
  items: t.Array(BranchRepSchema, { description: 'An array of branches' }),
})

export const BulkEditMembersRepSchema = t.Object({
  members: t.Optional(
    t.Array(t.String(), {
      example: ['1234a56b7c89d012345e678f'],
      description: 'A list of members IDs of the members who were successfully updated.',
    }),
  ),
  errors: t.Optional(
    t.Array(t.Record(t.String(), t.String()), {
      example: [{ '507f1f77bcf86cd799439011': 'you cannot modify your own role' }],
      description: 'A list of member IDs and errors for the members whose updates failed.',
    }),
  ),
})

export const BulkEditTeamsRepSchema = t.Object({
  memberIDs: t.Optional(
    t.Array(t.String(), {
      example: ['1234a56b7c89d012345e678f'],
      description: 'A list of member IDs of the members who were added to the teams.',
    }),
  ),
  teamKeys: t.Optional(
    t.Array(t.String(), {
      example: ['example-team-1'],
      description: 'A list of team keys of the teams that were successfully updated.',
    }),
  ),
  errors: t.Optional(
    t.Array(t.Record(t.String(), t.String()), {
      example: [{ 'example-team-2': 'example failure message' }],
      description: 'A list of team keys and errors for the teams whose updates failed.',
    }),
  ),
})

export const CallerIdentityRepSchema = t.Object({
  accountId: t.Optional(t.String()),
  environmentId: t.Optional(t.String()),
  projectId: t.Optional(t.String()),
  environmentName: t.Optional(t.String()),
  projectName: t.Optional(t.String()),
  authKind: t.Optional(t.String()),
  tokenKind: t.Optional(t.String()),
  clientId: t.Optional(t.String()),
  clientName: t.Optional(
    t.String({
      description:
        "The registered name of the OAuth client the access token was issued to. Only present for OAuth access tokens, and omitted when the client's name can't be resolved.",
    }),
  ),
  audience: t.Optional(
    t.Array(t.String(), {
      description:
        'The resources (RFC 8707) the OAuth access token was issued for. Only present for OAuth access tokens issued for a specific resource.',
    }),
  ),
  expiresAt: t.Optional(UnixMillisSchema),
  tokenName: t.Optional(t.String()),
  tokenId: t.Optional(t.String()),
  memberId: t.Optional(t.String()),
  serviceToken: t.Optional(t.Boolean()),
  scopes: t.Optional(t.Array(t.String())),
})

export const CapabilityConfigPostSchema = t.Object({
  approvals: t.Optional(ApprovalsCapabilityConfigSchema),
  auditLogEventsHook: t.Optional(AuditLogEventsHookCapabilityConfigPostSchema),
})

export const CapabilityConfigRepSchema = t.Object({
  approvals: t.Optional(ApprovalsCapabilityConfigSchema),
  auditLogEventsHook: t.Optional(AuditLogEventsHookCapabilityConfigRepSchema),
})

export const OperatorSchema = t.String()

export const ClauseSchema = t.Object({
  _id: t.Optional(t.String()),
  attribute: t.String(),
  op: OperatorSchema,
  values: t.Array(t.Unknown()),
  contextKind: t.Optional(t.String()),
  negate: t.Boolean(),
})

export const ClientSchema = t.Object({
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      parent: { href: '/api/v2/oauth/clients', type: 'application/json' },
      self: {
        href: '/api/v2/oauth/clients/50666563-9144-4125-b822-33f308227e45',
        type: 'application/json',
      },
    },
    description: 'The location and content type of related resources',
  }),
  name: t.String({ description: 'Client name' }),
  description: t.Optional(t.String({ description: 'Client description' })),
  _accountId: t.String({ description: 'The account ID the client is registered under' }),
  _clientId: t.String({ description: "The client's unique ID" }),
  _clientSecret: t.Optional(
    t.String({ description: 'The client secret. This will only be shown upon creation.' }),
  ),
  redirectUri: t.String({ description: "The client's redirect URI" }),
  _creationDate: UnixMillisSchema,
})

export const ClientCollectionSchema = t.Object({
  _links: t.Record(t.String(), LinkSchema, {
    example: { self: { href: '/api/v2/oauth/clients', type: 'application/json' } },
    description: 'The location and content type of related resources',
  }),
  items: t.Array(ClientSchema, { description: 'List of client objects' }),
})

export const ClientSideAvailabilitySchema = t.Object({
  usingMobileKey: t.Optional(t.Boolean()),
  usingEnvironmentId: t.Optional(t.Boolean()),
})

export const ClientSideAvailabilityPostSchema = t.Object({
  usingEnvironmentId: t.Boolean({
    example: true,
    description:
      'Whether to enable availability for client-side SDKs. Defaults to <code>false</code>.',
  }),
  usingMobileKey: t.Boolean({
    example: true,
    description: 'Whether to enable availability for mobile SDKs. Defaults to <code>true</code>.',
  }),
})

export const CompletedBySchema = t.Object({
  member: t.Optional(MemberSummarySchema),
  token: t.Optional(TokenSummarySchema),
})

export const ScheduleKindSchema = t.String()

export const DurationUnitSchema = t.String()

export const ConditionKindSchema = t.String()

export const ConditionInputSchema = t.Object({
  scheduleKind: t.Optional(ScheduleKindSchema),
  executionDate: t.Optional(UnixMillisSchema),
  waitDuration: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description:
        'For workflow stages whose scheduled execution is relative, how far in the future the stage should start.',
    }),
  ),
  waitDurationUnit: t.Optional(DurationUnitSchema),
  executeNow: t.Optional(
    t.Boolean({
      example: false,
      description: 'Whether the workflow stage should be executed immediately',
    }),
  ),
  description: t.Optional(
    t.String({
      example: 'Require example-team approval for final stage',
      description: 'A description of the approval required for this stage',
    }),
  ),
  notifyMemberIds: t.Optional(
    t.Array(t.String(), {
      example: ['507f1f77bcf86cd799439011'],
      description: 'A list of member IDs for the members to request approval from for this stage',
    }),
  ),
  notifyTeamKeys: t.Optional(
    t.Array(t.String(), {
      example: ['example-team'],
      description: 'A list of team keys for the teams to request approval from for this stage',
    }),
  ),
  integrationConfig: t.Optional(FormVariableConfigSchema),
  kind: t.Optional(ConditionKindSchema),
})

export const ExecutionOutputSchema = t.Object({
  status: t.String({
    example: 'completed',
    description: 'The status of the execution of this workflow stage',
  }),
  stopDate: t.Optional(UnixMillisSchema),
})

export const ReviewOutputSchema = t.Object({
  _id: t.String(),
  kind: t.String(),
  creationDate: t.Optional(UnixMillisSchema),
  comment: t.Optional(t.String()),
  memberId: t.Optional(t.String()),
  serviceTokenId: t.Optional(t.String()),
})

export const ConditionOutputSchema = t.Object({
  _id: t.String(),
  kind: t.Optional(t.String()),
  _execution: ExecutionOutputSchema,
  scheduleKind: t.Optional(ScheduleKindSchema),
  executionDate: t.Optional(UnixMillisSchema),
  waitDuration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  waitDurationUnit: t.Optional(DurationUnitSchema),
  description: t.String(),
  notifyMemberIds: t.Array(t.String()),
  allReviews: t.Array(ReviewOutputSchema),
  reviewStatus: t.String(),
  appliedDate: t.Optional(UnixMillisSchema),
  creationConfig: t.Optional(FormVariableConfigSchema),
})

export const ConflictOutputSchema = t.Object({
  stageId: t.String({ example: '12ab3c4d5ef1a2345bcde67f', description: 'The stage ID' }),
  message: t.String({ description: 'Message about the conflict' }),
})

export const ContextAttributeNameSchema = t.Object({
  name: t.String({ example: '/firstName', description: "A context attribute's name." }),
  weight: t.Integer({
    maximum: 9007199254740991,
    example: 2225,
    description:
      'A relative estimate of the number of contexts seen recently that have an attribute with the associated name.',
  }),
  redacted: t.Optional(
    t.Boolean({
      example: false,
      description: 'Whether or not the attribute has one or more redacted values.',
    }),
  ),
})

export const ContextAttributeNamesSchema = t.Object({
  kind: t.String({
    example: 'user',
    description: 'The kind associated with this collection of context attribute names.',
  }),
  names: t.Array(ContextAttributeNameSchema, {
    description: 'A collection of context attribute names.',
  }),
})

export const ContextAttributeNamesCollectionSchema = t.Object({
  items: t.Array(ContextAttributeNamesSchema, {
    description: 'A collection of context attribute name data grouped by kind.',
  }),
})

export const ContextAttributeValueSchema = t.Object({
  name: t.Unknown(),
  weight: t.Integer({
    maximum: 9007199254740991,
    example: 35,
    description:
      'A relative estimate of the number of contexts seen recently that have a matching value for a given attribute.',
  }),
})

export const ContextAttributeValuesSchema = t.Object({
  kind: t.String({
    example: 'user',
    description: 'The kind associated with this collection of context attribute values.',
  }),
  values: t.Array(ContextAttributeValueSchema, {
    description: 'A collection of context attribute values.',
  }),
})

export const ContextAttributeValuesCollectionSchema = t.Object({
  items: t.Array(ContextAttributeValuesSchema, {
    description: 'A collection of context attribute value data grouped by kind.',
  }),
})

export const ContextInstanceSchema = t.Record(t.String(), t.Unknown())

export const ContextInstanceEvaluationReasonSchema = t.Object({
  kind: t.String({
    example: 'OFF',
    description: 'Describes the general reason that LaunchDarkly selected this variation.',
  }),
  ruleIndex: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 3,
      description:
        "The positional index of the matching rule if the kind is 'RULE_MATCH'. The index is 0-based.",
    }),
  ),
  ruleID: t.Optional(
    t.String({
      example: '1234567890',
      description: "The unique identifier of the matching rule if the kind is 'RULE_MATCH'.",
    }),
  ),
  prerequisiteKey: t.Optional(
    t.String({
      example: 'someotherflagkey',
      description: "The key of the flag that failed if the kind is 'PREREQUISITE_FAILED'.",
    }),
  ),
  inExperiment: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates whether the context was evaluated as part of an experiment.',
    }),
  ),
  errorKind: t.Optional(
    t.String({
      example: 'tried to use uninitialized Context',
      description: "The specific error type if the kind is 'ERROR'.",
    }),
  ),
})

export const ContextInstanceEvaluationSchema = t.Object({
  name: t.String({ example: 'My Flag', description: 'Name of the flag.' }),
  key: t.String({ example: 'flag-key-123abc', description: 'Key of the flag.' }),
  _value: t.Unknown(),
  reason: t.Optional(ContextInstanceEvaluationReasonSchema),
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      self: {
        href: '/api/v2/projects/{projectKey}/environments/{environmentKey}/flags/evaluate',
        type: 'application/json',
      },
      site: { href: '/my-project/my-environment/features/sort.order/targeting', type: 'text/html' },
    },
    description: 'The location and content type of related resources',
  }),
})

export const ContextInstanceEvaluationsSchema = t.Object({
  items: t.Array(ContextInstanceEvaluationSchema, {
    example: [
      {
        _links: {
          self: {
            href: '/api/v2/projects/{projectKey}/environments/{environmentKey}/flags/evaluate',
            type: 'application/json',
          },
          site: {
            href: '/my-project/my-environment/features/sort.order/targeting',
            type: 'text/html',
          },
        },
        _value: true,
        key: 'sort.order',
        name: 'SortOrder',
        reason: { kind: 'FALLTHROUGH' },
      },
      {
        _links: {
          self: {
            href: '/api/v2/projects/{projectKey}/environments/{environmentKey}/flags/evaluate',
            type: 'application/json',
          },
          site: {
            href: '/my-project/my-environment/features/alternate.page/targeting',
            type: 'text/html',
          },
        },
        _value: false,
        key: 'alternate.page',
        name: 'AlternatePage',
        reason: {
          kind: 'RULE_MATCH',
          ruleID: 'b2530cdf-14c6-4e16-b660-00239e08f19b',
          ruleIndex: 1,
        },
      },
    ],
    description: 'Details on the flag evaluations for this context instance',
  }),
  totalCount: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 2, description: 'The number of flags' }),
  ),
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      self: {
        href: '/api/v2/projects/{projectKey}/environments/{environmentKey}/flags/evaluate',
        type: 'application/json',
      },
    },
    description: 'The location and content type of related resources',
  }),
})

export const ContextInstanceSegmentMembershipSchema = t.Object({
  name: t.String({ example: 'Segment Name', description: 'A human-friendly name for the segment' }),
  key: t.String({
    example: 'segment-key-123abc',
    description: 'A unique key used to reference the segment',
  }),
  description: t.String({
    example: 'Segment description',
    description: "A description of the segment's purpose",
  }),
  unbounded: t.Boolean({
    example: false,
    description:
      'Whether this is an unbounded segment. Unbounded segments, also called big segments, may be list-based segments with more than 15,000 entries, or synced segments.',
  }),
  external: t.String({
    example: 'https://amplitude.com/myCohort',
    description: 'If the segment is a synced segment, the name of the external source',
  }),
  isMember: t.Boolean({
    example: true,
    description:
      'Whether the context is a member of this segment, either by explicit inclusion or by rule matching',
  }),
  isIndividuallyTargeted: t.Boolean({
    example: true,
    description: 'Whether the context is explicitly included in this segment',
  }),
  isRuleTargeted: t.Boolean({
    example: false,
    description:
      "Whether the context is captured by this segment's rules. The value of this field is undefined if the context is also explicitly included (<code>isIndividuallyTargeted</code> is <code>true</code>).",
  }),
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
})

export const ContextInstanceSegmentMembershipsSchema = t.Object({
  items: t.Array(ContextInstanceSegmentMembershipSchema),
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
})

export const ContextKindCreatedFromSchema = t.String()

export const ContextKindEnvironmentObservationSchema = t.Object({
  environmentKey: t.String({ example: 'production', description: 'The environment key' }),
  lastSeen: UnixMillisSchema,
})

export const ContextKindRepSchema = t.Object({
  key: t.String({ example: 'organization-key-123abc', description: 'The context kind key' }),
  name: t.String({ example: 'Organization', description: 'The context kind name' }),
  description: t.String({
    example: 'An example context kind, to enable targeting based on organization',
    description: 'The context kind description',
  }),
  version: t.Integer({
    maximum: 9007199254740991,
    example: 4,
    description: 'The context kind version',
  }),
  creationDate: UnixMillisSchema,
  lastModified: UnixMillisSchema,
  lastSeen: t.Optional(UnixMillisSchema),
  environmentObservations: t.Optional(
    t.Array(ContextKindEnvironmentObservationSchema, {
      description:
        'Recent environment observations retained from flag evaluations. This is not a complete historical record.',
    }),
  ),
  createdFrom: ContextKindCreatedFromSchema,
  hideInTargeting: t.Optional(t.Boolean({ example: false, description: 'Alias for archived.' })),
  archived: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Whether the context kind is archived. Archived context kinds are unavailable for targeting.',
    }),
  ),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
})

export const ContextKindsCollectionRepSchema = t.Object({
  items: t.Array(ContextKindRepSchema, { description: 'An array of context kinds' }),
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
})

export const ContextRecordSchema = t.Object({
  lastSeen: t.Optional(
    t.Date({
      example: '2022-04-15T15:00:57.526470334Z',
      description: 'Timestamp of the last time an evaluation occurred for this context',
    }),
  ),
  applicationId: t.Optional(
    t.String({
      example: 'GoSDK/1.2',
      description:
        "An identifier representing the application where the LaunchDarkly SDK is running. Populated when you get contexts by kind and key. Empty in search results, which return each context's most recently reported data.",
    }),
  ),
  context: t.Unknown(),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      example: {
        parent: {
          href: '/api/v2/projects/my-project/environments/my-environment',
          type: 'application/json',
        },
        self: {
          href: '/api/v2/projects/my-project/environments/my-env/contexts/organization:launch-darkly:user:henry?filter=applicationid+equals+%22GoSDK%2F1.2%22',
          type: 'application/json',
        },
        site: {
          href: '/my-project/my-environment/context/organization:launch-darkly:user:henry',
          type: 'text/html',
        },
      },
      description: 'The location and content type of related resources',
    }),
  ),
  _access: t.Optional(AccessSchema),
  associatedContexts: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Deprecated. This value is always 1.',
      deprecated: true,
    }),
  ),
})

export const ContextSearchSchema = t.Object({
  filter: t.Optional(
    t.String({
      example: '*.name startsWith Jo,kind anyOf ["user","organization"]',
      description: 'A collection of context filters',
    }),
  ),
  sort: t.Optional(
    t.String({
      example: '-ts',
      description:
        'Specifies a field by which to sort. LaunchDarkly supports sorting by timestamp in ascending order by specifying <code>ts</code> for this value, or descending order by specifying <code>-ts</code>.',
    }),
  ),
  limit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description:
        'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
    }),
  ),
  continuationToken: t.Optional(
    t.String({
      example: 'QAGFKH1313KUGI2351',
      description:
        'Limits results to contexts with sort values after the value specified. You can use this for pagination, however, we recommend using the <code>next</code> link instead, because this value is an obfuscated string.',
    }),
  ),
})

export const ContextsSchema = t.Object({
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      example: {
        next: {
          href: '/app.launchdarkly.com/api/v2/projects/my-project/environments/my-environment/contexts?filter=kind:{"equals": ["organization"]}&limit=2&continuationToken=QAGFKH1313KUGI2351',
          type: 'application/json',
        },
        self: {
          href: '/api/v2/projects/my-proj/environments/my-env/contexts?filter=kind:{"equals": ["organization"]}&limit=2&continuationToken=QAGFKH1313KUGI2351',
          type: 'application/json',
        },
      },
      description: 'The location and content type of related resources',
    }),
  ),
  totalCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description:
        'The number of matching contexts. This value is approximate and may be omitted if it is unavailable.',
    }),
  ),
  _environmentId: t.String({
    example: '57be1db38b75bf0772d11384',
    description: 'The environment ID where the context was evaluated',
  }),
  continuationToken: t.Optional(
    t.String({
      example: 'QAGFKH1313KUGI2351',
      description:
        'An obfuscated string that references the last context on the previous page of results. You can use this for pagination, however, we recommend using the <code>next</code> link instead.',
    }),
  ),
  items: t.Array(ContextRecordSchema, {
    description:
      'A collection of contexts. Can include multiple versions of contexts that have the same <code>kind</code> and <code>key</code>, but different <code>applicationId</code>s.',
  }),
})

export const CountBucketSchema = t.Object({
  timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const CountBucketsResultSchema = t.Object({
  buckets: t.Array(CountBucketSchema),
  totalCount: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  bucketIntervalMs: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const CovariateInfoRepSchema = t.Object({
  id: t.String({
    example: '74a49a2b-4834-4246-917e-5d85231d8c2a',
    description: 'The ID of the covariate matrix',
  }),
  fileName: t.String({
    example: 'covariate.csv',
    description: 'The file name of the uploaded covariate matrix',
  }),
  createdAt: UnixMillisSchema,
})

export const CreateApprovalRequestRequestSchema = t.Object({
  resourceId: t.String({
    example: 'proj/projKey:env/envKey:flag/flagKey',
    description: 'String representation of the resource specifier',
  }),
  comment: t.Optional(
    t.String({
      example: 'optional comment',
      description: 'Optional comment describing the approval request',
    }),
  ),
  description: t.String({
    example: 'Requesting to update targeting',
    description: "A brief description of the changes you're requesting",
  }),
  instructions: InstructionsSchema,
  notifyMemberIds: t.Optional(
    t.Array(t.String(), {
      example: ['1234a56b7c89d012345e678f'],
      description:
        'An array of member IDs. These members are notified to review the approval request.',
    }),
  ),
  notifyTeamKeys: t.Optional(
    t.Array(t.String(), {
      example: ['example-reviewer-team'],
      description:
        'An array of team keys. The members of these teams are notified to review the approval request.',
    }),
  ),
  integrationConfig: t.Optional(FormVariableConfigSchema),
})

export const PhaseConfigurationSchema = t.Object({})

export const CreatePhaseInputSchema = t.Object({
  audiences: t.Array(AudiencePostSchema, {
    description:
      'An ordered list of the audiences for this release phase. Each audience corresponds to a LaunchDarkly environment.',
  }),
  name: t.String({ example: 'Phase 1 - Testing', description: 'The release phase name' }),
  configuration: t.Optional(PhaseConfigurationSchema),
})

export const CreatePipelineReleaseInputSchema = t.Object({
  releaseVariationId: t.Optional(
    t.String({ description: 'The variation id to release to across all phases' }),
  ),
  releasePipelineKey: t.String({
    description: 'The key of the release pipeline to attach the flag to',
  }),
})

export const CreateReleasePipelineInputSchema = t.Object({
  description: t.Optional(
    t.String({
      example: 'Standard pipeline to roll out to production',
      description: 'The release pipeline description',
    }),
  ),
  key: t.String({
    example: 'standard-pipeline',
    description: 'The unique identifier of this release pipeline',
  }),
  name: t.String({ example: 'Standard Pipeline', description: 'The name of the release pipeline' }),
  phases: t.Array(CreatePhaseInputSchema, {
    description:
      'A logical grouping of one or more environments that share attributes for rolling out changes',
  }),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['example-tag'],
      description: 'A list of tags for this release pipeline',
    }),
  ),
  isProjectDefault: t.Optional(
    t.Boolean({
      description:
        'Whether or not the newly created pipeline should be set as the default pipeline for this project',
    }),
  ),
  isLegacy: t.Optional(
    t.Boolean({ description: 'Whether or not the pipeline is enabled for Release Automation.' }),
  ),
})

export const FeatureWorkflowIdSchema = t.String()

export const StageInputSchema = t.Object({
  name: t.Optional(t.String({ example: '10% rollout on day 1', description: 'The stage name' })),
  executeConditionsInSequence: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether to execute the conditions in sequence for the given stage',
    }),
  ),
  conditions: t.Optional(
    t.Array(ConditionInputSchema, {
      example: [
        {
          kind: 'schedule',
          scheduleKind: 'relative',
          waitDuration: 2,
          waitDurationUnit: 'calendarDay',
        },
      ],
      description: 'An array of conditions for the stage',
    }),
  ),
  action: t.Optional(ActionInputSchema),
})

export const CreateWorkflowTemplateInputSchema = t.Object({
  key: t.String(),
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  workflowId: t.Optional(FeatureWorkflowIdSchema),
  stages: t.Optional(t.Array(StageInputSchema)),
  projectKey: t.Optional(t.String()),
  environmentKey: t.Optional(t.String()),
  flagKey: t.Optional(t.String()),
})

export const CustomPropertySchema = t.Object({
  name: t.String({
    example: 'Jira issues',
    description: 'The name of the custom property of this type.',
  }),
  value: t.Array(t.String(), {
    example: ['is-123', 'is-456'],
    description: 'An array of values for the custom property data to associate with this flag.',
  }),
})

export const CustomPropertiesSchema = t.Record(t.String(), CustomPropertySchema)

export const RoleTypeSchema = t.String()

export const ResourceCategorySchema = t.String()

export const CustomRoleSchema = t.Object({
  _id: t.String({ example: '1234a56b7c89d012345e678f', description: 'The ID of the custom role' }),
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
  _access: t.Optional(AccessSchema),
  description: t.Optional(
    t.String({
      example: 'This custom role is just an example',
      description: 'The description of the custom role',
    }),
  ),
  key: t.String({ example: 'example-custom-role', description: 'The key of the custom role' }),
  name: t.String({ example: 'Example custom role', description: 'The name of the custom role' }),
  policy: t.Array(StatementSchema, {
    description: 'An array of the policies that comprise this custom role',
  }),
  basePermissions: t.Optional(RoleTypeSchema),
  resourceCategory: t.Optional(ResourceCategorySchema),
  assignedTo: t.Optional(AssignedToRepSchema),
  _presetBundleVersion: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'If created from a preset, the preset bundle version',
    }),
  ),
  _presetStatements: t.Optional(
    t.Array(StatementSchema, {
      description: 'If created from a preset, the read-only statements copied from the preset',
    }),
  ),
})

export const CustomRolePostSchema = t.Object({
  name: t.String({ example: 'Ops team', description: 'A human-friendly name for the custom role' }),
  key: t.String({ example: 'role-key-123abc', description: 'The custom role key' }),
  description: t.Optional(
    t.String({
      example: 'An example role for members of the ops team',
      description: 'Description of custom role',
    }),
  ),
  policy: StatementPostListSchema,
  basePermissions: t.Optional(RoleTypeSchema),
  resourceCategory: t.Optional(ResourceCategorySchema),
})

export const CustomRolesSchema = t.Object({
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
  items: t.Array(CustomRoleSchema, { description: 'An array of custom roles' }),
  totalCount: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The total number of custom roles' }),
  ),
})

export const ObjectIdSchema = t.String()

export const CustomWorkflowInputSchema = t.Object({
  maintainerId: t.Optional(ObjectIdSchema),
  name: t.String({
    example: 'Progressive rollout starting in two days',
    description: 'The workflow name',
  }),
  description: t.Optional(
    t.String({
      example: 'Turn flag on for 10% of users each day',
      description: 'The workflow description',
    }),
  ),
  stages: t.Optional(t.Array(StageInputSchema, { description: 'A list of the workflow stages' })),
  templateKey: t.Optional(t.String({ description: 'The template key' })),
})

export const StageOutputSchema = t.Object({
  _id: t.String({ example: '12ab3c45de678910abc12345', description: 'The ID of this stage' }),
  name: t.Optional(t.String({ example: '10% rollout on day 1', description: 'The stage name' })),
  conditions: t.Array(ConditionOutputSchema, {
    example: [
      {
        _execution: { status: 'completed' },
        id: '12ab3c45de678910abc12345',
        kind: 'schedule',
        scheduleKind: 'relative',
        waitDuration: 2,
        waitDurationUnit: 'calendarDay',
      },
    ],
    description: 'An array of conditions for the stage',
  }),
  action: ActionOutputSchema,
  _execution: ExecutionOutputSchema,
})

export const RuleClauseSchema = t.Object({
  attribute: t.Optional(
    t.String({
      description: 'The attribute the rule applies to, for example, last name or email address',
    }),
  ),
  op: t.Optional(
    t.UnionEnum(
      [
        'in',
        'endsWith',
        'startsWith',
        'matches',
        'contains',
        'lessThan',
        'lessThanOrEqual',
        'greaterThan',
        'greaterThanOrEqual',
        'before',
        'after',
        'segmentMatch',
        'semVerEqual',
        'semVerLessThan',
        'semVerGreaterThan',
      ],
      { description: 'The operator to apply to the given attribute', default: undefined },
    ),
  ),
  negate: t.Optional(t.Boolean({ description: 'Whether the operator should be negated' })),
})

export const ParameterDefaultSchema = t.Object({
  value: t.Optional(t.Unknown()),
  booleanVariationValue: t.Optional(
    t.Boolean({
      description: 'Variation value for boolean flags. Not applicable for non-boolean flags.',
    }),
  ),
  ruleClause: t.Optional(RuleClauseSchema),
})

export const WorkflowTemplateParameterSchema = t.Object({
  _id: t.Optional(ObjectIdSchema),
  path: t.Optional(
    t.String({
      description:
        'The path of the property to parameterize, relative to its parent condition or instruction',
    }),
  ),
  default: t.Optional(ParameterDefaultSchema),
  valid: t.Optional(
    t.Boolean({
      description: 'Whether the default value is valid for the target flag and environment',
    }),
  ),
})

export const WorkflowTemplateMetadataSchema = t.Object({
  parameters: t.Optional(t.Array(WorkflowTemplateParameterSchema)),
})

export const CustomWorkflowOutputSchema = t.Object({
  _id: t.String({ example: '12ab3c4d5ef1a2345bcde67f', description: 'The ID of the workflow' }),
  _version: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'The version of the workflow',
  }),
  _conflicts: t.Array(ConflictOutputSchema, {
    description: 'Any conflicts that are present in the workflow stages',
  }),
  _creationDate: UnixMillisSchema,
  _maintainerId: t.String({
    example: '12ab3c45de678910abc12345',
    description:
      'The member ID of the maintainer of the workflow. Defaults to the workflow creator.',
  }),
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
  name: t.String({
    example: 'Progressive rollout starting in two days',
    description: 'The name of the workflow',
  }),
  description: t.Optional(
    t.String({
      example: 'Turn flag on for 10% of customers each day',
      description: 'A brief description of the workflow',
    }),
  ),
  kind: t.Optional(t.String({ example: 'custom', description: 'The kind of workflow' })),
  stages: t.Optional(
    t.Array(StageOutputSchema, {
      description:
        'The stages that make up the workflow. Each stage contains conditions and actions.',
    }),
  ),
  _execution: ExecutionOutputSchema,
  meta: t.Optional(WorkflowTemplateMetadataSchema),
  templateKey: t.Optional(
    t.String({
      example: 'example-workflow-template',
      description:
        "For workflows being created from a workflow template, this value is the template's key",
    }),
  ),
})

export const CustomWorkflowsListingOutputSchema = t.Object({
  items: t.Array(CustomWorkflowOutputSchema, { description: 'An array of workflows' }),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of workflows',
  }),
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
})

export const DataExportProjectIdentityIncompleteErrorRepSchema = t.Object({
  code: t.Optional(t.String({ example: 'data_export_project_identity_incomplete' })),
  message: t.Optional(
    t.String({
      example:
        'Data export project identity is incomplete for the requested range; project-grouped usage is unavailable',
    }),
  ),
})

export const SeriesMetadataRepSchema = t.Record(t.String(), t.Unknown())

export const SeriesTimeSliceRepSchema = t.Record(
  t.String(),
  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
)

export const DataExportSeriesListRepSchema = t.Object({
  _links: t.Record(t.String(), t.Unknown(), {
    description: 'The location and content type of related resources',
  }),
  metadata: t.Array(SeriesMetadataRepSchema, { description: 'Metadata about each series' }),
  series: t.Array(SeriesTimeSliceRepSchema, {
    example: [{ '0': 11, '1': 15, time: 1677888000000 }],
    description:
      "An array of data points with timestamps. Each element of the array is an object with a 'time' field, whose value is the timestamp, and one or more key fields. If there are multiple key fields, they are labeled '0', '1', and so on, and are explained in the <code>metadata</code>.",
  }),
  dataThrough: t.Optional(
    t.String({
      example: '2026-09-30T15:00:00Z',
      description:
        "The end of the latest hour written by this source's usage pipeline, as an RFC 3339 UTC timestamp. It is measured across all accounts, not only yours, and usage after this time is not counted yet. Omitted when the watermark is unavailable.",
    }),
  ),
  delayed: t.Optional(
    t.Boolean({
      example: false,
      description:
        "Whether this source's usage pipeline is late: it wrote every hour of the 24 hours ending at <code>dataThrough</code>, and more than three hours have passed since <code>dataThrough</code>. Always <code>false</code> for a source with gaps in those 24 hours, where gaps usually mean no usage rather than a stalled pipeline. Omitted when <code>dataThrough</code> is omitted.",
    }),
  ),
})

export const DateVersionSchema = t.Integer({ maximum: 9007199254740991 })

export const DefaultClientSideAvailabilitySchema = t.Object({
  usingMobileKey: t.Boolean({
    example: true,
    description: 'Whether to enable availability for mobile SDKs',
  }),
  usingEnvironmentId: t.Boolean({
    example: true,
    description: 'Whether to enable availability for client-side SDKs',
  }),
})

export const DefaultClientSideAvailabilityPostSchema = t.Object({
  usingEnvironmentId: t.Boolean({
    example: true,
    description: 'Whether to enable availability for client-side SDKs.',
  }),
  usingMobileKey: t.Boolean({
    example: true,
    description: 'Whether to enable availability for mobile SDKs.',
  }),
})

export const DefaultsSchema = t.Object({
  onVariation: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description:
      'The index, from the array of variations for this flag, of the variation to serve by default when targeting is on.',
  }),
  offVariation: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'The index, from the array of variations for this flag, of the variation to serve by default when targeting is off.',
  }),
})

export const MetricDataSourceRefRepSchema = t.Object({
  key: t.String(),
  environmentKey: t.Optional(t.String()),
  _name: t.Optional(t.String()),
  _integrationKey: t.Optional(t.String()),
})

export const EventFilterSchema = t.Object({
  type: t.String({
    example: 'contextAttribute',
    description: 'Filter type. One of [contextAttribute, eventProperty, group]',
  }),
  attribute: t.Optional(
    t.String({
      example: 'country',
      description:
        'If not a group node, the context attribute name or event property name to filter on',
    }),
  ),
  op: OperatorSchema,
  values: t.Array(t.Unknown(), {
    example: ['JP'],
    description:
      'The context attribute / event property values or group member nodes. Numeric values must not exceed 14 decimal places.',
  }),
  contextKind: t.Optional(
    t.String({ example: 'user', description: 'For context attribute filters, the context kind.' }),
  ),
  negate: t.Boolean({
    example: false,
    description: "If set, then take the inverse of the operator. 'in' becomes 'not in'.",
  }),
})

export const DenominatorPostSchema = t.Object({
  eventName: t.Optional(
    t.String({
      example: 'checkout.started',
      description: 'The warehouse event column for the denominator. Required.',
    }),
  ),
  isNumeric: t.Optional(
    t.Boolean({ description: 'Whether the denominator aggregates a numeric value' }),
  ),
  dataSource: t.Optional(MetricDataSourceRefRepSchema),
  unitAggregationType: t.Optional(
    t.String({
      example: 'sum',
      description:
        'How individual unit values are aggregated. One of: average, sum, count_distinct',
    }),
  ),
  unitAggregationField: t.Optional(
    t.String({
      description:
        'The warehouse column to use for counting distinct values. Required when the unitAggregationType is count_distinct.',
    }),
  ),
  valueColumn: t.Optional(
    t.String({
      description:
        'For a numeric denominator, the column holding the numeric value. Overrides the value column mapped on the denominator data source.',
    }),
  ),
  filters: t.Optional(EventFilterSchema),
  windowStartOffset: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Start of the measurement window in milliseconds',
    }),
  ),
  windowEndOffset: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'End of the measurement window in milliseconds',
    }),
  ),
  winsorLowerPercentile: t.Optional(
    t.Number({ description: 'Lower winsorization percentile in the open interval (0, 100)' }),
  ),
  winsorUpperPercentile: t.Optional(
    t.Number({ description: 'Upper winsorization percentile in the open interval (0, 100)' }),
  ),
  winsorIncludeImputed: t.Optional(
    t.Boolean({
      description: 'When true, includes imputed zeros in the percentile bound calculation',
    }),
  ),
})

export const DependentExperimentRepSchema = t.Object({
  key: t.String({ example: 'experiment-key-123abc', description: 'The experiment key' }),
  name: t.String({ example: 'Example experiment', description: 'The experiment name' }),
  environmentId: t.String({
    example: '1234a56b7c89d012345e678f',
    description: 'The environment ID',
  }),
  environmentKey: t.String({ example: 'production', description: 'The environment key' }),
  creationDate: UnixMillisSchema,
  archivedDate: t.Optional(UnixMillisSchema),
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      parent: {
        href: '/api/v2/projects/my-project/environments/my-environment',
        type: 'application/json',
      },
      self: {
        href: '/api/v2/projects/my-project/environments/my-environment/experiments/example-experiment',
        type: 'application/json',
      },
    },
    description: 'The location and content type of related resources',
  }),
})

export const DependentExperimentListRepSchema = t.Array(DependentExperimentRepSchema)

export const DependentFlagSchema = t.Object({
  name: t.Optional(t.String({ example: 'Example dependent flag', description: 'The flag name' })),
  key: t.String({ example: 'dependent-flag-key-123abc', description: 'The flag key' }),
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
  _site: LinkSchema,
})

export const DependentFlagEnvironmentSchema = t.Object({
  name: t.Optional(
    t.String({ example: 'Example environment', description: 'The environment name' }),
  ),
  key: t.String({ example: 'environment-key-123abc', description: 'The environment key' }),
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
  _site: LinkSchema,
})

export const DependentFlagsByEnvironmentSchema = t.Object({
  items: t.Array(DependentFlagSchema, {
    description:
      'A list of dependent flags, which are flags that use the requested flag as a prerequisite',
  }),
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
  _site: LinkSchema,
})

export const DependentMetricGroupRepSchema = t.Object({
  key: t.String({
    example: 'metric-group-key-123abc',
    description: 'A unique key to reference the metric group',
  }),
  name: t.String({
    example: 'My metric group',
    description: 'A human-friendly name for the metric group',
  }),
  kind: t.UnionEnum(['funnel', 'standard'], {
    example: 'funnel',
    description: 'The type of the metric group',
    default: undefined,
  }),
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      parent: { href: '/api/v2/projects/my-project', type: 'application/json' },
      self: {
        href: '/api/v2/projects/my-project/metric-groups/my-metric-group',
        type: 'application/json',
      },
    },
    description: 'The location and content type of related resources',
  }),
})

export const MetricInGroupRepSchema = t.Object({
  key: t.String({ example: 'metric-key-123abc', description: 'The metric key' }),
  _versionId: t.Optional(
    t.String({ example: 'version-id-123abc', description: 'The version ID of the metric' }),
  ),
  name: t.String({ example: 'Example metric', description: 'The metric name' }),
  kind: t.UnionEnum(['pageview', 'click', 'custom', 'trace'], {
    example: 'custom',
    description: 'The kind of event the metric tracks',
    default: undefined,
  }),
  isNumeric: t.Optional(
    t.Boolean({
      example: true,
      description:
        'For custom metrics, whether to track numeric changes in value against a baseline (<code>true</code>) or to track a conversion when an end user takes an action (<code>false</code>).',
    }),
  ),
  unitAggregationType: t.Optional(
    t.UnionEnum(['sum', 'average', 'count_distinct'], {
      example: 'sum',
      description: 'The type of unit aggregation to use for the metric',
      default: undefined,
    }),
  ),
  analysisType: t.Optional(
    t.UnionEnum(['mean', 'percentile'], {
      example: 'mean',
      description: 'The method for analyzing metric events',
      default: undefined,
    }),
  ),
  eventKey: t.Optional(
    t.String({
      example: 'event-key-123abc',
      description: 'The event key sent with the metric. Only relevant for custom metrics.',
    }),
  ),
  analysisUnit: t.Optional(
    t.String({
      description:
        'The context kind used as the analysis unit for this metric in the experiment iteration',
    }),
  ),
  _links: t.Record(t.String(), LinkSchema, {
    example: { self: { href: '/api/v2/metrics/my-project/my-metric', type: 'application/json' } },
    description: 'The location and content type of related resources',
  }),
  nameInGroup: t.Optional(
    t.String({
      example: 'Step 1',
      description:
        'Name of the metric when used within the associated metric group. Can be different from the original name of the metric. Required if and only if the metric group is a <code>funnel</code>.',
    }),
  ),
  randomizationUnits: t.Optional(
    t.Array(t.String(), {
      example: ['user'],
      description: 'Deprecated, use <code>analysisUnits</code> instead.',
      deprecated: true,
    }),
  ),
  analysisUnits: t.Optional(
    t.Array(t.String(), {
      example: ['user'],
      description: 'An array of analysis units allowed for this metric.',
    }),
  ),
})

export const DependentMetricGroupRepWithMetricsSchema = t.Object({
  key: t.String({
    example: 'metric-group-key-123abc',
    description: 'A unique key to reference the metric group',
  }),
  name: t.String({
    example: 'My metric group',
    description: 'A human-friendly name for the metric group',
  }),
  kind: t.UnionEnum(['funnel', 'standard'], {
    example: 'funnel',
    description: 'The type of the metric group',
    default: undefined,
  }),
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      parent: { href: '/api/v2/projects/my-project', type: 'application/json' },
      self: {
        href: '/api/v2/projects/my-project/metric-groups/my-metric-group',
        type: 'application/json',
      },
    },
    description: 'The location and content type of related resources',
  }),
  metrics: t.Optional(
    t.Array(MetricInGroupRepSchema, { description: 'The metrics in the metric group' }),
  ),
})

export const DependentMetricOrMetricGroupRepSchema = t.Object({
  key: t.String({
    example: 'metric-key-123abc',
    description: 'A unique key to reference the metric or metric group',
  }),
  _versionId: t.String({ description: 'The version ID of the metric or metric group' }),
  name: t.String({
    example: 'My metric',
    description: 'A human-friendly name for the metric or metric group',
  }),
  kind: t.UnionEnum(['pageview', 'click', 'custom', 'trace', 'funnel', 'standard'], {
    example: 'custom',
    description:
      'If this is a metric, then it represents the kind of event the metric tracks. If this is a metric group, then it represents the group type',
    default: undefined,
  }),
  isNumeric: t.Optional(
    t.Boolean({
      example: true,
      description:
        'For custom and trace metrics, whether to track numeric changes in value against a baseline (<code>true</code>) or to track a conversion when an end user takes an action (<code>false</code>).',
    }),
  ),
  eventKey: t.Optional(
    t.String({
      example: 'event-key-123abc',
      description: 'The event key sent with the metric. Only relevant for custom metrics.',
    }),
  ),
  _links: t.Record(t.String(), LinkSchema, {
    example: { self: { href: '/api/v2/metrics/my-project/my-metric', type: 'application/json' } },
    description: 'The location and content type of related resources',
  }),
  isGroup: t.Boolean({ description: 'Whether this is a metric group or a metric' }),
  metrics: t.Optional(
    t.Array(MetricInGroupRepSchema, {
      description: 'An ordered list of the metrics in this metric group',
    }),
  ),
  analysisType: t.Optional(
    t.UnionEnum(['mean', 'percentile'], {
      example: 'mean',
      description:
        'The method for analyzing metric events. Only set for individual metrics, not metric groups.',
      default: undefined,
    }),
  ),
  analysisUnit: t.Optional(
    t.String({
      example: 'user',
      description:
        "The context kind chosen as the analysis unit for this metric in the iteration. If null, analysis uses the iteration's randomization unit.",
    }),
  ),
})

export const DependentReleasePhaseRepSchema = t.Object({
  _id: t.String({
    example: '885ccadf-181b-4a9a-8414-7ad6f7ba2db0',
    description: 'The guarded rollout release phase ID',
  }),
  flagKey: t.String({ example: 'my-flag', description: 'The guarded rollout flag key ' }),
  flagName: t.String({ example: 'My Flag', description: 'The guarded rollout flag name ' }),
  flagPurpose: t.Optional(
    t.String({ example: 'migration', description: 'The guarded rollout flag purpose' }),
  ),
  environmentKey: t.String({
    example: 'production',
    description: 'The guarded rollout environment key',
  }),
  environmentName: t.String({
    example: 'Production',
    description: 'The guarded rollout environment name',
  }),
  status: t.String({ example: 'monitoring', description: 'The guarded rollout status' }),
  creationDate: UnixMillisSchema,
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      self: {
        href: '/internal/projects/my-project/flags/my-flag/environments/production/releases/1b2a3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d',
        type: 'application/json',
      },
    },
    description: 'The location and content type of related resources',
  }),
})

export const RedshiftDataExportCompletedArtifactsRepSchema = t.Object({
  sqlSetupScript: t.Optional(
    t.String({
      description:
        "The SQL setup script originally run against the Redshift cluster, rehydrated from the destination's persisted custom names.",
    }),
  ),
  s3BucketName: t.Optional(
    t.String({
      description:
        'The S3 staging bucket name used by the destination. This is the customer-supplied bucket name, or the auto-generated name for destinations that did not set one.',
    }),
  ),
})

export const DestinationSchema = t.Object({
  _id: t.Optional(
    t.String({
      example: '610addeadbeefaa86ec9a7d4',
      description: 'The ID of this Data Export destination',
    }),
  ),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      example: {
        parent: { href: '/api/v2/destinations', type: 'application/json' },
        self: {
          href: '/api/v2/destinations/my-project/my-environment/610addeadbeefaa86ec9a7d4',
          type: 'application/json',
        },
      },
      description: 'The location and content type of related resources',
    }),
  ),
  name: t.Optional(
    t.String({
      example: 'example-destination',
      description: 'A human-readable name for your Data Export destination',
    }),
  ),
  kind: t.Optional(
    t.UnionEnum(
      [
        'google-pubsub',
        'kinesis',
        'mparticle',
        'segment',
        'azure-event-hubs',
        'snowflake-v2',
        'databricks',
        'bigquery',
        'redshift',
      ],
      {
        example: 'google-pubsub',
        description: 'The type of Data Export destination',
        default: undefined,
      },
    ),
  ),
  version: t.Optional(t.Number({ format: 'double', example: 1 })),
  config: t.Optional(t.Unknown()),
  on: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether the export is on, that is, the status of the integration',
    }),
  ),
  createdAt: t.Optional(UnixMillisSchema),
  maintainerId: t.Optional(
    t.String({
      example: '569f183514f4432160000007',
      description: 'The ID of the member who maintains this Data Export destination',
    }),
  ),
  _access: t.Optional(AccessSchema),
  completedArtifacts: t.Optional(RedshiftDataExportCompletedArtifactsRepSchema),
})

export const DestinationPostSchema = t.Object({
  name: t.Optional(
    t.String({
      example: 'example-destination',
      description: 'A human-readable name for your Data Export destination',
    }),
  ),
  kind: t.Optional(
    t.UnionEnum(
      [
        'google-pubsub',
        'kinesis',
        'mparticle',
        'segment',
        'azure-event-hubs',
        'snowflake-v2',
        'databricks',
        'bigquery',
        'redshift',
      ],
      {
        example: 'google-pubsub',
        description: 'The type of Data Export destination',
        default: undefined,
      },
    ),
  ),
  config: t.Optional(t.Unknown()),
  on: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Whether the export is on. Displayed as the integration status in the LaunchDarkly UI.',
    }),
  ),
})

export const DestinationsSchema = t.Object({
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      example: { self: { href: '/api/v2/destinations', type: 'application/json' } },
      description: 'The location and content type of related resources',
    }),
  ),
  items: t.Optional(
    t.Array(DestinationSchema, { description: 'An array of Data Export destinations' }),
  ),
})

export const EnvironmentSchema = t.Object({
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      self: {
        href: '/api/v2/projects/my-project/environments/my-environment',
        type: 'application/json',
      },
    },
    description: 'The location and content type of related resources',
  }),
  _id: t.String({
    example: '57be1db38b75bf0772d11384',
    description:
      'The ID for the environment. Use this as the client-side ID for authorization in some client-side SDKs, and to associate LaunchDarkly environments with CDN integrations in edge SDKs.',
  }),
  key: t.String({
    example: 'environment-key-123abc',
    description: 'A project-unique key for the new environment',
  }),
  name: t.String({
    example: 'My Environment',
    description: 'A human-friendly name for the new environment',
  }),
  apiKey: t.String({
    example: 'sdk-xxx',
    description: 'The SDK key for the environment. Use this for authorization in server-side SDKs.',
  }),
  mobileKey: t.String({
    example: 'mob-xxx',
    description: 'The mobile key for the environment. Use this for authorization in mobile SDKs.',
  }),
  color: t.String({
    example: 'F5A623',
    description: 'The color used to indicate this environment in the UI',
  }),
  defaultTtl: t.Integer({
    maximum: 9007199254740991,
    example: 5,
    description:
      'The default time (in minutes) that the PHP SDK can cache feature flag rules locally',
  }),
  secureMode: t.Boolean({
    example: true,
    description:
      'Ensures that one end user of the client-side SDK cannot inspect the variations for another end user',
  }),
  _access: t.Optional(AccessSchema),
  defaultTrackEvents: t.Boolean({
    example: false,
    description:
      "The initial value of trackEvents for flags created in this environment. Does not affect existing flags. Required for Data Export, but doesn't enable Data Export on its own.",
  }),
  requireComments: t.Boolean({
    example: true,
    description:
      'Whether members who modify flags and segments through the LaunchDarkly user interface are required to add a comment',
  }),
  confirmChanges: t.Boolean({
    example: true,
    description:
      'Whether members who modify flags and segments through the LaunchDarkly user interface are required to confirm those changes',
  }),
  tags: t.Array(t.String(), {
    example: ['ops'],
    description: 'A list of tags for this environment',
  }),
  approvalSettings: t.Optional(ApprovalSettingsSchema),
  resourceApprovalSettings: t.Optional(
    t.Record(t.String(), ApprovalSettingsSchema, {
      description:
        'Details about the approval settings for other resources in this environment, organized by resource kind (for example, "aiconfig" and "segment")',
    }),
  ),
  critical: t.Boolean({ example: true, description: 'Whether the environment is critical' }),
})

export const SourceEnvSchema = t.Object({
  key: t.Optional(t.String({ description: 'The key of the source environment to clone from' })),
  version: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        '(Optional) The version number of the source environment to clone from. Used for optimistic locking',
    }),
  ),
})

export const EnvironmentPostSchema = t.Object({
  name: t.String({
    example: 'My Environment',
    description: 'A human-friendly name for the new environment',
  }),
  key: t.String({
    example: 'environment-key-123abc',
    description: 'A project-unique key for the new environment',
  }),
  color: t.String({
    example: 'F5A623',
    description: 'A color to indicate this environment in the UI',
  }),
  defaultTtl: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description:
        'The default time (in minutes) that the PHP SDK can cache feature flag rules locally',
    }),
  ),
  secureMode: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Ensures that one end user of the client-side SDK cannot inspect the variations for another end user',
    }),
  ),
  defaultTrackEvents: t.Optional(
    t.Boolean({
      example: false,
      description:
        "The initial value of trackEvents for flags created in this environment. Does not affect existing flags. Required for Data Export, but doesn't enable Data Export on its own.",
    }),
  ),
  confirmChanges: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Requires confirmation for all flag and segment changes via the UI in this environment',
    }),
  ),
  requireComments: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Requires comments for all flag and segment changes via the UI in this environment',
    }),
  ),
  tags: t.Optional(
    t.Array(t.String(), { example: ['ops'], description: 'Tags to apply to the new environment' }),
  ),
  source: t.Optional(SourceEnvSchema),
  critical: t.Optional(
    t.Boolean({ example: true, description: 'Whether the environment is critical' }),
  ),
})

export const EnvironmentsSchema = t.Object({
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
  totalCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'The number of environments returned',
    }),
  ),
  items: t.Array(EnvironmentSchema, { description: 'An array of environments' }),
})

export const EvaluationReasonSchema = t.Object({
  kind: t.String({
    example: 'OFF',
    description: 'Describes the general reason that LaunchDarkly selected this variation.',
  }),
  ruleIndex: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 3,
      description:
        "The positional index of the matching rule if the kind is 'RULE_MATCH'. The index is 0-based.",
    }),
  ),
  ruleID: t.Optional(
    t.String({
      example: '1234567890',
      description: "The unique identifier of the matching rule if the kind is 'RULE_MATCH'.",
    }),
  ),
  prerequisiteKey: t.Optional(
    t.String({
      example: 'someotherflagkey',
      description: "The key of the flag that failed if the kind is 'PREREQUISITE_FAILED'.",
    }),
  ),
  inExperiment: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates whether the evaluation occurred as part of an experiment.',
    }),
  ),
  errorKind: t.Optional(
    t.String({
      example: 'USER_NOT_SPECIFIED',
      description: "The specific error type if the kind is 'ERROR'.",
    }),
  ),
})

export const ProjectSchema = t.Object({
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      environments: { href: '/api/v2/projects/my-project/environments', type: 'application/json' },
      self: { href: '/api/v2/projects/my-project', type: 'application/json' },
    },
    description: 'The location and content type of related resources',
  }),
  _id: t.String({ example: '57be1db38b75bf0772d11383', description: 'The ID of this project' }),
  key: t.String({ example: 'project-key-123abc', description: 'The key of this project' }),
  includeInSnippetByDefault: t.Boolean({
    example: true,
    description:
      'Whether or not flags created in this project are made available to the client-side JavaScript SDK by default',
  }),
  defaultClientSideAvailability: t.Optional(ClientSideAvailabilitySchema),
  name: t.String({ example: 'My Project', description: 'A human-friendly name for the project' }),
  _access: t.Optional(AccessSchema),
  tags: t.Array(t.String(), { example: ['ops'], description: 'A list of tags for the project' }),
  defaultReleasePipelineKey: t.Optional(
    t.String({ description: 'The key of the default release pipeline for this project' }),
  ),
  environments: t.Optional(EnvironmentsSchema),
})

export const VariationSchema = t.Object({
  _id: t.Optional(
    t.String({ description: 'The ID of the variation. Leave empty when you are creating a flag.' }),
  ),
  value: t.Unknown(),
  valueHash: t.Optional(
    t.String({
      description:
        'A deterministic hash of the canonicalized variation <code>value</code>. Computed server-side; ignored if supplied in request bodies.',
    }),
  ),
  description: t.Optional(
    t.String({
      description:
        'Description of the variation. Defaults to an empty string, but is omitted from the response if not set.',
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'A human-friendly name for the variation. Defaults to an empty string, but is omitted from the response if not set.',
    }),
  ),
})

export const ExpandedFlagRepSchema = t.Object({
  name: t.String({ example: 'My Flag', description: 'A human-friendly name for the feature flag' }),
  kind: t.UnionEnum(['boolean', 'multivariate'], {
    example: 'boolean',
    description: 'Kind of feature flag',
    default: undefined,
  }),
  description: t.Optional(
    t.String({
      example: 'This flag controls the example widgets',
      description: 'Description of the feature flag',
    }),
  ),
  key: t.String({
    example: 'flag-key-123abc',
    description: 'A unique key used to reference the flag in your code',
  }),
  _version: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Version of the feature flag',
  }),
  creationDate: UnixMillisSchema,
  includeInSnippet: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Deprecated, use <code>clientSideAvailability</code>. Whether this flag should be made available to the client-side JavaScript SDK',
      deprecated: true,
    }),
  ),
  clientSideAvailability: t.Optional(ClientSideAvailabilitySchema),
  variations: t.Array(VariationSchema, {
    example: [
      { _id: 'e432f62b-55f6-49dd-a02f-eb24acf39d05', value: true },
      { _id: 'a00bf58d-d252-476c-b915-15a74becacb4', value: false },
    ],
    description: 'An array of possible variations for the flag',
  }),
  temporary: t.Boolean({ example: true, description: 'Whether the flag is a temporary flag' }),
  tags: t.Array(t.String(), { example: ['example-tag'], description: 'Tags for the feature flag' }),
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      parent: { href: '/api/v2/flags/my-project', type: 'application/json' },
      self: { href: '/api/v2/flags/my-project/my-flag', type: 'application/json' },
    },
    description: 'The location and content type of related resources',
  }),
  maintainerId: t.Optional(
    t.String({
      example: '569f183514f4432160000007',
      description: 'The ID of the member who maintains the flag',
    }),
  ),
  _maintainer: t.Optional(MemberSummarySchema),
  customProperties: CustomPropertiesSchema,
  archived: t.Boolean({
    example: false,
    description: 'Boolean indicating if the feature flag is archived',
  }),
  archivedDate: t.Optional(UnixMillisSchema),
  defaults: t.Optional(DefaultsSchema),
})

export const ExpandedExperimentRepSchema = t.Object({
  key: t.String({ example: 'experiment-key-123abc', description: 'The key of the experiment' }),
  name: t.String({ example: 'My Experiment', description: 'The name of the experiment' }),
  _access: t.Optional(AccessSchema),
})

export const SegmentTargetSchema = t.Object({
  values: t.Optional(t.Array(t.String())),
  contextKind: t.Optional(t.String()),
})

export const UserSegmentRuleSchema = t.Object({
  _id: t.Optional(t.String()),
  clauses: t.Array(ClauseSchema),
  weight: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rolloutContextKind: t.Optional(t.String()),
  bucketBy: t.Optional(t.String()),
  description: t.Optional(t.String()),
})

export const SegmentIdSchema = t.String()

export const SegmentMetadataSchema = t.Object({
  envId: t.Optional(t.String()),
  segmentId: t.Optional(SegmentIdSchema),
  version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  includedCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  excludedCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  lastModified: t.Optional(UnixMillisSchema),
  deleted: t.Optional(t.Boolean()),
})

export const UserSegmentSchema = t.Object({
  name: t.String({
    example: 'Example segment',
    description: 'A human-friendly name for the segment.',
  }),
  description: t.Optional(
    t.String({
      example: 'Bundle our sample customers together',
      description:
        "A description of the segment's purpose. Defaults to <code>null</code> and is omitted in the response if not provided.",
    }),
  ),
  tags: t.Array(t.String(), {
    example: ['testing'],
    description: 'Tags for the segment. Defaults to an empty array.',
  }),
  creationDate: UnixMillisSchema,
  lastModifiedDate: UnixMillisSchema,
  key: t.String({
    example: 'segment-key-123abc',
    description: 'A unique key used to reference the segment',
  }),
  included: t.Optional(
    t.Array(t.String(), {
      example: ['user-key-123abc'],
      description:
        'An array of keys for included targets. Included individual targets are always segment members, regardless of segment rules. For list-based segments over 15,000 entries, also called big segments, this array is either empty or omitted.',
    }),
  ),
  excluded: t.Optional(
    t.Array(t.String(), {
      example: ['user-key-123abc'],
      description:
        'An array of keys for excluded targets. Segment rules bypass individual excluded targets, so they will never be included based on rules. Excluded targets may still be included explicitly. This value is omitted for list-based segments over 15,000 entries, also called big segments.',
    }),
  ),
  includedContexts: t.Optional(t.Array(SegmentTargetSchema)),
  excludedContexts: t.Optional(t.Array(SegmentTargetSchema)),
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
  rules: t.Array(UserSegmentRuleSchema, {
    example: [
      {
        _id: '1234a56b7c89d012345e678f',
        clauses: [
          {
            _id: '12ab3c45de678910fab12345',
            attribute: 'email',
            negate: false,
            op: 'endsWith',
            values: ['.edu'],
          },
        ],
      },
    ],
    description: 'An array of the targeting rules for this segment.',
  }),
  version: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Version of the segment',
  }),
  deleted: t.Boolean({ example: false, description: 'Whether the segment has been deleted' }),
  _access: t.Optional(AccessSchema),
  _flags: t.Optional(
    t.Array(FlagListingRepSchema, {
      description:
        'A list of flags targeting this segment. Only included when getting a single segment, using the <code>getSegment</code> endpoint.',
    }),
  ),
  unbounded: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Whether this is a standard segment (<code>false</code>) or a big segment (<code>true</code>). Standard segments include rule-based segments and smaller list-based segments. Big segments include larger list-based segments and synced segments. If omitted, the segment is a standard segment.',
    }),
  ),
  unboundedContextKind: t.Optional(
    t.String({ description: 'For big segments, the targeted context kind.' }),
  ),
  generation: t.Integer({
    maximum: 9007199254740991,
    description: 'For big segments, how many times this segment has been created.',
  }),
  _unboundedMetadata: t.Optional(SegmentMetadataSchema),
  _external: t.Optional(
    t.String({
      example: 'amplitude',
      description: 'The external data store backing this segment. Only applies to synced segments.',
    }),
  ),
  _externalLink: t.Optional(
    t.String({
      example: 'https://analytics.amplitude.com/org/1234/cohort/123abc',
      description:
        'The URL for the external data store backing this segment. Only applies to synced segments.',
    }),
  ),
  _importInProgress: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Whether an import is currently in progress for the specified segment. Only applies to big segments.',
    }),
  ),
})

export const ExpandedResourceRepSchema = t.Object({
  kind: t.String({ example: 'flag', description: 'The type of resource' }),
  aiConfig: t.Optional(AIConfigRepSchema),
  experiment: t.Optional(ExpandedExperimentRepSchema),
  flag: t.Optional(ExpandedFlagRepSchema),
  segment: t.Optional(UserSegmentSchema),
})

export const ExpandableApprovalRequestResponseSchema = t.Object({
  _id: t.String({
    example: '12ab3c45de678910abc12345',
    description: 'The ID of this approval request',
  }),
  _version: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Version of the approval request',
  }),
  creationDate: UnixMillisSchema,
  serviceKind: ApprovalRequestServiceKindSchema,
  requestorId: t.Optional(
    t.String({
      example: '12ab3c45de678910abc12345',
      description: 'The ID of the member who requested the approval',
    }),
  ),
  description: t.Optional(
    t.String({
      example: 'example: request approval from someone',
      description: 'A human-friendly name for the approval request',
    }),
  ),
  reviewStatus: t.UnionEnum(['approved', 'declined', 'pending'], {
    example: 'pending',
    description: 'Current status of the review of this approval request',
    default: undefined,
  }),
  allReviews: t.Array(ReviewResponseSchema, {
    description: 'An array of individual reviews of this approval request',
  }),
  notifyMemberIds: t.Array(t.String(), {
    example: ['1234a56b7c89d012345e678f'],
    description:
      'An array of member IDs. These members are notified to review the approval request.',
  }),
  notifyTeamKeys: t.Optional(
    t.Array(t.String(), {
      example: ['example-reviewer-team'],
      description:
        'An array of team keys, if teams were specified when the approval request was created. The members of these teams are listed in <code>notifyMemberIds</code>, resolved when the request was made. Team membership may have changed since then.',
    }),
  ),
  appliedDate: t.Optional(UnixMillisSchema),
  appliedByMemberId: t.Optional(
    t.String({
      example: '1234a56b7c89d012345e678f',
      description: 'The member ID of the member who applied the approval request',
    }),
  ),
  appliedByServiceTokenId: t.Optional(
    t.String({
      example: '1234a56b7c89d012345e678f',
      description: 'The service token ID of the service token which applied the approval request',
    }),
  ),
  status: t.UnionEnum(['pending', 'completed', 'failed', 'scheduled'], {
    example: 'pending',
    description: 'Current status of the approval request',
    default: undefined,
  }),
  instructions: InstructionsSchema,
  conflicts: t.Array(ConflictSchema, {
    description: 'Details on any conflicting approval requests',
  }),
  _links: t.Record(t.String(), t.Unknown(), {
    description: 'The location and content type of related resources',
  }),
  executionDate: t.Optional(UnixMillisSchema),
  operatingOnId: t.Optional(
    t.String({
      example: '12ab3c45de678910abc12345',
      description: 'ID of scheduled change to edit or delete',
    }),
  ),
  integrationMetadata: t.Optional(IntegrationMetadataSchema),
  source: t.Optional(CopiedFromEnvSchema),
  customWorkflowMetadata: t.Optional(CustomWorkflowMetaSchema),
  resourceId: t.Optional(t.String({ description: 'String representation of a resource' })),
  approvalSettings: t.Optional(ApprovalSettingsSchema),
  project: t.Optional(ProjectSchema),
  environments: t.Optional(
    t.Array(EnvironmentSchema, { description: 'List of environments the approval impacts' }),
  ),
  flag: t.Optional(ExpandedFlagRepSchema),
  resource: t.Optional(ExpandedResourceRepSchema),
})

export const ExpandableApprovalRequestsResponseSchema = t.Object({
  items: t.Array(ExpandableApprovalRequestResponseSchema, {
    description: 'An array of approval requests',
  }),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of approval requests',
  }),
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
})

export const FlagRepSchema = t.Object({
  targetingRule: t.Optional(
    t.String({ example: 'fallthrough', description: 'The targeting rule' }),
  ),
  targetingRuleDescription: t.Optional(
    t.String({ example: 'Customers who live in Canada', description: 'The rule description' }),
  ),
  targetingRuleClauses: t.Optional(
    t.Array(t.Unknown(), {
      description: 'An array of clauses used for individual targeting based on attributes',
    }),
  ),
  flagConfigVersion: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 12, description: 'The flag version' }),
  ),
  notInExperimentVariationId: t.Optional(
    t.String({
      example: 'e432f62b-55f6-49dd-a02f-eb24acf39d05',
      description:
        'The ID of the variation to route traffic not part of the experiment analysis to',
    }),
  ),
  _links: t.Record(t.String(), LinkSchema, {
    example: { self: { href: '/api/v2/flags/my-project/my-flag', type: 'application/json' } },
    description: 'The location and content type of related resources',
  }),
})

export const MetricV2RepSchema = t.Object({
  key: t.String({ example: 'metric-key-123abc', description: 'The metric key' }),
  _versionId: t.Optional(
    t.String({ example: 'version-id-123abc', description: 'The version ID of the metric' }),
  ),
  name: t.String({ example: 'Example metric', description: 'The metric name' }),
  kind: t.UnionEnum(['pageview', 'click', 'custom', 'trace'], {
    example: 'custom',
    description: 'The kind of event the metric tracks',
    default: undefined,
  }),
  isNumeric: t.Optional(
    t.Boolean({
      example: true,
      description:
        'For custom metrics, whether to track numeric changes in value against a baseline (<code>true</code>) or to track a conversion when an end user takes an action (<code>false</code>).',
    }),
  ),
  unitAggregationType: t.Optional(
    t.UnionEnum(['sum', 'average', 'count_distinct'], {
      example: 'sum',
      description: 'The type of unit aggregation to use for the metric',
      default: undefined,
    }),
  ),
  analysisType: t.Optional(
    t.UnionEnum(['mean', 'percentile'], {
      example: 'mean',
      description: 'The method for analyzing metric events',
      default: undefined,
    }),
  ),
  eventKey: t.Optional(
    t.String({
      example: 'event-key-123abc',
      description: 'The event key sent with the metric. Only relevant for custom metrics.',
    }),
  ),
  analysisUnit: t.Optional(
    t.String({
      description:
        'The context kind used as the analysis unit for this metric in the experiment iteration',
    }),
  ),
  _links: t.Record(t.String(), LinkSchema, {
    example: { self: { href: '/api/v2/metrics/my-project/my-metric', type: 'application/json' } },
    description: 'The location and content type of related resources',
  }),
})

export const ParameterRepSchema = t.Object({
  variationId: t.Optional(t.String()),
  flagKey: t.Optional(t.String()),
})

export const TreatmentRepSchema = t.Object({
  _id: t.Optional(
    t.String({
      example: '122c9f3e-da26-4321-ba68-e0fc02eced58',
      description: 'The treatment ID. This is the variation ID from the flag.',
    }),
  ),
  name: t.String({
    example: 'Treatment 1',
    description: 'The treatment name. This is the variation name from the flag.',
  }),
  allocationPercent: t.String({
    example: '10',
    description: 'The percentage of traffic allocated to this treatment during the iteration',
  }),
  baseline: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether this treatment is the baseline to compare other treatments against',
    }),
  ),
  parameters: t.Optional(
    t.Array(ParameterRepSchema, {
      description: 'Details on the flag and variation used for this treatment',
    }),
  ),
  assignmentVariantId: t.Optional(
    t.String({
      example: 'treatment_a',
      description:
        'The variant identifier in the warehouse-native assignment source that maps to this treatment',
    }),
  ),
})

export const LayerSnapshotRepSchema = t.Object({
  key: t.String({
    example: 'checkout-flow',
    description: 'Key of the layer the experiment was part of',
  }),
  name: t.String({
    example: 'Checkout Flow',
    description: 'Layer name at the time this experiment iteration was stopped',
  }),
  reservationPercent: t.Integer({
    maximum: 9007199254740991,
    example: 10,
    description:
      'Percent of layer traffic that was reserved in the layer for this experiment iteration',
  }),
  otherReservationPercent: t.Integer({
    maximum: 9007199254740991,
    example: 70,
    description:
      'Percent of layer traffic that was reserved for other experiments in the same environment, when this experiment iteration was stopped',
  }),
})

export const IterationAssignmentDataSourceRepSchema = t.Object({
  key: t.String({
    example: 'my-assignment-data-source',
    description: 'The key of the assignment data source used for this iteration',
  }),
  name: t.String({
    example: 'Snowflake production assignments',
    description: 'The display name of the assignment data source',
  }),
  experimentId: t.String({
    example: 'experiment-123',
    description: 'The experiment identifier in the assignment data source',
  }),
  startTime: t.Optional(UnixMillisSchema),
  endTime: t.Optional(UnixMillisSchema),
})

export const IterationRepSchema = t.Object({
  _id: t.Optional(
    t.String({ example: '12ab3c45de678910fgh12345', description: 'The iteration ID' }),
  ),
  hypothesis: t.String({
    example: 'The new button placement will increase conversion',
    description: 'The expected outcome of this experiment',
  }),
  status: t.UnionEnum(['not_started', 'running', 'stopped'], {
    example: 'running',
    description:
      'The status of the iteration: <code>not_started</code>, <code>running</code>, <code>stopped</code>',
    default: undefined,
  }),
  createdAt: UnixMillisSchema,
  startedAt: t.Optional(UnixMillisSchema),
  endedAt: t.Optional(UnixMillisSchema),
  winningTreatmentId: t.Optional(
    t.String({
      example: '122c9f3e-da26-4321-ba68-e0fc02eced58',
      description: 'The ID of the treatment chosen when the experiment stopped',
    }),
  ),
  winningReason: t.Optional(
    t.String({
      example: 'We ran this iteration for two weeks and the winning variation was clear',
      description: 'The reason you stopped the experiment',
    }),
  ),
  canReshuffleTraffic: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Whether the experiment may reassign traffic to different variations when the experiment audience changes (true) or must keep all traffic assigned to its initial variation (false).',
    }),
  ),
  flags: t.Optional(
    t.Record(t.String(), FlagRepSchema, {
      description: 'Details on the flag used in this experiment',
    }),
  ),
  reallocationFrequencyMillis: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 3600000,
      description:
        'The cadence (in milliseconds) to update the allocation. Only present for multi-armed bandits.',
    }),
  ),
  version: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The current version that the iteration is on',
    }),
  ),
  primaryMetric: t.Optional(DependentMetricOrMetricGroupRepSchema),
  primarySingleMetric: t.Optional(MetricV2RepSchema),
  primaryFunnel: t.Optional(DependentMetricGroupRepWithMetricsSchema),
  randomizationUnit: t.Optional(
    t.String({ example: 'user', description: 'The unit of randomization for this iteration' }),
  ),
  attributes: t.Optional(
    t.Array(t.String(), {
      description:
        'The attributes this iteration slices results by, whose values come from flag evaluation events.',
    }),
  ),
  treatments: t.Optional(
    t.Array(TreatmentRepSchema, {
      description: 'Details on the variations you are testing in the experiment',
    }),
  ),
  secondaryMetrics: t.Optional(
    t.Array(MetricV2RepSchema, {
      description:
        'Deprecated, use <code>metrics</code> instead. Details on the secondary metrics for this experiment.',
      deprecated: true,
    }),
  ),
  metrics: t.Optional(
    t.Array(DependentMetricOrMetricGroupRepSchema, {
      description: 'Details on the metrics for this experiment',
    }),
  ),
  layerSnapshot: t.Optional(LayerSnapshotRepSchema),
  covariateInfo: t.Optional(CovariateInfoRepSchema),
  assignmentDataSource: t.Optional(IterationAssignmentDataSourceRepSchema),
})

export const FieldActionSchema = t.String()

export const MutableFieldsByStatusRepSchema = t.Object({
  not_started: t.Optional(t.Record(t.String(), t.Array(FieldActionSchema))),
  running: t.Optional(t.Record(t.String(), t.Array(FieldActionSchema))),
  stopped: t.Optional(t.Record(t.String(), t.Array(FieldActionSchema))),
})

export const ExperimentSchema = t.Object({
  _id: t.Optional(
    t.String({ example: '12ab3c45de678910fgh12345', description: 'The experiment ID' }),
  ),
  key: t.String({ example: 'experiment-key-123abc', description: 'The experiment key' }),
  name: t.String({ example: 'Example experiment', description: 'The experiment name' }),
  description: t.Optional(
    t.String({
      example: 'An example experiment, used in testing',
      description: 'The experiment description',
    }),
  ),
  _maintainerId: t.String({
    example: '12ab3c45de678910fgh12345',
    description: 'The ID of the member who maintains this experiment.',
  }),
  _creationDate: UnixMillisSchema,
  environmentKey: t.String(),
  methodology: t.Optional(
    t.UnionEnum(['bayesian', 'frequentist', 'export_only'], {
      example: 'bayesian',
      description: 'The results analysis approach.',
      default: undefined,
    }),
  ),
  dataSource: t.Optional(
    t.UnionEnum(['launchdarkly', 'snowflake'], {
      example: 'snowflake',
      description:
        'The source of metric data in order to analyze results. Defaults to "launchdarkly" when not provided.',
      default: undefined,
    }),
  ),
  assignmentSourceType: t.Optional(
    t.UnionEnum(['launchdarkly', 'snowflake', 'databricks', 'redshift', 'bigquery', 'clickhouse'], {
      example: 'snowflake',
      description:
        'The source of assignment data for this experiment. Defaults to "launchdarkly" when not provided.',
      default: undefined,
    }),
  ),
  archivedDate: t.Optional(UnixMillisSchema),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['experiment', 'feature'],
      description: 'Tags for the experiment',
    }),
  ),
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      parent: {
        href: '/api/v2/projects/my-project/environments/my-environment',
        type: 'application/json',
      },
      self: {
        href: '/api/v2/projects/my-project/environments/my-environment/experiments/my-experiment',
        type: 'application/json',
      },
    },
    description: 'The location and content type of related resources',
  }),
  holdoutId: t.Optional(
    t.String({ example: 'f3b74309-d581-44e1-8a2b-bb2933b4fe40', description: 'The holdout ID' }),
  ),
  currentIteration: t.Optional(IterationRepSchema),
  type: t.Optional(t.String({ example: 'experiment', description: 'The experiment type' })),
  _access: t.Optional(AccessSchema),
  draftIteration: t.Optional(IterationRepSchema),
  previousIterations: t.Optional(
    t.Array(IterationRepSchema, {
      description: 'Details on the previous iterations for this experiment.',
    }),
  ),
  analysisConfig: t.Optional(AnalysisConfigRepSchema),
  mutableFieldsByStatus: t.Optional(MutableFieldsByStatusRepSchema),
})

export const ExperimentAllocationRepSchema = t.Object({
  defaultVariation: t.Integer({ maximum: 9007199254740991 }),
  canReshuffle: t.Boolean(),
})

export const ExperimentCollectionRepSchema = t.Object({
  items: t.Array(ExperimentSchema, { description: 'An array of experiments' }),
  total_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The total number of experiments in this project and environment. Does not include legacy experiments.',
    }),
  ),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
})

export const ExperimentEnabledPeriodRepSchema = t.Object({
  startDate: t.Optional(UnixMillisSchema),
  stopDate: t.Optional(UnixMillisSchema),
})

export const ExperimentEnvironmentSettingRepSchema = t.Object({
  startDate: t.Optional(UnixMillisSchema),
  stopDate: t.Optional(UnixMillisSchema),
  enabledPeriods: t.Optional(t.Array(ExperimentEnabledPeriodRepSchema)),
})

export const ModificationSchema = t.Object({
  date: t.Optional(t.Date({ example: '2021-08-05T19:46:31.148082Z' })),
})

export const FilterSchema = t.Object({
  type: t.UnionEnum(['group', 'contextAttribute', 'eventProperty'], {
    example: 'contextAttribute',
    description: 'Filter type. One of [contextAttribute, eventProperty, group]',
    default: undefined,
  }),
  attribute: t.Optional(
    t.String({
      example: 'country',
      description:
        'If not a group node, the context attribute name or event property name to filter on',
    }),
  ),
  op: OperatorSchema,
  values: t.Array(t.Unknown(), {
    example: ['JP'],
    description: 'The context attribute / event property values or group member nodes',
  }),
  contextKind: t.Optional(
    t.String({ example: 'user', description: 'For context attribute filters, the context kind.' }),
  ),
  negate: t.Boolean({
    example: false,
    description: "If set, then take the inverse of the operator. 'in' becomes 'not in'.",
  }),
})

export const MetricEventDefaultRepSchema = t.Object({
  disabled: t.Optional(
    t.Boolean({
      description:
        'Whether to disable defaulting missing unit events when calculating results. Defaults to false',
    }),
  ),
  value: t.Optional(
    t.Number({
      format: 'double',
      example: 0,
      description:
        'The default value applied to missing unit events. Set to 0 when <code>disabled</code> is false. No other values are currently supported.',
    }),
  ),
})

export const UrlMatcherSchema = t.Record(t.String(), t.Unknown())

export const UrlMatchersSchema = t.Array(UrlMatcherSchema)

export const MetricDenominatorRepSchema = t.Object({
  eventName: t.Optional(
    t.String({ description: 'The warehouse event column for the denominator' }),
  ),
  isNumeric: t.Optional(
    t.Boolean({ description: 'Whether the denominator aggregates a numeric value' }),
  ),
  unitAggregationType: t.Optional(
    t.String({ description: 'How individual unit values are aggregated for the denominator' }),
  ),
  unitAggregationField: t.Optional(
    t.String({
      description:
        'The column to count distinct values of; required when unitAggregationType is count_distinct',
    }),
  ),
  valueColumn: t.Optional(
    t.String({ description: 'For a numeric denominator, the column holding the numeric value' }),
  ),
  dataSource: t.Optional(MetricDataSourceRefRepSchema),
  filters: t.Optional(FilterSchema),
  windowStartOffset: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Start of the measurement window in milliseconds',
    }),
  ),
  windowEndOffset: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'End of the measurement window in milliseconds',
    }),
  ),
  winsorLowerPercentile: t.Optional(
    t.Number({ description: 'Lower winsorization percentile in the open interval (0, 100)' }),
  ),
  winsorUpperPercentile: t.Optional(
    t.Number({ description: 'Upper winsorization percentile in the open interval (0, 100)' }),
  ),
  winsorIncludeImputed: t.Optional(
    t.Boolean({
      description: 'When true, the percentile bound calculation includes imputed zeros',
    }),
  ),
})

export const MetricListingRepSchema = t.Object({
  experimentCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The number of experiments using this metric',
    }),
  ),
  metricGroupCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The number of metric groups using this metric',
    }),
  ),
  activeExperimentCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'The number of active experiments using this metric',
    }),
  ),
  activeGuardedRolloutCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The number of active guarded rollouts using this metric',
    }),
  ),
  _id: t.String({ example: '5902deadbeef667524a01290', description: 'The ID of this metric' }),
  _versionId: t.String({
    example: 'version-id-123abc',
    description: 'The version ID of the metric',
  }),
  _version: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'Version of the metric' }),
  ),
  key: t.String({
    example: 'metric-key-123abc',
    description: 'A unique key to reference the metric',
  }),
  name: t.String({ example: 'My metric', description: 'A human-friendly name for the metric' }),
  kind: t.UnionEnum(['pageview', 'click', 'custom', 'trace'], {
    example: 'custom',
    description: 'The kind of event the metric tracks',
    default: undefined,
  }),
  _attachedFlagCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The number of feature flags currently attached to this metric',
    }),
  ),
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      parent: { href: '/api/v2/metrics/my-project', type: 'application/json' },
      self: { href: '/api/v2/metrics/my-project/my-metric', type: 'application/json' },
    },
    description: 'The location and content type of related resources',
  }),
  _site: t.Optional(LinkSchema),
  _access: t.Optional(AccessSchema),
  tags: t.Array(t.String(), { example: [], description: 'Tags for the metric' }),
  _creationDate: UnixMillisSchema,
  lastModified: t.Optional(ModificationSchema),
  maintainerId: t.Optional(
    t.String({
      example: '569fdeadbeef1644facecafe',
      description: 'The ID of the member who maintains this metric',
    }),
  ),
  _maintainer: t.Optional(MemberSummarySchema),
  description: t.Optional(t.String({ description: 'Description of the metric' })),
  category: t.Optional(
    t.String({ example: 'Error monitoring', description: 'The category of the metric' }),
  ),
  isNumeric: t.Optional(
    t.Boolean({
      example: true,
      description:
        'For custom and trace metrics, whether to track numeric changes in value against a baseline (<code>true</code>) or to track a conversion when an end user takes an action (<code>false</code>).',
    }),
  ),
  successCriteria: t.Optional(
    t.UnionEnum(['HigherThanBaseline', 'LowerThanBaseline'], {
      description: 'For custom and trace metrics, the success criteria',
      default: undefined,
    }),
  ),
  unit: t.Optional(
    t.String({ description: 'For numeric custom and trace metrics, the unit of measure' }),
  ),
  eventKey: t.Optional(
    t.String({
      example: 'Order placed',
      description: 'For custom metrics, the event key to use in your code',
    }),
  ),
  randomizationUnits: t.Optional(
    t.Array(t.String(), {
      example: ['user'],
      description: 'Deprecated, use <code>analysisUnits</code> instead.',
      deprecated: true,
    }),
  ),
  analysisUnits: t.Optional(
    t.Array(t.String(), {
      example: ['user'],
      description: 'An array of analysis units allowed for this metric.',
    }),
  ),
  filters: t.Optional(FilterSchema),
  unitAggregationType: t.Optional(
    t.UnionEnum(['average', 'sum', 'count_distinct'], {
      example: 'average',
      description: 'The method by which multiple unit event values are aggregated',
      default: undefined,
    }),
  ),
  analysisType: t.Optional(
    t.UnionEnum(['mean', 'percentile'], {
      example: 'mean',
      description: 'The method for analyzing metric events',
      default: undefined,
    }),
  ),
  percentileValue: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 95,
      description:
        'The percentile for the analysis method. An integer denoting the target percentile between 0 and 100. Required when <code>analysisType</code> is <code>percentile</code>.',
    }),
  ),
  eventDefault: t.Optional(MetricEventDefaultRepSchema),
  dataSource: MetricDataSourceRefRepSchema,
  lastSeen: t.Optional(UnixMillisSchema),
  archived: t.Optional(t.Boolean({ description: 'Whether the metric version is archived' })),
  archivedAt: t.Optional(UnixMillisSchema),
  selector: t.Optional(t.String({ description: 'For click metrics, the CSS selectors' })),
  urls: t.Optional(UrlMatchersSchema),
  windowStartOffset: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        "Not yet implemented - The start of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
    }),
  ),
  windowEndOffset: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        "Not yet implemented - The end of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
    }),
  ),
  winsorLowerPercentile: t.Optional(
    t.Number({
      example: 1,
      description:
        'Lower winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, defines a two-sided clamp range. Otherwise lower-only winsorization.',
    }),
  ),
  winsorUpperPercentile: t.Optional(
    t.Number({
      example: 99.5,
      description:
        'Upper winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, must be greater than winsorLowerPercentile.',
    }),
  ),
  winsorIncludeImputed: t.Optional(
    t.Boolean({
      example: false,
      description:
        "When true, the percentile bound calculation includes imputed zeros. Only meaningful when at least one bound is set and the metric includes units that didn't send events.",
    }),
  ),
  traceQuery: t.Optional(
    t.String({
      example: 'service.name = "checkout"',
      description: 'For trace metrics, the trace query to use for the metric.',
    }),
  ),
  traceValueLocation: t.Optional(
    t.String({
      example: 'duration',
      description: 'For trace metrics, the location in the trace to use for numeric values.',
    }),
  ),
  unitAggregationField: t.Optional(
    t.String({ description: 'For count_distinct metrics, the column to count distinct values of' }),
  ),
  denominator: t.Optional(MetricDenominatorRepSchema),
})

export const LegacyExperimentRepSchema = t.Object({
  metricKey: t.Optional(t.String({ example: 'my-metric' })),
  _metric: t.Optional(MetricListingRepSchema),
  environments: t.Optional(
    t.Array(t.String(), { example: ['production', 'test', 'my-environment'] }),
  ),
  _environmentSettings: t.Optional(t.Record(t.String(), ExperimentEnvironmentSettingRepSchema)),
})

export const ExperimentInfoRepSchema = t.Object({
  baselineIdx: t.Integer({ maximum: 9007199254740991 }),
  items: t.Array(LegacyExperimentRepSchema),
})

export const ExperimentPatchInputSchema = t.Object({
  comment: t.Optional(
    t.String({
      example: 'Optional comment',
      description: 'Optional comment describing the update',
    }),
  ),
  instructions: InstructionsSchema,
})

export const MetricInputSchema = t.Object({
  key: t.String({ example: 'metric-key-123abc', description: 'The metric key' }),
  isGroup: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether this is a metric group (true) or a metric (false). Defaults to false',
    }),
  ),
  primary: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Deprecated, use <code>primarySingleMetricKey</code> and <code>primaryFunnelKey</code>. Whether this is a primary metric (true) or a secondary metric (false)',
      deprecated: true,
    }),
  ),
  analysisUnit: t.Optional(
    t.String({
      example: 'user',
      description:
        "The analysis unit to use for this metric. If omitted, analysis uses the iteration's randomization unit.",
    }),
  ),
})

export const MetricsInputSchema = t.Array(MetricInputSchema)

export const TreatmentParameterInputSchema = t.Object({
  flagKey: t.String({ example: 'example-flag-for-experiment', description: 'The flag key' }),
  variationId: t.String({
    example: 'e432f62b-55f6-49dd-a02f-eb24acf39d05',
    description: 'The ID of the flag variation',
  }),
})

export const TreatmentInputSchema = t.Object({
  name: t.String({ example: 'Treatment 1', description: 'The treatment name' }),
  baseline: t.Boolean({
    example: true,
    description: 'Whether this treatment is the baseline to compare other treatments against',
  }),
  allocationPercent: t.String({
    example: '10',
    description: 'The percentage of traffic allocated to this treatment during the iteration',
  }),
  parameters: t.Array(TreatmentParameterInputSchema, {
    description: 'Details on the flag and variation to use for this treatment',
  }),
  assignmentVariantId: t.Optional(
    t.String({
      example: 'treatment-1',
      description:
        'The variant identifier in the warehouse-native assignment source that maps to this treatment',
    }),
  ),
})

export const TreatmentsInputSchema = t.Array(TreatmentInputSchema)

export const FlagInputSchema = t.Object({
  ruleId: t.String({
    example: 'e432f62b-55f6-49dd-a02f-eb24acf39d05',
    description:
      'The ID of the variation or rollout of the flag to use. Use "fallthrough" for the default targeting behavior when the flag is on.',
  }),
  flagConfigVersion: t.Integer({
    maximum: 9007199254740991,
    example: 12,
    description: 'The flag version',
  }),
  notInExperimentVariationId: t.Optional(
    t.String({
      example: 'e432f62b-55f6-49dd-a02f-eb24acf39d05',
      description:
        'The ID of the variation to route traffic not part of the experiment analysis to. Defaults to variation ID of baseline treatment, if set.',
    }),
  ),
})

export const FlagsInputSchema = t.Record(t.String(), FlagInputSchema)

export const IterationInputSchema = t.Object({
  hypothesis: t.String({
    example: 'Example hypothesis, the new button placement will increase conversion',
    description: 'The expected outcome of this experiment',
  }),
  canReshuffleTraffic: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Whether to allow the experiment to reassign traffic to different variations when you increase or decrease the traffic in your experiment audience (true) or keep all traffic assigned to its initial variation (false). Defaults to true.',
    }),
  ),
  metrics: MetricsInputSchema,
  primarySingleMetricKey: t.Optional(
    t.String({
      example: 'metric-key-123abc',
      description:
        'The key of the primary metric for this experiment. Either <code>primarySingleMetricKey</code> or <code>primaryFunnelKey</code> must be present.',
    }),
  ),
  primaryFunnelKey: t.Optional(
    t.String({
      example: 'metric-group-key-123abc',
      description:
        'The key of the primary funnel group for this experiment. Either <code>primarySingleMetricKey</code> or <code>primaryFunnelKey</code> must be present.',
    }),
  ),
  treatments: TreatmentsInputSchema,
  flags: FlagsInputSchema,
  assignmentDataSource: t.Optional(AssignmentDataSourceInputSchema),
  randomizationUnit: t.Optional(
    t.String({
      example: 'user',
      description: 'The unit of randomization for this iteration. Defaults to user.',
    }),
  ),
  reallocationFrequencyMillis: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 3600000,
      description: 'The cadence (in milliseconds) to update the allocation.',
    }),
  ),
  covariateId: t.Optional(t.String({ description: 'The ID of the covariate CSV' })),
  attributes: t.Optional(
    t.Array(t.String(), {
      example: ['country', 'device', 'os'],
      description:
        "The attributes that this iteration's results can be sliced by, whose values come from flag evaluation events",
    }),
  ),
})

export const ExperimentPostSchema = t.Object({
  name: t.String({ example: 'Example experiment', description: 'The experiment name' }),
  description: t.Optional(
    t.String({
      example: 'An example experiment, used in testing',
      description: 'The experiment description',
    }),
  ),
  maintainerId: t.Optional(
    t.String({
      example: '12ab3c45de678910fgh12345',
      description: 'The ID of the member who maintains this experiment',
    }),
  ),
  key: t.String({ example: 'experiment-key-123abc', description: 'The experiment key' }),
  iteration: IterationInputSchema,
  holdoutId: t.Optional(
    t.String({
      example: 'f3b74309-d581-44e1-8a2b-bb2933b4fe40',
      description: 'The ID of the holdout',
    }),
  ),
  tags: t.Optional(t.Array(t.String(), { description: 'Tags for the experiment' })),
  methodology: t.Optional(
    t.UnionEnum(['bayesian', 'frequentist', 'export_only'], {
      example: 'frequentist',
      description:
        'The results analysis approach. Defaults to "frequentist" when not provided, or "bayesian" for multi-armed bandit experiments.',
      default: undefined,
    }),
  ),
  analysisConfig: t.Optional(AnalysisConfigInputSchema),
  dataSource: t.Optional(
    t.UnionEnum(['launchdarkly', 'snowflake'], {
      example: 'snowflake',
      description:
        'The source of metric data in order to analyze results. Defaults to "launchdarkly" when not provided.',
      default: undefined,
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['experiment', 'mab', 'holdout'], {
      example: 'experiment',
      description: 'The type of experiment.',
      default: undefined,
    }),
  ),
})

export const ResourceIdSchema = t.Object({
  environmentKey: t.Optional(
    t.String({ example: 'environment-key-123abc', description: 'The environment key' }),
  ),
  flagKey: t.Optional(
    t.String({ description: 'Deprecated, use <code>key</code> instead', deprecated: true }),
  ),
  key: t.Optional(
    t.String({ example: 'segment-key-123abc', description: 'The key of the flag or segment' }),
  ),
  kind: t.Optional(ResourceKindSchema),
  projectKey: t.Optional(
    t.String({ example: 'project-key-123abc', description: 'The project key' }),
  ),
})

export const ExpiringTargetSchema = t.Object({
  _id: t.String({
    example: '12ab3c45de678910abc12345',
    description: 'The ID of this expiring target',
  }),
  _version: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'The version of this expiring target',
  }),
  expirationDate: UnixMillisSchema,
  contextKind: t.String({
    example: 'user',
    description: 'The context kind of the context to be removed',
  }),
  contextKey: t.String({
    example: 'context-key-123abc',
    description: 'A unique key used to represent the context to be removed',
  }),
  targetType: t.Optional(
    t.String({
      example: 'included',
      description:
        "A segment's target type, <code>included</code> or <code>excluded</code>. Included when expiring targets are updated on a segment.",
    }),
  ),
  variationId: t.Optional(
    t.String({
      example: 'cc4332e2-bd4d-4fe0-b509-dfd2caf8dd73',
      description:
        'A unique ID used to represent the flag variation. Included when expiring targets are updated on a feature flag.',
    }),
  ),
  _resourceId: ResourceIdSchema,
})

export const ExpiringTargetErrorSchema = t.Object({
  instructionIndex: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'The index of the PATCH instruction where the error occurred',
  }),
  message: t.String({
    example: 'example error message',
    description: 'The error message related to a failed PATCH instruction',
  }),
})

export const ExpiringTargetGetResponseSchema = t.Object({
  items: t.Array(ExpiringTargetSchema, { description: 'A list of expiring targets' }),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
})

export const ExpiringTargetPatchResponseSchema = t.Object({
  items: t.Array(ExpiringTargetSchema, {
    description: 'A list of the results from each instruction',
  }),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
  totalInstructions: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  successfulInstructions: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  failedInstructions: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  errors: t.Optional(t.Array(ExpiringTargetErrorSchema)),
})

export const ResourceIDResponseSchema = t.Object({
  kind: t.Optional(t.String()),
  projectKey: t.Optional(t.String()),
  environmentKey: t.Optional(t.String()),
  flagKey: t.Optional(t.String()),
  key: t.Optional(t.String()),
})

export const ExpiringUserTargetItemSchema = t.Object({
  _id: t.String({
    example: '12ab3c45de678910fgh12345',
    description: 'The ID of this expiring user target',
  }),
  _version: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'The version of this expiring user target',
  }),
  expirationDate: UnixMillisSchema,
  userKey: t.String({
    example: 'example-user-key',
    description: 'A unique key used to represent the user',
  }),
  targetType: t.Optional(
    t.String({
      example: 'included',
      description:
        "A segment's target type. Included when expiring user targets are updated on a segment.",
    }),
  ),
  variationId: t.Optional(
    t.String({
      example: 'ce67d625-a8b9-4fb5-a344-ab909d9d4f4d',
      description:
        'A unique key used to represent the flag variation. Included when expiring user targets are updated on a feature flag.',
    }),
  ),
  _resourceId: ResourceIDResponseSchema,
})

export const ExpiringUserTargetGetResponseSchema = t.Object({
  items: t.Array(ExpiringUserTargetItemSchema, {
    description: 'An array of expiring user targets',
  }),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
})

export const ExpiringUserTargetPatchResponseSchema = t.Object({
  items: t.Array(ExpiringUserTargetItemSchema, {
    description: 'An array of expiring user targets',
  }),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
  totalInstructions: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The total count of instructions sent in the PATCH request',
    }),
  ),
  successfulInstructions: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The total count of successful instructions sent in the PATCH request',
    }),
  ),
  failedInstructions: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The total count of the failed instructions sent in the PATCH request',
    }),
  ),
  errors: t.Optional(
    t.Array(ExpiringTargetErrorSchema, {
      description: 'An array of error messages for the failed instructions',
    }),
  ),
})

export const InitiatorRepSchema = t.Object({
  name: t.Optional(
    t.String({
      example: 'Bob Loblaw',
      description: 'The name of the member who initiated the export',
    }),
  ),
  email: t.Optional(
    t.String({
      example: 'ariel@acme.com',
      description: 'The email address of the member who initiated the export',
    }),
  ),
})

export const ExportSchema = t.Object({
  id: t.String({ example: '1234a567-bcd8-9123-4567-abcd1234567f', description: 'The export ID' }),
  segmentKey: t.String({ example: 'example-big-segment', description: 'The segment key' }),
  creationTime: UnixMillisSchema,
  status: t.String({ example: 'complete', description: 'The export status' }),
  sizeBytes: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 18,
    description: 'The export size, in bytes',
  }),
  size: t.String({ example: '18 B', description: 'The export size, with units' }),
  initiator: InitiatorRepSchema,
  _links: t.Record(t.String(), LinkSchema, {
    description:
      'The location and content type of related resources, including the location of the exported file',
  }),
})

export const ExtinctionSchema = t.Object({
  revision: t.String({
    example: 'a94a8fe5ccb19ba61c4c0873d391e987982fbbd3',
    description:
      'The identifier for the revision where flag became extinct. For example, a commit SHA.',
  }),
  message: t.String({
    example: 'Remove flag for launched feature',
    description: 'Description of the extinction. For example, the commit message for the revision.',
  }),
  time: UnixMillisSchema,
  flagKey: t.String({ example: 'enable-feature', description: 'The feature flag key' }),
  projKey: t.String({ example: 'default', description: 'The project key' }),
})

export const ExtinctionCollectionRepSchema = t.Object({
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
  items: t.Record(t.String(), t.Array(ExtinctionSchema), {
    description: 'An array of extinction events',
  }),
})

export const ExtinctionListPostSchema = t.Array(ExtinctionSchema)

export const MaintainerTeamSchema = t.Object({
  key: t.String({ example: 'team-key-123abc', description: 'The key of the maintainer team' }),
  name: t.String({
    example: 'Example team',
    description: 'A human-friendly name for the maintainer team',
  }),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      example: {
        parent: { href: '/api/v2/teams', type: 'application/json' },
        roles: { href: '/api/v2/teams/example-team/roles', type: 'application/json' },
        self: { href: '/api/v2/teams/example-team', type: 'application/json' },
      },
      description: 'The location and content type of related resources',
    }),
  ),
})

export const FlagMigrationSettingsRepSchema = t.Object({
  contextKind: t.Optional(
    t.String({
      example: 'device',
      description:
        'The context kind targeted by this migration flag. Only applicable for six-stage migrations.',
    }),
  ),
  stageCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 6,
      description: 'The number of stages for this migration flag',
    }),
  ),
})

export const StaleFlagDataSchema = t.Object({
  readyForCodeRemoval: t.Optional(
    t.Boolean({ description: 'Whether the flag is ready for code removal' }),
  ),
  readyToArchive: t.Optional(
    t.Boolean({ description: 'Whether the flag is ready to be archived' }),
  ),
  cleanupId: t.Optional(
    t.String({
      description: 'If a third-party system helps clean up the flag, the ID from that system',
    }),
  ),
})

export const TargetSchema = t.Object({
  values: t.Array(t.String(), {
    description:
      'A list of the keys for targets that will receive this variation because of individual targeting',
  }),
  variation: t.Integer({
    maximum: 9007199254740991,
    description:
      'The index, from the array of variations for this flag, of the variation to serve this list of targets',
  }),
  contextKind: t.Optional(t.String({ description: 'The context kind of the individual target' })),
})

export const WeightedVariationSchema = t.Object({
  variation: t.Integer({ maximum: 9007199254740991 }),
  weight: t.Integer({ maximum: 9007199254740991 }),
  _untracked: t.Optional(t.Boolean()),
})

export const RolloutSchema = t.Object({
  variations: t.Array(WeightedVariationSchema),
  experimentAllocation: t.Optional(ExperimentAllocationRepSchema),
  seed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  bucketBy: t.Optional(t.String()),
  contextKind: t.Optional(t.String()),
})

export const RuleSchema = t.Object({
  _id: t.Optional(t.String({ description: 'The flag rule ID' })),
  disabled: t.Optional(t.Boolean({ description: 'Whether the rule is disabled' })),
  variation: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The index of the variation, from the array of variations for this flag',
    }),
  ),
  rollout: t.Optional(RolloutSchema),
  clauses: t.Array(ClauseSchema, {
    description: 'An array of clauses used for individual targeting based on attributes',
  }),
  trackEvents: t.Boolean({
    description:
      "Whether the SDK sends a detailed event for every evaluation of this rule, instead of only summary counts. Required for Data Export, but doesn't enable Data Export on its own.",
  }),
  description: t.Optional(t.String({ description: 'The rule description' })),
  ref: t.Optional(t.String()),
})

export const VariationOrRolloutRepSchema = t.Object({
  variation: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The index of the variation, from the array of variations for this flag',
    }),
  ),
  rollout: t.Optional(RolloutSchema),
})

export const PrerequisiteSchema = t.Object({
  key: t.String(),
  variation: t.Integer({ maximum: 9007199254740991 }),
})

export const FlagSummarySchema = t.Object({
  variations: AllVariationsSummarySchema,
  prerequisites: t.Integer({
    maximum: 9007199254740991,
    description: 'The number of prerequisites for this flag',
  }),
})

export const FlagConfigEvaluationSchema = t.Object({
  contextKinds: t.Optional(t.Array(t.String())),
})

export const FlagConfigMigrationSettingsRepSchema = t.Object({
  checkRatio: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const FeatureFlagConfigSchema = t.Object({
  on: t.Boolean({ description: 'Whether the flag is on' }),
  archived: t.Boolean({ description: 'Boolean indicating if the feature flag is archived' }),
  salt: t.String(),
  sel: t.String(),
  lastModified: UnixMillisSchema,
  version: t.Integer({ maximum: 9007199254740991, description: 'Version of the feature flag' }),
  targets: t.Optional(
    t.Array(TargetSchema, {
      description:
        "An array of the individual targets that will receive a specific variation based on their key. Individual targets with a context kind of 'user' are included here.",
    }),
  ),
  contextTargets: t.Optional(
    t.Array(TargetSchema, {
      description:
        "An array of the individual targets that will receive a specific variation based on their key. Individual targets with context kinds other than 'user' are included here.",
    }),
  ),
  rules: t.Optional(
    t.Array(RuleSchema, {
      description:
        'An array of the rules for how to serve a variation to specific targets based on their attributes',
    }),
  ),
  fallthrough: t.Optional(VariationOrRolloutRepSchema),
  offVariation: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the variation to serve when the flag is off',
    }),
  ),
  prerequisites: t.Optional(
    t.Array(PrerequisiteSchema, {
      description:
        'An array of the prerequisite flags and their variations that are required before this flag takes effect',
    }),
  ),
  _site: LinkSchema,
  _access: t.Optional(AccessSchema),
  _environmentName: t.String({ description: 'The environment name' }),
  trackEvents: t.Boolean({
    description:
      "Whether the SDK sends a detailed event for every evaluation of this flag, across all rules, instead of only summary counts. Required for Data Export, but doesn't enable Data Export on its own.",
  }),
  trackEventsFallthrough: t.Boolean({
    description:
      "Whether the SDK sends a detailed event for every evaluation of this flag's default rule, instead of only summary counts. Required for Data Export, but doesn't enable Data Export on its own.",
  }),
  _debugEventsUntilDate: t.Optional(UnixMillisSchema),
  _summary: t.Optional(FlagSummarySchema),
  evaluation: t.Optional(FlagConfigEvaluationSchema),
  migrationSettings: t.Optional(FlagConfigMigrationSettingsRepSchema),
})

export const FeatureFlagSchema = t.Object({
  name: t.String({ example: 'My Flag', description: 'A human-friendly name for the feature flag' }),
  kind: t.UnionEnum(['boolean', 'multivariate'], {
    example: 'boolean',
    description: 'Kind of feature flag',
    default: undefined,
  }),
  description: t.Optional(
    t.String({
      example: 'This flag controls the example widgets',
      description: 'Description of the feature flag',
    }),
  ),
  key: t.String({
    example: 'flag-key-123abc',
    description: 'A unique key used to reference the flag in your code',
  }),
  _version: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Version of the feature flag',
  }),
  creationDate: UnixMillisSchema,
  includeInSnippet: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Deprecated, use <code>clientSideAvailability</code>. Whether this flag should be made available to the client-side JavaScript SDK',
      deprecated: true,
    }),
  ),
  clientSideAvailability: t.Optional(ClientSideAvailabilitySchema),
  variations: t.Array(VariationSchema, {
    example: [
      { _id: 'e432f62b-55f6-49dd-a02f-eb24acf39d05', value: true },
      { _id: 'a00bf58d-d252-476c-b915-15a74becacb4', value: false },
    ],
    description: 'An array of possible variations for the flag',
  }),
  temporary: t.Boolean({ example: true, description: 'Whether the flag is a temporary flag' }),
  tags: t.Array(t.String(), { example: ['example-tag'], description: 'Tags for the feature flag' }),
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      parent: { href: '/api/v2/flags/my-project', type: 'application/json' },
      self: { href: '/api/v2/flags/my-project/my-flag', type: 'application/json' },
    },
    description: 'The location and content type of related resources',
  }),
  maintainerId: t.Optional(
    t.String({
      example: '569f183514f4432160000007',
      description: 'Associated maintainerId for the feature flag',
    }),
  ),
  _maintainer: t.Optional(MemberSummarySchema),
  maintainerTeamKey: t.Optional(
    t.String({
      example: 'team-1',
      description: 'The key of the associated team that maintains this feature flag',
    }),
  ),
  _maintainerTeam: t.Optional(MaintainerTeamSchema),
  goalIds: t.Optional(
    t.Array(t.String(), {
      example: [],
      description: 'Deprecated, use <code>experiments</code> instead',
      deprecated: true,
    }),
  ),
  experiments: ExperimentInfoRepSchema,
  customProperties: CustomPropertiesSchema,
  archived: t.Boolean({
    example: false,
    description: 'Boolean indicating if the feature flag is archived',
  }),
  archivedDate: t.Optional(UnixMillisSchema),
  deprecated: t.Optional(
    t.Boolean({
      example: false,
      description: 'Boolean indicating if the feature flag is deprecated',
    }),
  ),
  deprecatedDate: t.Optional(UnixMillisSchema),
  defaults: t.Optional(DefaultsSchema),
  _purpose: t.Optional(t.String()),
  migrationSettings: t.Optional(FlagMigrationSettingsRepSchema),
  stale: t.Optional(StaleFlagDataSchema),
  environments: t.Optional(
    t.Record(t.String(), FeatureFlagConfigSchema, {
      example: {
        'my-environment': {
          _environmentName: 'My Environment',
          _site: { href: '/default/my-environment/features/client-side-flag', type: 'text/html' },
          _summary: {
            prerequisites: 0,
            variations: {
              '0': { contextTargets: 1, isFallthrough: true, nullRules: 0, rules: 0, targets: 1 },
              '1': { isOff: true, nullRules: 0, rules: 0, targets: 0 },
            },
          },
          archived: false,
          contextTargets: [{ contextKind: 'device', values: ['device-key-123abc'], variation: 0 }],
          fallthrough: { variation: 0 },
          lastModified: 1627071171347,
          offVariation: 1,
          on: false,
          prerequisites: [],
          rules: [],
          salt: '61eddeadbeef4da1facecafe3a60a397',
          sel: '810edeadbeef4844facecafe438f2999492',
          targets: [{ contextKind: 'user', values: ['user-key-123abc'], variation: 0 }],
          trackEvents: false,
          trackEventsFallthrough: false,
          version: 1,
        },
      },
      description:
        'Details on the environments for this flag. Only returned if the request is filtered by environment, using the <code>filterEnv</code> query parameter.',
    }),
  ),
})

export const MigrationFlagStageCountSchema = t.Integer({ maximum: 9007199254740991 })

export const MigrationSettingsPostSchema = t.Object({
  contextKind: t.Optional(
    t.String({
      description: 'Context kind for a migration with 6 stages, where data is being moved',
    }),
  ),
  stageCount: MigrationFlagStageCountSchema,
})

export const FlagPrerequisitePostSchema = t.Object({
  key: t.String({ description: 'Flag key of the prerequisite flag' }),
  variationId: t.String({ description: 'ID of a variation of the prerequisite flag' }),
})

export const FeatureFlagBodySchema = t.Object({
  name: t.String({ example: 'My flag', description: 'A human-friendly name for the feature flag' }),
  key: t.String({
    example: 'flag-key-123abc',
    description: 'A unique key used to reference the flag in your code',
  }),
  description: t.Optional(
    t.String({
      example: 'This flag controls the example widgets',
      description: 'Description of the feature flag. Defaults to an empty string.',
    }),
  ),
  includeInSnippet: t.Optional(
    t.Boolean({
      description:
        'Deprecated, use <code>clientSideAvailability</code>. Whether this flag should be made available to the client-side JavaScript SDK. Defaults to <code>false</code>.',
      deprecated: true,
    }),
  ),
  clientSideAvailability: t.Optional(ClientSideAvailabilityPostSchema),
  variations: t.Optional(
    t.Array(VariationSchema, {
      example: [{ value: true }, { value: false }],
      description:
        'An array of possible variations for the flag. The variation values must be unique. If omitted, two boolean variations of <code>true</code> and <code>false</code> will be used.',
    }),
  ),
  temporary: t.Optional(
    t.Boolean({
      example: false,
      description: 'Whether the flag is a temporary flag. Defaults to <code>true</code>.',
    }),
  ),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['example-tag'],
      description: 'Tags for the feature flag. Defaults to an empty array.',
    }),
  ),
  customProperties: t.Optional(CustomPropertiesSchema),
  defaults: t.Optional(DefaultsSchema),
  purpose: t.Optional(
    t.UnionEnum(['migration', 'holdout'], {
      example: 'migration',
      description: 'Purpose of the flag',
      default: undefined,
    }),
  ),
  migrationSettings: t.Optional(MigrationSettingsPostSchema),
  maintainerId: t.Optional(
    t.String({
      example: '12ab3c45de678910fgh12345',
      description: 'The ID of the member who maintains this feature flag',
    }),
  ),
  maintainerTeamKey: t.Optional(
    t.String({
      example: 'team-1',
      description: 'The key of the team that maintains this feature flag',
    }),
  ),
  initialPrerequisites: t.Optional(
    t.Array(FlagPrerequisitePostSchema, {
      description: 'Initial set of prerequisite flags for all environments',
    }),
  ),
  isFlagOn: t.Optional(
    t.Boolean({
      description:
        'Whether to automatically turn the flag on across all environments at creation. Defaults to <code>false</code>.',
    }),
  ),
})

export const FeatureFlagScheduledChangeSchema = t.Object({
  _id: FeatureWorkflowIdSchema,
  _creationDate: UnixMillisSchema,
  _maintainerId: t.String({
    example: '12ab3c45de678910abc12345',
    description: 'The ID of the scheduled change maintainer',
  }),
  _maintainerServiceTokenId: t.Optional(
    t.String({
      description: 'The ID of the service token that created or updated this scheduled change',
    }),
  ),
  _version: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Version of the scheduled change',
  }),
  executionDate: UnixMillisSchema,
  instructions: InstructionsSchema,
  conflicts: t.Optional(t.Unknown()),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
})

export const FeatureFlagScheduledChangesSchema = t.Object({
  items: t.Array(FeatureFlagScheduledChangeSchema, { description: 'Array of scheduled changes' }),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
})

export const FeatureFlagStatusSchema = t.Object({
  name: t.UnionEnum(['new', 'inactive', 'active', 'launched'], {
    example: 'inactive',
    description: 'Status of the flag',
    default: undefined,
  }),
  lastRequested: t.Optional(
    t.Date({
      example: '2020-02-05T18:17:01.514Z',
      description: 'Timestamp of last time flag was requested',
    }),
  ),
  default: t.Optional(t.Unknown()),
})

export const FeatureFlagStatusAcrossEnvironmentsSchema = t.Object({
  environments: t.Record(t.String(), FeatureFlagStatusSchema, {
    example: { production: { lastRequested: '2020-02-05T18:17:01.514Z', name: 'inactive' } },
    description: 'Flag status for environment.',
  }),
  key: t.String({ example: 'flag-key-123abc', description: 'feature flag key' }),
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      parent: { href: '/api/v2/flag-status', type: 'application/json' },
      self: { href: '/api/v2/flag-status/my-project/my-flag', type: 'application/json' },
    },
  }),
})

export const FlagStatusRepSchema = t.Object({
  name: t.UnionEnum(['new', 'inactive', 'active', 'launched'], {
    example: 'inactive',
    description: 'Status of the flag',
    default: undefined,
  }),
  lastRequested: t.Optional(
    t.Date({
      example: '2020-02-05T18:17:01.514Z',
      description: 'Timestamp of last time flag was requested',
    }),
  ),
  default: t.Optional(t.Unknown()),
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      parent: { href: '/api/v2/flags/my-project/my-flag', type: 'application/json' },
      self: { href: '/api/v2/flag-statuses/my-project/my-flag', type: 'application/json' },
    },
  }),
})

export const FeatureFlagStatusesSchema = t.Object({
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      self: { href: '/api/v2/flag-statuses/my-project/my-environment', type: 'application/json' },
    },
  }),
  items: t.Optional(t.Array(FlagStatusRepSchema)),
})

export const FeatureFlagsSchema = t.Object({
  items: t.Array(FeatureFlagSchema, { description: 'An array of feature flags' }),
  _links: t.Record(t.String(), LinkSchema, {
    example: { self: { href: '/api/v2/flags/default', type: 'application/json' } },
    description: 'The location and content type of related resources',
  }),
  totalCount: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'The total number of flags' }),
  ),
  totalCountWithDifferences: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description:
        'The number of flags that have differences between environments. Only shown when query parameter <code>compare</code> is <code>true</code>.',
    }),
  ),
})

export const FileRepSchema = t.Object({
  filename: t.Optional(
    t.String({
      example: 'bigsegimport.csv',
      description: 'The imported file name, including the extension',
    }),
  ),
  status: t.Optional(t.String({ example: 'complete', description: 'The imported file status' })),
})

export const FlagConfigApprovalRequestResponseSchema = t.Object({
  _id: t.String({
    example: '12ab3c45de678910abc12345',
    description: 'The ID of this approval request',
  }),
  _version: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Version of the approval request',
  }),
  creationDate: UnixMillisSchema,
  serviceKind: ApprovalRequestServiceKindSchema,
  requestorId: t.Optional(
    t.String({
      example: '12ab3c45de678910abc12345',
      description: 'The ID of the member who requested the approval',
    }),
  ),
  description: t.Optional(
    t.String({
      example: 'example: request approval from someone',
      description: 'A human-friendly name for the approval request',
    }),
  ),
  reviewStatus: t.UnionEnum(['approved', 'declined', 'pending'], {
    example: 'pending',
    description: 'Current status of the review of this approval request',
    default: undefined,
  }),
  allReviews: t.Array(ReviewResponseSchema, {
    description: 'An array of individual reviews of this approval request',
  }),
  notifyMemberIds: t.Array(t.String(), {
    example: ['1234a56b7c89d012345e678f'],
    description:
      'An array of member IDs. These members are notified to review the approval request.',
  }),
  notifyTeamKeys: t.Optional(
    t.Array(t.String(), {
      example: ['example-reviewer-team'],
      description:
        'An array of team keys, if teams were specified when the approval request was created. The members of these teams are listed in <code>notifyMemberIds</code>, resolved when the request was made. Team membership may have changed since then.',
    }),
  ),
  appliedDate: t.Optional(UnixMillisSchema),
  appliedByMemberId: t.Optional(
    t.String({
      example: '1234a56b7c89d012345e678f',
      description: 'The member ID of the member who applied the approval request',
    }),
  ),
  appliedByServiceTokenId: t.Optional(
    t.String({
      example: '1234a56b7c89d012345e678f',
      description: 'The service token ID of the service token which applied the approval request',
    }),
  ),
  status: t.UnionEnum(['pending', 'completed', 'failed', 'scheduled'], {
    example: 'pending',
    description: 'Current status of the approval request',
    default: undefined,
  }),
  instructions: InstructionsSchema,
  conflicts: t.Array(ConflictSchema, {
    description: 'Details on any conflicting approval requests',
  }),
  _links: t.Record(t.String(), t.Unknown(), {
    description: 'The location and content type of related resources',
  }),
  executionDate: t.Optional(UnixMillisSchema),
  operatingOnId: t.Optional(
    t.String({
      example: '12ab3c45de678910abc12345',
      description: 'ID of scheduled change to edit or delete',
    }),
  ),
  integrationMetadata: t.Optional(IntegrationMetadataSchema),
  source: t.Optional(CopiedFromEnvSchema),
  customWorkflowMetadata: t.Optional(CustomWorkflowMetaSchema),
})

export const FlagConfigApprovalRequestsResponseSchema = t.Object({
  items: t.Array(FlagConfigApprovalRequestResponseSchema, {
    description: 'An array of approval requests',
  }),
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
})

export const FlagCopyConfigEnvironmentSchema = t.Object({
  key: t.String({ description: 'The environment key' }),
  currentVersion: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Optional flag version. If you include this, the operation only succeeds if the current flag version in the environment matches this version.',
    }),
  ),
})

export const FlagCopyConfigPostSchema = t.Object({
  source: FlagCopyConfigEnvironmentSchema,
  target: FlagCopyConfigEnvironmentSchema,
  comment: t.Optional(t.String({ description: 'Optional comment' })),
  includedActions: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'updateOn',
          'updateRules',
          'updateFallthrough',
          'updateOffVariation',
          'updatePrerequisites',
          'updateTargets',
          'updateFlagConfigMigrationSettings',
        ],
        { default: undefined },
      ),
      {
        example: ['updateOn'],
        description:
          'Optional list of the flag changes to copy from the source environment to the target environment. You may include either <code>includedActions</code> or <code>excludedActions</code>, but not both. If you include neither, then all flag changes will be copied.',
      },
    ),
  ),
  excludedActions: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'updateOn',
          'updateRules',
          'updateFallthrough',
          'updateOffVariation',
          'updatePrerequisites',
          'updateTargets',
          'updateFlagConfigMigrationSettings',
        ],
        { default: undefined },
      ),
      {
        example: ['updateOn'],
        description:
          'Optional list of the flag changes NOT to copy from the source environment to the target environment. You may include either  <code>includedActions</code> or <code>excludedActions</code>, but not both. If you include neither, then all flag changes will be copied.',
      },
    ),
  ),
})

export const FollowFlagMemberSchema = t.Object({
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      self: { href: '/api/v2/members/569f183514f4432160000007', type: 'application/json' },
    },
    description: 'The location and content type of related resources',
  }),
  _id: t.String({ example: '569f183514f4432160000007', description: "The member's ID" }),
  firstName: t.Optional(t.String({ example: 'Ariel', description: "The member's first name" })),
  lastName: t.Optional(t.String({ example: 'Flores', description: "The member's last name" })),
  role: t.String({
    example: 'admin',
    description:
      "The member's base role. If the member has no additional roles, this role will be in effect.",
  }),
  email: t.String({ example: 'ariel@acme.com', description: "The member's email address" }),
})

export const FollowersPerFlagSchema = t.Object({
  flagKey: t.Optional(t.String({ example: 'example-flag-key', description: 'The flag key' })),
  followers: t.Optional(
    t.Array(FollowFlagMemberSchema, {
      description: 'A list of members who are following this flag',
    }),
  ),
})

export const FlagFollowersByProjEnvGetRepSchema = t.Object({
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      self: {
        href: '/api/v2/projects/my-project/flags/my-flay/environments/my-environment/followers',
        type: 'application/json',
      },
    },
    description: 'The location and content type of related resources',
  }),
  items: t.Optional(
    t.Array(FollowersPerFlagSchema, { description: 'An array of flags and their followers' }),
  ),
})

export const FlagFollowersGetRepSchema = t.Object({
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      self: {
        href: '/api/v2/projects/my-project/flags/my-flay/environments/my-environment/followers',
        type: 'application/json',
      },
    },
    description: 'The location and content type of related resources',
  }),
  items: t.Array(FollowFlagMemberSchema, {
    description: 'An array of members who are following this flag',
  }),
})

export const FlagImportConfigurationPostSchema = t.Object({
  config: FormVariableConfigSchema,
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['example-tag'],
      description: 'Tags to associate with the configuration',
    }),
  ),
  name: t.Optional(
    t.String({
      example: 'Sample configuration',
      description: 'Name to identify the configuration',
    }),
  ),
})

export const FlagImportIntegrationLinksSchema = t.Object({
  self: LinkSchema,
  parent: LinkSchema,
  project: LinkSchema,
})

export const StatusResponseSchema = t.Object({
  integrationId: t.Optional(t.String()),
  message: t.Optional(t.String()),
  statusCode: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  timestamp: t.Optional(UnixMillisSchema),
})

export const FlagImportStatusSchema = t.Object({
  status: t.Optional(
    t.UnionEnum(['complete', 'importing', 'pending', 'failed', 'partial'], {
      example: 'pending',
      description: 'The current status of the import integrations related import job',
      default: undefined,
    }),
  ),
  lastImport: t.Optional(UnixMillisSchema),
  lastError: t.Optional(UnixMillisSchema),
  errors: t.Optional(t.Array(StatusResponseSchema)),
})

export const FlagImportIntegrationSchema = t.Object({
  _links: FlagImportIntegrationLinksSchema,
  _id: t.String({ example: '12ab3c4d5ef1a2345bcde67f', description: 'The integration ID' }),
  integrationKey: t.UnionEnum(['split', 'unleash'], {
    example: 'split',
    description: 'The integration key',
    default: undefined,
  }),
  projectKey: t.String({ example: 'default', description: 'The project key' }),
  config: FormVariableConfigSchema,
  tags: t.Array(t.String(), { example: [], description: 'List of tags for this configuration' }),
  name: t.String({
    example: 'Development environment configuration',
    description: 'Name of the configuration',
  }),
  version: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Version of the current configuration',
  }),
  _access: t.Optional(AccessSchema),
  _status: FlagImportStatusSchema,
})

export const FlagImportIntegrationCollectionLinksSchema = t.Object({
  self: LinkSchema,
  parent: t.Optional(LinkSchema),
})

export const FlagImportIntegrationCollectionSchema = t.Object({
  _links: FlagImportIntegrationCollectionLinksSchema,
  items: t.Array(FlagImportIntegrationSchema, {
    description: 'An array of flag import configurations',
  }),
})

export const TimestampRepSchema = t.Object({
  milliseconds: t.Optional(UnixMillisSchema),
  seconds: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  rfc3339: t.Optional(t.String()),
  simple: t.Optional(t.String()),
})

export const FlagLinkMemberSchema = t.Object({
  _links: t.Record(t.String(), LinkSchema),
  _id: t.String(),
  firstName: t.Optional(t.String()),
  lastName: t.Optional(t.String()),
})

export const FlagLinkRepSchema = t.Object({
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
  _key: t.Optional(t.String({ example: 'flag-link-key-123abc', description: 'The flag link key' })),
  _integrationKey: t.Optional(
    t.String({
      description:
        'The integration key for an integration whose <code>manifest.json</code> includes the <code>flagLink</code> capability, if this is a flag link for an existing integration',
    }),
  ),
  _id: t.String({ example: '1234a56b7c89d012345e678f', description: 'The ID of this flag link' }),
  _deepLink: t.String({
    example: 'https://example.com/archives/123123123',
    description: 'The URL for the external resource the flag is linked to',
  }),
  _timestamp: TimestampRepSchema,
  title: t.Optional(
    t.String({ example: 'Example link title', description: 'The title of the flag link' }),
  ),
  description: t.Optional(
    t.String({
      example: 'Example link description',
      description: 'The description of the flag link',
    }),
  ),
  _metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        "The metadata required by this integration in order to create a flag link, if this is a flag link for an existing integration. Defined in the integration's <code>manifest.json</code> file under <code>flagLink</code>.",
    }),
  ),
  _createdAt: UnixMillisSchema,
  _member: t.Optional(FlagLinkMemberSchema),
})

export const FlagLinkCollectionRepSchema = t.Object({
  items: t.Array(FlagLinkRepSchema, { description: 'An array of flag links' }),
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
})

export const FlagScheduledChangesInputSchema = t.Object({
  comment: t.Optional(
    t.String({
      example: 'optional comment',
      description: 'Optional comment describing the update to the scheduled changes',
    }),
  ),
  instructions: InstructionsSchema,
})

export const FlagTriggerInputSchema = t.Object({
  comment: t.Optional(
    t.String({
      example: 'optional comment',
      description: 'Optional comment describing the update',
    }),
  ),
  instructions: t.Optional(
    t.Array(InstructionSchema, {
      example: [{ kind: 'disableTrigger' }],
      description:
        'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "trigger_action"}</code>.',
    }),
  ),
})

export const ForbiddenErrorRepSchema = t.Object({
  code: t.String({ example: 'forbidden', description: 'Specific error code encountered' }),
  message: t.String({
    example: 'Forbidden. Access to the requested resource was denied.',
    description: 'Description of the error',
  }),
})

export const TrustPolicyStatementSchema = t.Object({
  Effect: t.Optional(t.String({ description: 'The effect of trust policy statement' })),
  Action: t.Optional(t.Array(t.String(), { description: 'The action of trust policy statement' })),
  Principal: t.Optional(t.Unknown()),
  Condition: t.Optional(t.Unknown()),
})

export const TrustPolicyDetailsSchema = t.Object({
  Version: t.Optional(t.String({ description: 'The version of the trust policy' })),
  Statement: t.Optional(
    t.Array(TrustPolicyStatementSchema, { description: 'The statements of the trust policy' }),
  ),
})

export const GenerateTrustPolicyPostRepSchema = t.Object({
  awsTrustPolicy: t.Optional(TrustPolicyDetailsSchema),
})

export const GenerateWarehouseDestinationKeyPairPostRepSchema = t.Object({
  public_key: t.Optional(t.String({ description: 'The public key used by LaunchDarkly' })),
  public_key_pkcs8: t.Optional(
    t.String({ description: 'The public key to assign in your Snowflake worksheet' }),
  ),
})

export const HoldoutDetailRepSchema = t.Object({
  _id: t.String(),
  status: t.UnionEnum(['created', 'enabled', 'running', 'ended'], { default: undefined }),
  description: t.Optional(t.String()),
  holdoutAmount: t.String({ description: 'The percentage of traffic allocated to this holdout.' }),
  isDirty: t.Optional(
    t.Boolean({
      description:
        'Indicates if the holdout experiment is running and if any related experiments are running.',
    }),
  ),
  createdAt: UnixMillisSchema,
  updatedAt: UnixMillisSchema,
  baseExperiment: ExperimentSchema,
  relatedExperiments: t.Optional(t.Array(ExperimentSchema)),
})

export const HoldoutPatchInputSchema = t.Object({
  comment: t.Optional(
    t.String({
      example: 'Optional comment',
      description: 'Optional comment describing the update',
    }),
  ),
  instructions: InstructionsSchema,
})

export const HoldoutPostRequestSchema = t.Object({
  name: t.Optional(
    t.String({ example: 'holdout-one-name', description: 'A human-friendly name for the holdout' }),
  ),
  key: t.Optional(
    t.String({ example: 'holdout-key', description: 'A key that identifies the holdout' }),
  ),
  description: t.Optional(
    t.String({ example: 'My holdout-one description', description: 'Description of the holdout' }),
  ),
  randomizationunit: t.Optional(
    t.String({
      example: 'user',
      description: 'The chosen randomization unit for the holdout base experiment',
    }),
  ),
  attributes: t.Optional(
    t.Array(t.String(), {
      example: ['country', 'device', 'os'],
      description: "The attributes that the holdout iteration's results can be sliced by",
    }),
  ),
  holdoutamount: t.Optional(
    t.String({ example: '10', description: 'Audience allocation for the holdout' }),
  ),
  primarymetrickey: t.Optional(
    t.String({
      example: 'metric-key-123abc',
      description: 'The key of the primary metric for this holdout',
    }),
  ),
  metrics: t.Optional(
    t.Array(MetricInputSchema, { description: 'Details on the metrics for this experiment' }),
  ),
  prerequisiteflagkey: t.Optional(
    t.String({
      example: 'flag-key-123abc',
      description: 'The key of the flag that the holdout is dependent on',
    }),
  ),
  maintainerId: t.Optional(t.String({ description: 'Maintainer id' })),
})

export const RelatedExperimentRepSchema = t.Object({
  key: t.Optional(t.String()),
  name: t.Optional(t.String()),
  environment: t.Optional(t.String()),
})

export const HoldoutRepSchema = t.Object({
  _id: t.String(),
  status: t.UnionEnum(['created', 'enabled', 'running', 'ended'], { default: undefined }),
  description: t.Optional(t.String()),
  holdoutAmount: t.String({ description: 'The percentage of traffic allocated to this holdout.' }),
  createdAt: UnixMillisSchema,
  updatedAt: UnixMillisSchema,
  baseExperiment: ExperimentSchema,
  experiments: t.Optional(t.Array(RelatedExperimentRepSchema)),
})

export const SimpleHoldoutRepSchema = t.Object({
  _id: t.Optional(t.String()),
  key: t.Optional(t.String()),
  name: t.Optional(t.String()),
  status: t.Optional(t.String()),
  createdAt: t.Optional(UnixMillisSchema),
  updatedAt: t.Optional(UnixMillisSchema),
  experiments: t.Optional(t.Array(RelatedExperimentRepSchema)),
})

export const HoldoutsCollectionRepSchema = t.Object({
  items: t.Optional(t.Array(SimpleHoldoutRepSchema)),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      example: {
        self: {
          href: '/api/v2/my-project/environments/my-environment/holdouts?limit=20',
          type: 'application/json',
        },
      },
      description: 'The location and content type of related resources',
    }),
  ),
  total_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of holdouts in this project and environment.',
    }),
  ),
})

export const ImportSchema = t.Object({
  id: t.String({ example: '1234a567-bcd8-9123-4567-abcd1234567f', description: 'The import ID' }),
  segmentKey: t.String({ example: 'example-big-segment', description: 'The segment key' }),
  creationTime: UnixMillisSchema,
  mode: t.String({
    example: 'replace',
    description: 'The import mode used, either <code>merge</code> or <code>replace</code>',
  }),
  status: t.UnionEnum(
    ['preparing', 'pending_approval', 'ready', 'in_progress', 'complete', 'stopped'],
    { example: 'complete', description: 'The import status', default: undefined },
  ),
  files: t.Optional(
    t.Array(FileRepSchema, {
      example: [{ filename: 'bigsegimport.csv', status: 'complete' }],
      description: 'The imported files and their status',
    }),
  ),
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
})

export const IntegrationStatusRepSchema = t.Object({
  statusCode: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  responseBody: t.Optional(t.String()),
  timestamp: t.Optional(UnixMillisSchema),
})

export const IntegrationSubscriptionStatusRepSchema = t.Object({
  successCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  lastSuccess: t.Optional(UnixMillisSchema),
  lastError: t.Optional(UnixMillisSchema),
  errorCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  errors: t.Optional(t.Array(IntegrationStatusRepSchema)),
})

export const IntegrationSchema = t.Object({
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
  _id: t.Optional(
    t.String({
      example: '1234a56b7c89d012345e678f',
      description: 'The ID for this integration audit log subscription',
    }),
  ),
  kind: t.Optional(t.String({ example: 'datadog', description: 'The type of integration' })),
  name: t.Optional(
    t.String({
      example: 'Example Datadog integration',
      description: 'A human-friendly name for the integration',
    }),
  ),
  config: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      description:
        'Details on configuration for an integration of this type. Refer to the <code>formVariables</code> field in the corresponding <code>manifest.json</code> for a full list of fields for each integration.',
    }),
  ),
  statements: t.Optional(
    t.Array(StatementSchema, {
      description:
        'Represents a Custom role policy, defining a resource kinds filter the integration audit log subscription responds to.',
    }),
  ),
  on: t.Optional(
    t.Boolean({ example: true, description: 'Whether the integration is currently active' }),
  ),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['testing'],
      description: 'An array of tags for this integration',
    }),
  ),
  _access: t.Optional(AccessSchema),
  _status: t.Optional(IntegrationSubscriptionStatusRepSchema),
  url: t.Optional(
    t.String({
      description: 'Slack webhook receiver URL. Only used for legacy Slack webhook integrations.',
    }),
  ),
  apiKey: t.Optional(
    t.String({
      description: 'Datadog API key. Only used for legacy Datadog webhook integrations.',
    }),
  ),
})

export const IntegrationConfigurationsRepSchema = t.Object({
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
  _id: t.String({ description: 'The unique identifier for this integration configuration' }),
  name: t.String({
    example: 'Example Datadog integration',
    description: 'A human-friendly name for the integration',
  }),
  _createdAt: t.Optional(UnixMillisSchema),
  _integrationKey: t.Optional(
    t.String({ example: 'datadog', description: 'The type of integration' }),
  ),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['testing'],
      description: 'An array of tags for this integration',
    }),
  ),
  enabled: t.Optional(t.Boolean({ description: 'Whether the integration is currently active' })),
  _access: t.Optional(AccessSchema),
  configValues: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      description:
        'Details on configuration for an integration of this type. Refer to the <code>formVariables</code> field in the corresponding <code>manifest.json</code> for a full list of fields for each integration.',
    }),
  ),
  capabilityConfig: t.Optional(CapabilityConfigRepSchema),
  snowflakeSetupScript: t.Optional(
    t.String({
      description:
        'Consolidated SQL script for Snowflake Warehouse Native Experimentation setup. Present only for setup endpoint responses.',
    }),
  ),
  redshiftSetupScripts: t.Optional(
    t.Array(t.String(), {
      description:
        'SQL setup scripts (4 parts) for Redshift native Experimentation setup. Present on setup endpoint responses and, rehydrated from the persisted config, on active (finalized) Redshift native Experimentation configurations.',
    }),
  ),
  redshiftIAMPermissionsPolicy: t.Optional(
    t.String({
      description:
        "IAM permissions policy JSON for the customer's Redshift IAM role. Present only for setup endpoint responses.",
    }),
  ),
  redshiftIAMTrustPolicy: t.Optional(
    t.String({
      description:
        "IAM trust policy JSON for the customer's Redshift IAM role. Present only for setup endpoint responses.",
    }),
  ),
  clickHouseSetupScript: t.Optional(
    t.String({
      description:
        'SQL setup script for ClickHouse native Experimentation. On setup endpoint responses it also creates the experimentation user with the submitted password. When the two-step setup flow is enabled, it is rehydrated from the persisted config on other responses with only the grants, never the password.',
    }),
  ),
  _maintainerId: t.Optional(
    t.String({
      description:
        'The ID of the member who maintains this integration configuration. Defaults to the member who created it.',
    }),
  ),
})

export const IntegrationConfigurationCollectionRepSchema = t.Object({
  items: t.Array(IntegrationConfigurationsRepSchema, {
    description: 'An array of integration configurations',
  }),
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
})

export const IntegrationConfigurationPostSchema = t.Object({
  name: t.String({
    example: 'Example integration configuration',
    description: 'The name of the integration configuration',
  }),
  enabled: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether the integration configuration is enabled. If omitted, defaults to true',
    }),
  ),
  tags: t.Optional(
    t.Array(t.String(), { example: ['ops'], description: 'Tags for the integration' }),
  ),
  configValues: t.Record(t.String(), t.Unknown(), {
    example: {
      optional: 'an optional property',
      required: 'the required property',
      url: 'https://example.com',
    },
    description:
      'The unique set of fields required to configure the integration. Refer to the <code>formVariables</code> field in the corresponding <code>manifest.json</code> at https://github.com/launchdarkly/integration-framework/tree/main/integrations for a full list of fields for the integration you wish to configure.',
  }),
  capabilityConfig: t.Optional(CapabilityConfigPostSchema),
})

export const IntegrationDeliveryConfigurationLinksSchema = t.Object({
  self: LinkSchema,
  parent: LinkSchema,
  project: LinkSchema,
  environment: LinkSchema,
})

export const IntegrationDeliveryConfigurationStatusSchema = t.Object({
  available: t.Boolean({ example: false, description: 'Whether the latest sync succeeded' }),
  potentiallyStale: t.Boolean({
    example: true,
    description:
      'Whether the feature store may be missing flag data from a failed or in-progress sync',
  }),
  lastSync: t.Optional(UnixMillisSchema),
  lastError: t.Optional(UnixMillisSchema),
  errors: t.Optional(
    t.Array(StoreIntegrationErrorSchema, {
      description:
        'Recent failed sync responses. Successful (200) and in-progress (202) responses are omitted. Included only when fetching a single configuration by ID.',
    }),
  ),
})

export const IntegrationDeliveryConfigurationSchema = t.Object({
  _links: IntegrationDeliveryConfigurationLinksSchema,
  _id: t.String({ example: '12ab3c4d5ef1a2345bcde67f', description: 'The integration ID' }),
  integrationKey: t.String({
    example: 'example-integration-key',
    description: 'The integration key',
  }),
  projectKey: t.String({ example: 'default', description: 'The project key' }),
  environmentKey: t.String({ example: 'development', description: 'The environment key' }),
  config: FormVariableConfigSchema,
  on: t.Boolean({ example: true, description: 'Whether the configuration is turned on' }),
  tags: t.Array(t.String(), { example: [], description: 'List of tags for this configuration' }),
  name: t.String({
    example: 'Development environment configuration',
    description: 'Name of the configuration',
  }),
  version: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Version of the current configuration',
  }),
  _access: t.Optional(AccessSchema),
  _status: t.Optional(IntegrationDeliveryConfigurationStatusSchema),
})

export const IntegrationDeliveryConfigurationCollectionLinksSchema = t.Object({
  self: LinkSchema,
  parent: t.Optional(LinkSchema),
})

export const IntegrationDeliveryConfigurationCollectionSchema = t.Object({
  _links: IntegrationDeliveryConfigurationCollectionLinksSchema,
  items: t.Array(IntegrationDeliveryConfigurationSchema, {
    description: 'An array of integration delivery configurations',
  }),
})

export const IntegrationDeliveryConfigurationPostSchema = t.Object({
  on: t.Optional(
    t.Boolean({
      example: false,
      description: 'Whether the integration configuration is active. Default value is false.',
    }),
  ),
  config: FormVariableConfigSchema,
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['example-tag'],
      description: 'Tags to associate with the integration',
    }),
  ),
  name: t.Optional(
    t.String({ example: 'Sample integration', description: 'Name to identify the integration' }),
  ),
})

export const IntegrationDeliveryConfigurationResponseSchema = t.Object({
  statusCode: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 200,
      description: 'The status code returned by the validation',
    }),
  ),
  error: t.Optional(t.String()),
  timestamp: t.Optional(UnixMillisSchema),
  responseBody: t.Optional(t.String({ description: 'JSON response to the validation request' })),
})

export const IntegrationsSchema = t.Object({
  _links: t.Optional(t.Record(t.String(), LinkSchema)),
  items: t.Optional(t.Array(IntegrationSchema)),
  key: t.Optional(t.String()),
})

export const InvalidRequestErrorRepSchema = t.Object({
  code: t.String({ example: 'invalid_request', description: 'Specific error code encountered' }),
  message: t.String({ example: 'Invalid request body', description: 'Description of the error' }),
})

export const PatchOperationSchema = t.Object({
  op: t.String({ example: 'replace', description: 'The type of operation to perform' }),
  path: t.String({
    example: '/exampleField',
    description: 'A JSON Pointer string specifying the part of the document to operate on',
  }),
  value: t.Optional(t.Unknown()),
})

export const JSONPatchSchema = t.Array(PatchOperationSchema)

export const LastSeenMetadataSchema = t.Object({
  tokenId: t.Optional(
    t.String({
      example: '5b52207f8ca8e631d31fdb2b',
      description: "The ID of the token used in the member's last session",
    }),
  ),
})

export const LayerReservationRepSchema = t.Object({
  experimentKey: t.String({
    example: 'checkout-flow-experiment',
    description: 'The key of the experiment',
  }),
  flagKey: t.String({ example: 'checkout-flow-flag', description: 'The key of the flag' }),
  reservationPercent: t.Integer({
    maximum: 9007199254740991,
    example: 20,
    description: 'The percentage of traffic reserved for the experiment',
  }),
})

export const LayerConfigurationRepSchema = t.Object({
  reservations: t.Array(LayerReservationRepSchema, {
    description: 'The experiment reservations for the layer',
  }),
})

export const LayerRepSchema = t.Object({
  key: t.String({ example: 'checkout-flow', description: 'The key of the layer' }),
  name: t.String({ example: 'Checkout Flow', description: 'The name of the layer' }),
  description: t.String({
    example: 'The checkout flow for the application',
    description: 'The description of the layer',
  }),
  createdAt: UnixMillisSchema,
  randomizationUnit: t.Optional(
    t.String({ example: 'user', description: 'The unit of randomization for the layer' }),
  ),
  environments: t.Optional(
    t.Record(t.String(), LayerConfigurationRepSchema, {
      description: 'The layer configurations for each requested environment',
    }),
  ),
})

export const LayerCollectionRepSchema = t.Object({
  items: t.Array(LayerRepSchema, { description: 'The layers in the project' }),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    description: 'The total number of layers in the project',
  }),
  _links: t.Record(t.String(), LinkSchema, {
    example: { self: { href: '/api/v2/projects/my-project/layers', type: 'application/json' } },
    description: 'The location and content type of related resources',
  }),
})

export const LayerPatchInputSchema = t.Object({
  comment: t.Optional(
    t.String({
      example: 'Optional comment',
      description: 'Optional comment describing the update',
    }),
  ),
  environmentKey: t.Optional(
    t.String({
      example: 'production',
      description:
        'The environment key used for making environment specific updates. For example, updating the reservation of an experiment',
    }),
  ),
  instructions: InstructionsSchema,
})

export const LayerPostSchema = t.Object({
  key: t.String({ example: 'checkout-flow', description: 'Unique identifier for the layer' }),
  name: t.String({ example: 'Checkout Flow', description: 'Layer name' }),
  description: t.String({ description: 'The checkout flow for the application' }),
})

export const MaintainerRepSchema = t.Object({
  key: t.String({
    example: '569fdeadbeef1644facecafe',
    description: 'The ID of the maintainer member, or the key of the maintainer team',
  }),
  kind: t.UnionEnum(['member', 'team'], {
    example: 'member',
    description: 'The type of the maintainer',
    default: undefined,
  }),
  _member: t.Optional(MemberSummarySchema),
  _team: t.Optional(MemberTeamSummaryRepSchema),
})

export const MemberPermissionGrantSummaryRepSchema = t.Object({
  actionSet: t.Optional(
    t.String({
      description:
        'The name of the group of related actions to allow. A permission grant may have either an <code>actionSet</code> or a list of <code>actions</code> but not both at the same time.',
    }),
  ),
  actions: t.Optional(
    t.Array(t.String(), {
      example: ['maintainTeam'],
      description:
        'A list of actions to allow. A permission grant may have either an <code>actionSet</code> or a list of <code>actions</code> but not both at the same time.',
    }),
  ),
  resource: t.String({
    example: 'team/qa-team',
    description: 'The resource for which the actions are allowed',
  }),
})

export const OAuthProviderKindSchema = t.String()

export const RoleAttributeValuesSchema = t.Array(t.String())

export const RoleAttributeMapSchema = t.Record(t.String(), RoleAttributeValuesSchema)

export const MemberSchema = t.Object({
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
  _id: t.String({ example: '507f1f77bcf86cd799439011', description: "The member's ID" }),
  firstName: t.Optional(t.String({ example: 'Ariel', description: "The member's first name" })),
  lastName: t.Optional(t.String({ example: 'Flores', description: "The member's last name" })),
  role: t.String({
    example: 'reader',
    description:
      "The member's base role. If the member has no additional roles, this role will be in effect.",
  }),
  email: t.String({ example: 'ariel@acme.com', description: "The member's email address" }),
  _pendingInvite: t.Boolean({
    example: false,
    description: 'Whether the member has a pending invitation',
  }),
  _verified: t.Boolean({
    example: true,
    description: "Whether the member's email address has been verified",
  }),
  _pendingEmail: t.Optional(
    t.String({
      description:
        "The member's email address before it has been verified, for accounts where email verification is required",
    }),
  ),
  customRoles: t.Array(t.String(), {
    example: ['devOps', 'backend-devs'],
    description: 'The set of additional roles, besides the base role, assigned to the member',
  }),
  mfa: t.String({ description: 'Whether multi-factor authentication is enabled for this member' }),
  excludedDashboards: t.Optional(
    t.Array(t.String(), { description: 'Default dashboards that the member has chosen to ignore' }),
  ),
  _lastSeen: UnixMillisSchema,
  _lastSeenMetadata: t.Optional(LastSeenMetadataSchema),
  _integrationMetadata: t.Optional(IntegrationMetadataSchema),
  teams: t.Optional(
    t.Array(MemberTeamSummaryRepSchema, {
      description: 'Details on the teams this member is assigned to',
    }),
  ),
  permissionGrants: t.Optional(
    t.Array(MemberPermissionGrantSummaryRepSchema, {
      description:
        'A list of permission grants. Permission grants allow a member to have access to a specific action, without having to create or update a custom role.',
    }),
  ),
  creationDate: UnixMillisSchema,
  oauthProviders: t.Optional(
    t.Array(OAuthProviderKindSchema, { description: 'A list of OAuth providers' }),
  ),
  hasPassword: t.Optional(
    t.Boolean({
      description:
        'Whether the member has a password set (basic auth). False for OAuth-only or SCIM-provisioned members without a password.',
    }),
  ),
  version: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Version of the current configuration',
    }),
  ),
  roleAttributes: t.Optional(RoleAttributeMapSchema),
  mfaEnforced: t.Optional(t.Boolean()),
  mfaGracePeriodExpiresAt: t.Optional(UnixMillisSchema),
  mfaGracePeriodPending: t.Optional(
    t.Boolean({
      description:
        'True when multi-factor authentication (MFA) is required for the member, the member has not enrolled, and their grace period has not started. Omitted otherwise, including when the member has no grace period.',
    }),
  ),
})

export const MemberImportItemSchema = t.Object({
  message: t.Optional(
    t.String({
      description:
        'An error message, including CSV line number, if the <code>status</code> is <code>error</code>',
    }),
  ),
  status: t.String({
    example: 'error',
    description:
      'Whether this member can be successfully imported (<code>success</code>) or not (<code>error</code>). Even if the status is <code>success</code>, members are only added to a team on a <code>201</code> response.',
  }),
  value: t.String({
    example: 'new-team-member@acme.com',
    description:
      "The email address for the member requested to be added to this team. May be blank or an error, such as 'invalid email format', if the email address cannot be found or parsed.",
  }),
})

export const MemberTeamsPostInputSchema = t.Object({
  teamKeys: t.Array(t.String(), { example: ['team1', 'team2'], description: 'List of team keys' }),
})

export const MembersSchema = t.Object({
  items: t.Array(MemberSchema, { description: 'An array of members' }),
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
  totalCount: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The number of members returned' }),
  ),
})

export const MethodNotAllowedErrorRepSchema = t.Object({
  code: t.String({ example: 'method_not_allowed', description: 'Specific error code encountered' }),
  message: t.String({ example: 'Method not allowed', description: 'Description of the error' }),
})

export const MetricCollectionRepSchema = t.Object({
  items: t.Optional(t.Array(MetricListingRepSchema, { description: 'An array of metrics' })),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      example: { self: { href: '/api/v2/metrics/my-project?limit=20', type: 'application/json' } },
      description: 'The location and content type of related resources',
    }),
  ),
  totalCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const MetricGroupRepSchema = t.Object({
  _id: t.String({
    example: 'bc3e5be1-02d2-40c7-9926-26d0aacd7aab',
    description: 'The ID of this metric group',
  }),
  key: t.String({
    example: 'metric-group-key-123abc',
    description: 'A unique key to reference the metric group',
  }),
  name: t.String({
    example: 'My metric group',
    description: 'A human-friendly name for the metric group',
  }),
  kind: t.UnionEnum(['funnel', 'standard'], {
    example: 'funnel',
    description: 'The type of the metric group',
    default: undefined,
  }),
  description: t.Optional(
    t.String({
      example: 'Description of the metric group',
      description: 'Description of the metric group',
    }),
  ),
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      parent: { href: '/api/v2/projects/my-project', type: 'application/json' },
      self: {
        href: '/api/v2/projects/my-project/metric-groups/my-metric-group',
        type: 'application/json',
      },
    },
    description: 'The location and content type of related resources',
  }),
  _access: t.Optional(AccessSchema),
  tags: t.Array(t.String(), { example: ['ops'], description: 'Tags for the metric group' }),
  _creationDate: UnixMillisSchema,
  _lastModified: UnixMillisSchema,
  maintainer: MaintainerRepSchema,
  metrics: t.Array(MetricInGroupRepSchema, {
    description: 'An ordered list of the metrics in this metric group',
  }),
  _version: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'The version of this metric group',
  }),
  experiments: t.Optional(DependentExperimentListRepSchema),
  experimentCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The number of experiments using this metric group',
    }),
  ),
  activeExperimentCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The number of active experiments using this metric group',
    }),
  ),
  activeGuardedRolloutCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The number of active guarded rollouts using this metric group',
    }),
  ),
})

export const MetricGroupCollectionRepSchema = t.Object({
  items: t.Array(MetricGroupRepSchema, { description: 'An array of metric groups' }),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      example: {
        parent: { href: '/api/v2/projects/my-project', type: 'application/json' },
        self: { href: '/api/v2/projects/my-project/metric-groups', type: 'application/json' },
      },
      description: 'The location and content type of related resources',
    }),
  ),
  totalCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const MetricInMetricGroupInputSchema = t.Object({
  key: t.String({ example: 'metric-key-123abc', description: 'The metric key' }),
  nameInGroup: t.String({
    example: 'Step 1',
    description:
      'Name of the metric when used within the associated metric group. Can be different from the original name of the metric',
  }),
})

export const MetricGroupPostSchema = t.Object({
  key: t.String({
    example: 'metric-group-key-123abc',
    description: 'A unique key to reference the metric group',
  }),
  name: t.String({
    example: 'My metric group',
    description: 'A human-friendly name for the metric group',
  }),
  kind: t.UnionEnum(['funnel', 'standard'], {
    example: 'funnel',
    description: 'The type of the metric group',
    default: undefined,
  }),
  description: t.Optional(
    t.String({
      example: 'Description of the metric group',
      description: 'Description of the metric group',
    }),
  ),
  maintainerId: t.String({
    example: '569fdeadbeef1644facecafe',
    description: 'The ID of the member who maintains this metric group',
  }),
  tags: t.Array(t.String(), { example: ['ops'], description: 'Tags for the metric group' }),
  metrics: t.Array(MetricInMetricGroupInputSchema, {
    description: 'An ordered list of the metrics in this metric group',
  }),
})

export const UrlPostSchema = t.Object({
  kind: t.Optional(
    t.UnionEnum(['exact', 'canonical', 'substring', 'regex'], { default: undefined }),
  ),
  url: t.Optional(t.String()),
  substring: t.Optional(t.String()),
  pattern: t.Optional(t.String()),
})

export const MetricPostSchema = t.Object({
  key: t.String({
    example: 'metric-key-123abc',
    description: 'A unique key to reference the metric',
  }),
  name: t.Optional(
    t.String({ example: 'Example metric', description: 'A human-friendly name for the metric' }),
  ),
  description: t.Optional(
    t.String({ example: 'optional description', description: 'Description of the metric' }),
  ),
  kind: t.UnionEnum(['pageview', 'click', 'custom', 'trace'], {
    example: 'custom',
    description: 'The kind of event your metric will track',
    default: undefined,
  }),
  selector: t.Optional(
    t.String({
      example: '.dropdown-toggle',
      description: 'One or more CSS selectors. Required for click metrics only.',
    }),
  ),
  urls: t.Optional(
    t.Array(UrlPostSchema, {
      example: 'invalid example',
      description: 'One or more target URLs. Required for click and pageview metrics only.',
    }),
  ),
  isNumeric: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Whether to track numeric changes in value against a baseline (<code>true</code>) or to track a conversion when an end user takes an action (<code>false</code>). Required for custom and trace metrics only.',
    }),
  ),
  unit: t.Optional(
    t.String({
      example: 'orders',
      description: 'The unit of measure. Applicable for numeric custom and trace metrics only.',
    }),
  ),
  eventKey: t.Optional(
    t.String({
      example: 'Order placed',
      description:
        'The event key to use in your code. Required for custom conversion/binary and custom numeric metrics only.',
    }),
  ),
  successCriteria: t.Optional(
    t.UnionEnum(['HigherThanBaseline', 'LowerThanBaseline'], {
      example: 'HigherThanBaseline',
      description:
        'Success criteria. Required for custom and trace numeric metrics, optional for custom and trace conversion metrics.',
      default: undefined,
    }),
  ),
  tags: t.Optional(
    t.Array(t.String(), { example: ['example-tag'], description: 'Tags for the metric' }),
  ),
  randomizationUnits: t.Optional(
    t.Array(t.String(), {
      example: ['user'],
      description: 'Deprecated, use <code>analysisUnits</code> instead.',
      deprecated: true,
    }),
  ),
  analysisUnits: t.Optional(
    t.Array(t.String(), {
      example: ['user'],
      description: 'An array of analysis units allowed for this metric.',
    }),
  ),
  maintainerId: t.Optional(
    t.String({
      example: '569fdeadbeef1644facecafe',
      description: 'The ID of the member who maintains this metric',
    }),
  ),
  unitAggregationType: t.Optional(
    t.UnionEnum(['average', 'sum', 'count_distinct'], {
      example: 'average',
      description: 'The method by which multiple unit event values are aggregated',
      default: undefined,
    }),
  ),
  analysisType: t.Optional(
    t.String({ example: 'mean', description: 'The method for analyzing metric events' }),
  ),
  percentileValue: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 95,
      description:
        'The percentile for the analysis method. An integer denoting the target percentile between 0 and 100. Required when <code>analysisType</code> is <code>percentile</code>.',
    }),
  ),
  eventDefault: t.Optional(MetricEventDefaultRepSchema),
  dataSource: t.Optional(MetricDataSourceRefRepSchema),
  filters: t.Optional(EventFilterSchema),
  windowStartOffset: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        "Not yet implemented - The start of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
    }),
  ),
  windowEndOffset: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        "Not yet implemented - The end of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
    }),
  ),
  winsorLowerPercentile: t.Optional(
    t.Number({
      example: 1,
      description:
        'Lower winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, defines a two-sided clamp range. Otherwise lower-only winsorization.',
    }),
  ),
  winsorUpperPercentile: t.Optional(
    t.Number({
      example: 99.5,
      description:
        'Upper winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, must be greater than winsorLowerPercentile.',
    }),
  ),
  winsorIncludeImputed: t.Optional(
    t.Boolean({
      example: false,
      description:
        "When true, the percentile bound calculation includes imputed zeros. Only meaningful when at least one bound is set and the metric includes units that didn't send events.",
    }),
  ),
  traceQuery: t.Optional(
    t.String({
      example: 'service.name = "checkout"',
      description: 'The trace query to use for the metric. Required for trace metrics.',
    }),
  ),
  traceValueLocation: t.Optional(
    t.String({
      example: 'duration',
      description:
        'The location in the trace to use for numeric values. Required for numeric trace metrics.',
    }),
  ),
  unitAggregationField: t.Optional(
    t.String({
      description:
        'The warehouse column to use for counting distinct values. Required when the unitAggregationType is count_distinct.',
    }),
  ),
  valueColumn: t.Optional(
    t.String({
      description:
        'For numeric warehouse-native metrics, the column holding the numeric value. Overrides the value column mapped on the data source.',
    }),
  ),
  denominator: t.Optional(DenominatorPostSchema),
})

export const MetricRepSchema = t.Object({
  experimentCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The number of experiments using this metric',
    }),
  ),
  metricGroupCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The number of metric groups using this metric',
    }),
  ),
  activeExperimentCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'The number of active experiments using this metric',
    }),
  ),
  activeGuardedRolloutCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The number of active guarded rollouts using this metric',
    }),
  ),
  _id: t.String({ example: '5902deadbeef667524a01290', description: 'The ID of this metric' }),
  _versionId: t.String({
    example: 'version-id-123abc',
    description: 'The version ID of the metric',
  }),
  _version: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'Version of the metric' }),
  ),
  key: t.String({
    example: 'metric-key-123abc',
    description: 'A unique key to reference the metric',
  }),
  name: t.String({ example: 'My metric', description: 'A human-friendly name for the metric' }),
  kind: t.UnionEnum(['pageview', 'click', 'custom', 'trace'], {
    example: 'custom',
    description: 'The kind of event the metric tracks',
    default: undefined,
  }),
  _attachedFlagCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The number of feature flags currently attached to this metric',
    }),
  ),
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      parent: { href: '/api/v2/metrics/my-project', type: 'application/json' },
      self: { href: '/api/v2/metrics/my-project/my-metric', type: 'application/json' },
    },
    description: 'The location and content type of related resources',
  }),
  _site: t.Optional(LinkSchema),
  _access: t.Optional(AccessSchema),
  tags: t.Array(t.String(), { example: [], description: 'Tags for the metric' }),
  _creationDate: UnixMillisSchema,
  lastModified: t.Optional(ModificationSchema),
  maintainerId: t.Optional(
    t.String({
      example: '569fdeadbeef1644facecafe',
      description: 'The ID of the member who maintains this metric',
    }),
  ),
  _maintainer: t.Optional(MemberSummarySchema),
  description: t.Optional(t.String({ description: 'Description of the metric' })),
  category: t.Optional(
    t.String({ example: 'Error monitoring', description: 'The category of the metric' }),
  ),
  isNumeric: t.Optional(
    t.Boolean({
      example: true,
      description:
        'For custom and trace metrics, whether to track numeric changes in value against a baseline (<code>true</code>) or to track a conversion when an end user takes an action (<code>false</code>).',
    }),
  ),
  successCriteria: t.Optional(
    t.UnionEnum(['HigherThanBaseline', 'LowerThanBaseline'], {
      description: 'For custom and trace metrics, the success criteria',
      default: undefined,
    }),
  ),
  unit: t.Optional(
    t.String({ description: 'For numeric custom and trace metrics, the unit of measure' }),
  ),
  eventKey: t.Optional(
    t.String({
      example: 'Order placed',
      description: 'For custom metrics, the event key to use in your code',
    }),
  ),
  randomizationUnits: t.Optional(
    t.Array(t.String(), {
      example: ['user'],
      description: 'Deprecated, use <code>analysisUnits</code> instead.',
      deprecated: true,
    }),
  ),
  analysisUnits: t.Optional(
    t.Array(t.String(), {
      example: ['user'],
      description: 'An array of analysis units allowed for this metric.',
    }),
  ),
  filters: t.Optional(FilterSchema),
  unitAggregationType: t.Optional(
    t.UnionEnum(['average', 'sum', 'count_distinct'], {
      example: 'average',
      description: 'The method by which multiple unit event values are aggregated',
      default: undefined,
    }),
  ),
  analysisType: t.Optional(
    t.UnionEnum(['mean', 'percentile'], {
      example: 'mean',
      description: 'The method for analyzing metric events',
      default: undefined,
    }),
  ),
  percentileValue: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 95,
      description:
        'The percentile for the analysis method. An integer denoting the target percentile between 0 and 100. Required when <code>analysisType</code> is <code>percentile</code>.',
    }),
  ),
  eventDefault: t.Optional(MetricEventDefaultRepSchema),
  dataSource: MetricDataSourceRefRepSchema,
  lastSeen: t.Optional(UnixMillisSchema),
  archived: t.Optional(t.Boolean({ description: 'Whether the metric version is archived' })),
  archivedAt: t.Optional(UnixMillisSchema),
  selector: t.Optional(t.String({ description: 'For click metrics, the CSS selectors' })),
  urls: t.Optional(UrlMatchersSchema),
  windowStartOffset: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        "Not yet implemented - The start of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
    }),
  ),
  windowEndOffset: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        "Not yet implemented - The end of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
    }),
  ),
  winsorLowerPercentile: t.Optional(
    t.Number({
      example: 1,
      description:
        'Lower winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, defines a two-sided clamp range. Otherwise lower-only winsorization.',
    }),
  ),
  winsorUpperPercentile: t.Optional(
    t.Number({
      example: 99.5,
      description:
        'Upper winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, must be greater than winsorLowerPercentile.',
    }),
  ),
  winsorIncludeImputed: t.Optional(
    t.Boolean({
      example: false,
      description:
        "When true, the percentile bound calculation includes imputed zeros. Only meaningful when at least one bound is set and the metric includes units that didn't send events.",
    }),
  ),
  traceQuery: t.Optional(
    t.String({
      example: 'service.name = "checkout"',
      description: 'For trace metrics, the trace query to use for the metric.',
    }),
  ),
  traceValueLocation: t.Optional(
    t.String({
      example: 'duration',
      description: 'For trace metrics, the location in the trace to use for numeric values.',
    }),
  ),
  unitAggregationField: t.Optional(
    t.String({ description: 'For count_distinct metrics, the column to count distinct values of' }),
  ),
  denominator: t.Optional(MetricDenominatorRepSchema),
  experiments: t.Optional(DependentExperimentListRepSchema),
  metricGroups: t.Optional(
    t.Array(DependentMetricGroupRepSchema, { description: 'Metric groups that use this metric' }),
  ),
  lastUsedInExperiment: t.Optional(DependentExperimentRepSchema),
  lastUsedInGuardedRollout: t.Optional(DependentReleasePhaseRepSchema),
  isActive: t.Optional(t.Boolean({ example: true, description: 'Whether the metric is active' })),
  _attachedFeatures: t.Optional(
    t.Array(FlagListingRepSchema, { description: 'Details on the flags attached to this metric' }),
  ),
})

export const MigrationSafetyIssueRepSchema = t.Object({
  causingRuleId: t.Optional(
    t.String({ description: 'The ID of the rule which caused this issue' }),
  ),
  affectedRuleIds: t.Optional(
    t.Array(t.String(), {
      description:
        'A list of the IDs of the rules which are affected by this issue. <code>fallthrough</code> is a sentinel value for the default rule.',
    }),
  ),
  issue: t.Optional(
    t.String({
      description:
        'A description of the issue that <code>causingRuleId</code> has caused for <code>affectedRuleIds</code>.',
    }),
  ),
  oldSystemAffected: t.Optional(
    t.Boolean({
      description:
        'Whether the changes caused by <code>causingRuleId</code> bring inconsistency to the old system',
    }),
  ),
})

export const MultiEnvironmentDependentFlagSchema = t.Object({
  name: t.Optional(t.String({ example: 'Example dependent flag', description: 'The flag name' })),
  key: t.String({ example: 'dependent-flag-key-123abc', description: 'The flag key' }),
  environments: t.Array(DependentFlagEnvironmentSchema, {
    description: 'A list of environments in which the dependent flag appears',
  }),
})

export const MultiEnvironmentDependentFlagsSchema = t.Object({
  items: t.Array(MultiEnvironmentDependentFlagSchema, {
    description: 'An array of dependent flags with their environment information',
  }),
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
  _site: LinkSchema,
})

export const NamingConventionSchema = t.Object({
  case: t.Optional(
    t.UnionEnum(['camelCase', 'upperCamelCase', 'snakeCase', 'kebabCase', 'constantCase'], {
      example: 'kebabCase',
      description: 'The casing convention to enforce for new flag keys in this project',
      default: undefined,
    }),
  ),
  prefix: t.Optional(
    t.String({
      example: 'enable-',
      description: 'The prefix to enforce for new flag keys in this project',
    }),
  ),
})

export const NewMemberFormSchema = t.Object({
  email: t.String({ example: 'sandy@acme.com', description: "The member's email" }),
  password: t.Optional(t.String({ example: '***', description: "The member's password" })),
  firstName: t.Optional(t.String({ example: 'Ariel', description: "The member's first name" })),
  lastName: t.Optional(t.String({ example: 'Flores', description: "The member's last name" })),
  role: t.Optional(
    t.UnionEnum(['reader', 'writer', 'admin', 'no_access'], {
      example: 'reader',
      description: "The member's initial role, if you are using a base role for the initial role",
      default: undefined,
    }),
  ),
  customRoles: t.Optional(
    t.Array(t.String(), {
      example: ['customRole1', 'launchdarkly-developer'],
      description:
        "An array of the member's initial roles, if you are using custom roles or preset roles provided by LaunchDarkly",
    }),
  ),
  teamKeys: t.Optional(
    t.Array(t.String(), {
      example: ['team-1', 'team-2'],
      description: "An array of the member's teams",
    }),
  ),
  roleAttributes: t.Optional(RoleAttributeMapSchema),
})

export const NewMemberFormListPostSchema = t.Array(NewMemberFormSchema)

export const NotFoundErrorRepSchema = t.Object({
  code: t.String({ example: 'not_found', description: 'Specific error code encountered' }),
  message: t.String({
    example: 'Invalid resource identifier',
    description: 'Description of the error',
  }),
})

export const PatchFailedErrorRepSchema = t.Object({
  code: t.String({ example: 'patch_failed', description: 'Specific error code encountered' }),
  message: t.String({
    example: 'Unprocessable entity. Could not apply patch.',
    description: 'Description of the error',
  }),
})

export const PatchWithCommentSchema = t.Object({
  patch: JSONPatchSchema,
  comment: t.Optional(t.String({ description: 'Optional comment' })),
})

export const PhaseSchema = t.Object({
  id: t.String({ example: '1234a56b7c89d012345e678f', description: 'The phase ID' }),
  audiences: AudiencesSchema,
  name: t.String({ example: 'Phase 1 - Testing', description: 'The release phase name' }),
  configuration: t.Optional(PhaseConfigurationSchema),
})

export const PhaseInfoSchema = t.Object({
  _id: t.String({ example: '1234a56b7c89d012345e678f', description: 'The phase ID' }),
  name: t.String({ example: 'Phase 1 - Testing', description: 'The release phase name' }),
  releaseCount: t.Integer({
    maximum: 9007199254740991,
    example: 2,
    description: 'The number of active releases in this phase',
  }),
})

export const PhaseStatusSchema = t.String()

export const PipelineReleaseAudienceSchema = t.Object({
  _id: t.String({ example: '1234a56b7c89d012345e678g', description: 'The audience ID' }),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
  environment: t.Optional(EnvironmentSummarySchema),
  name: t.String({ example: 'Phase 1 - Testing', description: 'The release phase name' }),
  configuration: t.Optional(AudienceConfigurationSchema),
  segmentKeys: t.Optional(
    t.Array(t.String(), { example: ['segment-key-123abc'], description: 'A list of segment keys' }),
  ),
  status: t.Optional(AudienceStatusSchema),
  _ruleIds: t.Optional(
    t.Array(t.String(), { description: 'The rules IDs added or updated by this audience' }),
  ),
})

export const PipelineReleasePhaseSchema = t.Object({
  _id: t.String({ example: '1234a56b7c89d012345e678f', description: 'The phase ID' }),
  _name: t.String({ example: 'Phase 1 - Testing', description: 'The release phase name' }),
  complete: t.Boolean({ example: true, description: 'Whether this phase is complete' }),
  _creationDate: UnixMillisSchema,
  _completionDate: t.Optional(UnixMillisSchema),
  _completedBy: t.Optional(CompletedBySchema),
  _audiences: t.Array(PipelineReleaseAudienceSchema, {
    description:
      'A logical grouping of one or more environments that share attributes for rolling out changes',
  }),
  status: t.Optional(PhaseStatusSchema),
  started: t.Optional(t.Boolean({ description: 'Whether or not this phase has started' })),
  _startedDate: t.Optional(UnixMillisSchema),
  configuration: t.Optional(PhaseConfigurationSchema),
})

export const PipelineReleaseSchema = t.Object({
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
  name: t.String({ example: 'Example release pipeline', description: 'The release pipeline name' }),
  releasePipelineKey: t.String({
    example: 'example-release-pipeline',
    description: 'The release pipeline key',
  }),
  releasePipelineDescription: t.String({
    example: 'Our release pipeline for typical testing and deployment',
    description: 'The release pipeline description',
  }),
  phases: t.Array(PipelineReleasePhaseSchema, {
    description: 'An ordered list of the release pipeline phases',
  }),
  _version: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'The release version',
  }),
  _releaseVariationId: t.Optional(
    t.String({
      description: 'The chosen release variation ID to use across all phases of a release',
    }),
  ),
  _canceledAt: t.Optional(UnixMillisSchema),
})

export const PipelineReleaseGuardianConfigurationInputSchema = t.Object({
  monitoringWindowMilliseconds: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 60000,
      description: 'The monitoring window in milliseconds',
    }),
  ),
  rolloutWeight: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 50, description: 'The rollout weight' }),
  ),
  rollbackOnRegression: t.Optional(
    t.Boolean({ example: true, description: 'Whether or not to rollback on regression' }),
  ),
  randomizationUnit: t.Optional(
    t.String({ example: 'user', description: 'The randomization unit for the measured rollout' }),
  ),
})

export const PipelineReleaseAudienceConfigInputSchema = t.Object({
  audienceId: t.Optional(t.String({ description: 'UUID of the audience.' })),
  releaseGuardianConfiguration: t.Optional(PipelineReleaseGuardianConfigurationInputSchema),
  notifyMemberIds: t.Optional(
    t.Array(t.String(), {
      example: ['1234a56b7c89d012345e678f'],
      description:
        'An array of member IDs. These members are notified to review the approval request.',
    }),
  ),
  notifyTeamKeys: t.Optional(
    t.Array(t.String(), {
      example: ['example-reviewer-team'],
      description:
        'An array of team keys. The members of these teams are notified to review the approval request.',
    }),
  ),
})

export const PipelineReleaseProgressionSchema = t.Object({
  _createdAt: UnixMillisSchema,
  _completedAt: t.Optional(UnixMillisSchema),
  flagKey: t.String({ example: 'flag-key-123abc', description: 'The flag key' }),
  activePhaseId: t.Optional(
    t.String({
      example: '1234a56b7c89d012345e678f',
      description: 'The ID of the currently active release phase',
    }),
  ),
  activePhaseStatus: t.Optional(PhaseStatusSchema),
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
})

export const PipelineReleaseProgressionCollectionSchema = t.Object({
  activeCount: t.Integer({
    maximum: 9007199254740991,
    example: 3,
    description: 'The number of active releases',
  }),
  completedCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'The number of completed releases',
  }),
  items: t.Array(PipelineReleaseProgressionSchema, {
    description: 'A list of details for each release, across all flags, for this release pipeline',
  }),
  phases: t.Array(PhaseInfoSchema, {
    description: 'A list of details for each phase, across all releases, for this release pipeline',
  }),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 8,
    description: 'The total number of releases for this release pipeline',
  }),
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
})

export const PostFlagScheduledChangesInputSchema = t.Object({
  comment: t.Optional(
    t.String({
      example: 'optional comment',
      description: 'Optional comment describing the scheduled changes',
    }),
  ),
  executionDate: UnixMillisSchema,
  instructions: InstructionsSchema,
})

export const ProjectPostSchema = t.Object({
  name: t.String({ example: 'My Project', description: 'A human-friendly name for the project.' }),
  key: t.String({
    example: 'project-key-123abc',
    description: 'A unique key used to reference the project in your code.',
  }),
  includeInSnippetByDefault: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Whether or not flags created in this project are made available to the client-side JavaScript SDK by default.',
    }),
  ),
  defaultClientSideAvailability: t.Optional(DefaultClientSideAvailabilityPostSchema),
  tags: t.Optional(t.Array(t.String(), { example: ['ops'], description: 'Tags for the project' })),
  environments: t.Optional(
    t.Array(EnvironmentPostSchema, {
      description:
        'Creates the provided environments for this project. If omitted default environments will be created instead.',
    }),
  ),
  namingConvention: t.Optional(NamingConventionSchema),
})

export const ProjectRepSchema = t.Object({
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      environments: { href: '/api/v2/projects/my-project/environments', type: 'application/json' },
      self: { href: '/api/v2/projects/my-project', type: 'application/json' },
    },
    description: 'The location and content type of related resources',
  }),
  _id: t.String({ example: '57be1db38b75bf0772d11383', description: 'The ID of this project' }),
  key: t.String({ example: 'project-key-123abc', description: 'The key of this project' }),
  includeInSnippetByDefault: t.Boolean({
    example: true,
    description:
      'Whether or not flags created in this project are made available to the client-side JavaScript SDK by default',
  }),
  defaultClientSideAvailability: t.Optional(ClientSideAvailabilitySchema),
  name: t.String({ example: 'My Project', description: 'A human-friendly name for the project' }),
  _access: t.Optional(AccessSchema),
  tags: t.Array(t.String(), { example: ['ops'], description: 'A list of tags for the project' }),
  defaultReleasePipelineKey: t.Optional(
    t.String({ description: 'The key of the default release pipeline for this project' }),
  ),
  environments: t.Array(EnvironmentSchema, {
    description: 'A list of environments for the project',
  }),
})

export const ProjectSummarySchema = t.Object({
  _id: t.String({ example: '57be1db38b75bf0772d11383', description: 'The ID of this project' }),
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      environments: {
        href: '/api/v2/projects/example-project/environments',
        type: 'application/json',
      },
      self: { href: '/api/v2/projects/example-project', type: 'application/json' },
    },
    description: 'The location and content type of related resources',
  }),
  key: t.String({ example: 'project-key-123abc', description: 'The project key' }),
  name: t.String({ example: 'Example project', description: 'The project name' }),
})

export const ProjectsSchema = t.Object({
  _links: t.Record(t.String(), LinkSchema, {
    example: { self: { href: '/api/v2/projects', type: 'application/json' } },
    description: 'A link to this resource.',
  }),
  items: t.Array(ProjectSchema, { description: 'List of projects.' }),
  totalCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const RandomizationUnitInputSchema = t.Object({
  randomizationUnit: t.String({
    example: 'user',
    description:
      'The unit of randomization. Must match the key of an existing context kind in this project.',
  }),
  default: t.Optional(
    t.Boolean({
      example: true,
      description:
        'If true, any experiment iterations created within this project will default to using this randomization unit. A project can only have one default randomization unit.',
    }),
  ),
  standardRandomizationUnit: t.Optional(
    t.String({
      example: 'user',
      description:
        '(deprecated) This field is deprecated and will be removed. Use randomizationUnit instead.',
    }),
  ),
})

export const RandomizationSettingsPutSchema = t.Object({
  randomizationUnits: t.Array(RandomizationUnitInputSchema, {
    description: 'An array of randomization units allowed for this project.',
  }),
})

export const RandomizationUnitRepSchema = t.Object({
  randomizationUnit: t.Optional(
    t.String({ example: 'user', description: 'The unit of randomization. Defaults to user.' }),
  ),
  default: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether this randomization unit is the default for experiments',
    }),
  ),
  _hidden: t.Optional(t.Boolean()),
  _displayName: t.Optional(
    t.String({
      example: 'User',
      description:
        'The display name for the randomization unit, displayed in the LaunchDarkly user interface.',
    }),
  ),
})

export const RandomizationSettingsRepSchema = t.Object({
  _projectId: t.Optional(
    t.String({ example: '12345abcde67890fghij', description: 'The project ID' }),
  ),
  _projectKey: t.Optional(
    t.String({ example: 'project-key-123abc', description: 'The project key' }),
  ),
  randomizationUnits: t.Optional(
    t.Array(RandomizationUnitRepSchema, {
      description: 'An array of the randomization units in this project',
    }),
  ),
  _creationDate: t.Optional(UnixMillisSchema),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
})

export const RateLimitedErrorRepSchema = t.Object({
  code: t.String({ example: 'rate_limited', description: 'Specific error code encountered' }),
  message: t.String({
    example: "You've exceeded the API rate limit. Try again later.",
    description: 'Description of the error',
  }),
})

export const RecentTriggerBodySchema = t.Object({
  timestamp: t.Optional(UnixMillisSchema),
  jsonBody: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      description:
        'The marshalled JSON request body for the incoming trigger webhook. If this is empty or contains invalid JSON, the timestamp is recorded but this field will be empty.',
    }),
  ),
})

export const RelayAutoConfigRepSchema = t.Object({
  _id: ObjectIdSchema,
  _creator: t.Optional(MemberSummarySchema),
  _access: t.Optional(AccessSchema),
  name: t.String({
    example: 'Relay Proxy Demo Config',
    description: 'A human-friendly name for the Relay Proxy configuration',
  }),
  policy: t.Array(StatementSchema, {
    description:
      'A description of what environments and projects the Relay Proxy should include or exclude',
  }),
  fullKey: t.Optional(t.String({ description: 'The Relay Proxy configuration key' })),
  displayKey: t.String({
    example: '7f30',
    description:
      'The last few characters of the Relay Proxy configuration key, displayed in the LaunchDarkly UI',
  }),
  creationDate: UnixMillisSchema,
  lastModified: UnixMillisSchema,
})

export const RelayAutoConfigCollectionRepSchema = t.Object({
  items: t.Array(RelayAutoConfigRepSchema, {
    description: 'An array of Relay Proxy configurations',
  }),
})

export const RelayAutoConfigPostSchema = t.Object({
  name: t.String({ description: 'A human-friendly name for the Relay Proxy configuration' }),
  policy: t.Array(StatementSchema, {
    description:
      'A description of what environments and projects the Relay Proxy should include or exclude. To learn more, read [Write an inline policy](https://launchdarkly.com/docs/sdk/relay-proxy/automatic-configuration#write-an-inline-policy).',
  }),
})

export const ReleasePipelineSchema = t.Object({
  createdAt: t.Date({
    example: '1684262711507',
    description: 'Timestamp of when the release pipeline was created',
  }),
  description: t.Optional(
    t.String({
      example: 'Standard pipeline to roll out to production',
      description: 'The release pipeline description',
    }),
  ),
  key: t.String({ example: 'standard-pipeline', description: 'The release pipeline key' }),
  name: t.String({ example: 'Standard Pipeline', description: 'The release pipeline name' }),
  phases: t.Array(PhaseSchema, {
    description:
      'An ordered list of the release pipeline phases. Each phase is a logical grouping of one or more environments that share attributes for rolling out changes.',
  }),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['example-tag'],
      description: "A list of the release pipeline's tags",
    }),
  ),
  _version: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The release pipeline version',
    }),
  ),
  _access: t.Optional(AccessSchema),
  isProjectDefault: t.Optional(
    t.Boolean({
      description: 'Whether this release pipeline is the default pipeline for the project',
    }),
  ),
  _isLegacy: t.Optional(
    t.Boolean({ example: true, description: 'Whether this release pipeline is a legacy pipeline' }),
  ),
})

export const ReleasePipelineCollectionSchema = t.Object({
  items: t.Array(ReleasePipelineSchema, { description: 'An array of release pipelines' }),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of release pipelines',
  }),
})

export const RepositoryRepSchema = t.Object({
  name: t.String({ example: 'LaunchDarkly-Docs', description: 'The repository name' }),
  sourceLink: t.Optional(
    t.String({
      example: 'https://github.com/launchdarkly/LaunchDarkly-Docs',
      description: 'A URL to access the repository',
    }),
  ),
  commitUrlTemplate: t.Optional(
    t.String({
      example: 'https://github.com/launchdarkly/LaunchDarkly-Docs/commit/${sha}',
      description: 'A template for constructing a valid URL to view the commit',
    }),
  ),
  hunkUrlTemplate: t.Optional(
    t.String({
      example:
        'https://github.com/launchdarkly/LaunchDarkly-Docs/blob/${sha}/${filePath}#L${lineNumber}',
      description: 'A template for constructing a valid URL to view the hunk',
    }),
  ),
  type: t.UnionEnum(['bitbucket', 'custom', 'github', 'gitlab'], {
    example: 'github',
    description: 'The type of repository',
    default: undefined,
  }),
  defaultBranch: t.String({ example: 'main', description: "The repository's default branch" }),
  enabled: t.Boolean({
    example: true,
    description: 'Whether or not a repository is enabled for code reference scanning',
  }),
  version: t.Integer({
    maximum: 9007199254740991,
    example: 3,
    description: "The version of the repository's saved information",
  }),
  branches: t.Optional(
    t.Array(BranchRepSchema, {
      description:
        "An array of the repository's branches that have been scanned for code references",
    }),
  ),
  _links: t.Record(t.String(), t.Unknown()),
  _access: t.Optional(AccessSchema),
})

export const RepositoryCollectionRepSchema = t.Object({
  _links: t.Record(t.String(), LinkSchema),
  items: t.Array(RepositoryRepSchema, { description: 'An array of repositories' }),
})

export const RootResponseSchema = t.Object({ links: t.Record(t.String(), LinkSchema) })

export const SdkListRepSchema = t.Object({
  _links: t.Record(t.String(), t.Unknown(), {
    description: 'The location and content type of related resources',
  }),
  sdks: t.Array(t.String(), {
    example: ['Android', 'Java', 'Node.js'],
    description: 'The list of SDK names',
  }),
})

export const SdkVersionDetailsRepSchema = t.Object({
  name: t.Optional(t.String()),
  version: t.Optional(t.String()),
  type: t.Optional(t.String()),
  projectId: t.Optional(t.String()),
  projectKey: t.Optional(t.String()),
  projectName: t.Optional(t.String()),
  environmentId: t.Optional(t.String()),
  environmentKey: t.Optional(t.String()),
  environmentName: t.Optional(t.String()),
  applicationId: t.Optional(t.String()),
  ldLatestVersion: t.Optional(t.String()),
  eolStatus: t.Optional(
    t.String({
      description:
        'The end of life (EOL) status of the SDK version. Possible values are: <br/>- <code>EolAllClear</code>: the SDK version is current<br/>- <code>EolNear</code>: the SDK version is approaching EOL<br/>- <code>EolPast</code>: the SDK version is past EOL<br/>- <code>MajorVersionAvailable</code>: a new major version is available but the current version is not near EOL<br/>- <code>EolUnknown</code>: the EOL status cannot be determined.',
    }),
  ),
  latestReleaseUrl: t.Optional(t.String()),
  connectionType: t.Optional(t.String()),
  relayVersion: t.Optional(t.String()),
  relayEolStatus: t.Optional(
    t.String({
      description:
        'The end of life status of the Relay Proxy version. Only present when the SDK connects through a Relay Proxy. Uses the same values as <code>eolStatus</code>.',
    }),
  ),
  relayLatestVersion: t.Optional(t.String()),
  relayLatestReleaseUrl: t.Optional(t.String()),
})

export const SdkVersionRepSchema = t.Object({
  sdk: t.String({ description: 'The SDK name, or "Unknown"' }),
  version: t.String({ description: 'The version number, or "Unknown"' }),
})

export const SdkVersionListRepSchema = t.Object({
  _links: t.Record(t.String(), t.Unknown(), {
    description: 'The location and content type of related resources',
  }),
  sdkVersions: t.Array(SdkVersionRepSchema, {
    example: [
      { sdk: 'Android', version: '3.1.2' },
      { sdk: 'Android', version: '3.1.5' },
      { sdk: 'C', version: '2.4.6' },
    ],
    description: 'The list of SDK names and versions',
  }),
})

export const SegmentBodySchema = t.Object({
  name: t.String({
    example: 'Example segment',
    description: 'A human-friendly name for the segment',
  }),
  key: t.String({
    example: 'segment-key-123abc',
    description: 'A unique key used to reference the segment',
  }),
  description: t.Optional(
    t.String({
      example: 'Bundle our sample customers together',
      description: "A description of the segment's purpose",
    }),
  ),
  tags: t.Optional(
    t.Array(t.String(), { example: ['testing'], description: 'Tags for the segment' }),
  ),
  unbounded: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Whether to create a standard segment (<code>false</code>) or a big segment (<code>true</code>). Standard segments include rule-based and smaller list-based segments. Big segments include larger list-based segments and synced segments. Only use a big segment if you need to add more than 15,000 individual targets.',
    }),
  ),
  unboundedContextKind: t.Optional(
    t.String({ example: 'device', description: 'For big segments, the targeted context kind.' }),
  ),
})

export const SegmentUserListSchema = t.Object({
  add: t.Optional(t.Array(t.String())),
  remove: t.Optional(t.Array(t.String())),
})

export const SegmentUserStateSchema = t.Object({
  included: t.Optional(SegmentUserListSchema),
  excluded: t.Optional(SegmentUserListSchema),
})

export const SeriesListRepSchema = t.Object({
  _links: t.Record(t.String(), t.Unknown(), {
    description: 'The location and content type of related resources',
  }),
  metadata: t.Array(SeriesMetadataRepSchema, { description: 'Metadata about each series' }),
  series: t.Array(SeriesTimeSliceRepSchema, {
    example: [{ '0': 11, '1': 15, time: 1677888000000 }],
    description:
      "An array of data points with timestamps. Each element of the array is an object with a 'time' field, whose value is the timestamp, and one or more key fields. If there are multiple key fields, they are labeled '0', '1', and so on, and are explained in the <code>metadata</code>.",
  }),
})

export const SeriesTimeSliceRepFloatSchema = t.Record(t.String(), t.Number({ format: 'double' }))

export const SeriesListRepFloatSchema = t.Object({
  _links: t.Record(t.String(), t.Unknown(), {
    description: 'The location and content type of related resources',
  }),
  metadata: t.Array(SeriesMetadataRepSchema, { description: 'Metadata about each series' }),
  series: t.Array(SeriesTimeSliceRepFloatSchema, {
    example: [{ '0': 11, '1': 15, time: 1677888000000 }],
    description:
      "An array of data points with timestamps. Each element of the array is an object with a 'time' field, whose value is the timestamp, and one or more key fields. If there are multiple key fields, they are labeled '0', '1', and so on, and are explained in the <code>metadata</code>.",
  }),
  projectedSeries: t.Optional(
    t.Array(SeriesTimeSliceRepFloatSchema, {
      example: [{ '0': 11, time: 1677888000000 }],
      description:
        "Cumulative projected usage by day for the full billing period, when available. Each element matches the structure of <code>series</code>: an object with a 'time' field and a '0' value field. The projected (non-actual) portion begins where the actual <code>series</code> ends.",
    }),
  ),
})

export const StatisticRepSchema = t.Object({
  name: t.String({ example: 'LaunchDarkly-Docs', description: 'The repository name' }),
  type: t.UnionEnum(['bitbucket', 'custom', 'github', 'gitlab'], {
    example: 'github',
    description: 'The type of repository',
    default: undefined,
  }),
  sourceLink: t.String({
    example: 'https://github.com/launchdarkly/LaunchDarkly-Docs',
    description: 'A URL to access the repository',
  }),
  defaultBranch: t.String({ example: 'main', description: "The repository's default branch" }),
  enabled: t.Boolean({
    example: true,
    description: 'Whether or not a repository is enabled for code reference scanning',
  }),
  version: t.Integer({
    maximum: 9007199254740991,
    example: 3,
    description: "The version of the repository's saved information",
  }),
  hunkCount: t.Integer({
    maximum: 9007199254740991,
    description: 'The number of code reference hunks in which the flag appears in this repository',
  }),
  fileCount: t.Integer({
    maximum: 9007199254740991,
    description: 'The number of files in which the flag appears in this repository',
  }),
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
  latestCommitTime: t.Optional(UnixMillisSchema),
})

export const StatisticCollectionRepSchema = t.Object({
  flags: t.Record(t.String(), t.Array(StatisticRepSchema), {
    description:
      'A map of flag keys to a list of code reference statistics for each code repository in which the flag key appears',
  }),
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
})

export const StatisticsRootSchema = t.Object({
  projects: t.Optional(
    t.Array(LinkSchema, {
      example: [
        {
          href: '/api/v2/code-refs/statistics/example-project-with-code-refs',
          type: 'application/json',
        },
      ],
      description: 'The location and content type of all projects that have code references',
    }),
  ),
  self: t.Optional(LinkSchema),
})

export const StatusConflictErrorRepSchema = t.Object({
  code: t.String({
    example: 'optimistic_locking_error',
    description: 'Specific error code encountered',
  }),
  message: t.String({
    example: 'Conflict. Optimistic lock error. Try again later.',
    description: 'Description of the error',
  }),
})

export const StatusServiceUnavailableSchema = t.Object({
  code: t.String({
    example: 'service_unavailable',
    description: 'Specific error code encountered',
  }),
  message: t.String({
    example: 'Requested service unavailable',
    description: 'Description of the error',
  }),
})

export const TeamProjectsSchema = t.Object({
  totalCount: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  items: t.Optional(
    t.Array(ProjectSummarySchema, {
      example: [
        {
          _links: {
            environments: {
              href: '/api/v2/projects/example-project/environments',
              type: 'application/json',
            },
            self: { href: '/api/v2/projects/example-project', type: 'application/json' },
          },
          key: 'project-key-123abc',
          name: 'Example project',
        },
      ],
      description:
        'Details on each project where team members have write privileges on at least one resource type (e.g. flags)',
    }),
  ),
})

export const TeamCustomRoleSchema = t.Object({
  key: t.Optional(
    t.String({ example: 'role-key-123abc', description: 'The key of the custom role' }),
  ),
  name: t.Optional(
    t.String({ example: 'Example role', description: 'The name of the custom role' }),
  ),
  projects: t.Optional(TeamProjectsSchema),
  appliedOn: t.Optional(UnixMillisSchema),
})

export const TeamCustomRolesSchema = t.Object({
  totalCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The number of custom roles assigned to this team',
    }),
  ),
  items: t.Optional(
    t.Array(TeamCustomRoleSchema, {
      description: 'An array of the custom roles that have been assigned to this team',
    }),
  ),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      example: {
        self: { href: '/api/v2/teams/example-team/roles?limit=25', type: 'application/json' },
      },
      description: 'The location and content type of related resources',
    }),
  ),
})

export const TeamMembersSchema = t.Object({
  totalCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 15,
      description: 'The total count of members that belong to the team',
    }),
  ),
})

export const TeamMaintainersSchema = t.Object({
  totalCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The number of maintainers of the team',
    }),
  ),
  items: t.Optional(
    t.Array(MemberSummarySchema, {
      example: [
        {
          _id: '569f183514f4432160000007',
          _links: {
            self: { href: '/api/v2/members/569f183514f4432160000007', type: 'application/json' },
          },
          email: 'ariel@acme.com',
          firstName: 'Ariel',
          lastName: 'Flores',
          role: 'reader',
        },
      ],
      description: 'Details on the members that have been assigned as maintainers of the team',
    }),
  ),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      example: {
        self: { href: '/api/v2/teams/example-team/maintainers?limit=20', type: 'application/json' },
      },
      description: 'The location and content type of related resources',
    }),
  ),
})

export const TeamSchema = t.Object({
  description: t.Optional(
    t.String({ example: 'Description for this team.', description: 'A description of the team' }),
  ),
  key: t.Optional(t.String({ example: 'team-key-123abc', description: 'The team key' })),
  name: t.Optional(
    t.String({ example: 'Example team', description: 'A human-friendly name for the team' }),
  ),
  _access: t.Optional(AccessSchema),
  _creationDate: t.Optional(UnixMillisSchema),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      example: {
        parent: { href: '/api/v2/teams', type: 'application/json' },
        roles: { href: '/api/v2/teams/example-team/roles', type: 'application/json' },
        self: { href: '/api/v2/teams/example-team', type: 'application/json' },
      },
      description: 'The location and content type of related resources',
    }),
  ),
  _lastModified: t.Optional(UnixMillisSchema),
  _version: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 3, description: 'The team version' }),
  ),
  _idpSynced: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Whether the team has been synced with an external identity provider (IdP). Team sync is available to customers on an Enterprise plan.',
    }),
  ),
  roleAttributes: t.Optional(RoleAttributeMapSchema),
  roles: t.Optional(TeamCustomRolesSchema),
  members: t.Optional(TeamMembersSchema),
  projects: t.Optional(TeamProjectsSchema),
  maintainers: t.Optional(TeamMaintainersSchema),
})

export const TeamImportsRepSchema = t.Object({
  items: t.Optional(
    t.Array(MemberImportItemSchema, {
      description: 'An array of details about the members requested to be added to this team',
    }),
  ),
})

export const TeamsSchema = t.Object({
  items: t.Array(TeamSchema, { description: 'An array of teams' }),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      example: {
        self: {
          href: '/api/v2/teams?expand=maintainers%2Cmembers%2Croles%2Cprojects&limit=20',
          type: 'application/json',
        },
      },
      description: 'The location and content type of related resources',
    }),
  ),
  totalCount: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'The number of teams' }),
  ),
})

export const TokenSchema = t.Object({
  _id: ObjectIdSchema,
  ownerId: ObjectIdSchema,
  memberId: ObjectIdSchema,
  _member: t.Optional(MemberSummarySchema),
  name: t.Optional(
    t.String({
      example: 'Example reader token',
      description: 'A human-friendly name for the access token',
    }),
  ),
  description: t.Optional(
    t.String({
      example: 'A reader token used in testing and examples',
      description: 'A description for the access token',
    }),
  ),
  creationDate: UnixMillisSchema,
  lastModified: UnixMillisSchema,
  customRoleIds: t.Optional(
    t.Array(ObjectIdSchema, {
      example: [],
      description: 'A list of custom role IDs to use as access limits for the access token',
    }),
  ),
  inlineRole: t.Optional(
    t.Array(StatementSchema, {
      example: [],
      description:
        'An array of policy statements, with three attributes: effect, resources, actions. May be used in place of a role.',
    }),
  ),
  role: t.Optional(t.String({ example: 'reader', description: 'Base role for the token' })),
  token: t.Optional(
    t.String({
      example: '1234',
      description:
        'The token value. When creating or resetting, contains the entire token value. Otherwise, contains the last four characters.',
    }),
  ),
  serviceToken: t.Optional(
    t.Boolean({
      example: false,
      description: 'Whether this is a service token or a personal token',
    }),
  ),
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      parent: { href: '/api/v2/tokens', type: 'application/json' },
      self: { href: '/api/v2/tokens/61095542756dba551110ae21', type: 'application/json' },
    },
    description: 'The location and content type of related resources',
  }),
  defaultApiVersion: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 20240415,
      description: 'The default API version for this token',
    }),
  ),
  lastUsed: t.Optional(UnixMillisSchema),
  expiry: t.Optional(UnixMillisSchema),
})

export const TokensSchema = t.Object({
  items: t.Optional(t.Array(TokenSchema, { description: 'An array of access tokens' })),
  _links: t.Optional(t.Record(t.String(), LinkSchema)),
  totalCount: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The number of access tokens returned' }),
  ),
})

export const TriggerWorkflowRepSchema = t.Object({
  _id: t.Optional(FeatureWorkflowIdSchema),
  _version: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'The flag trigger version' }),
  ),
  _creationDate: t.Optional(UnixMillisSchema),
  _maintainerId: t.Optional(
    t.String({
      example: '12ab3c45de678910abc12345',
      description: 'The ID of the flag trigger maintainer',
    }),
  ),
  _maintainer: t.Optional(MemberSummarySchema),
  enabled: t.Optional(
    t.Boolean({ example: true, description: 'Whether the flag trigger is currently enabled' }),
  ),
  _status: t.Optional(
    t.UnionEnum(['active', 'inactive', 'failed'], {
      example: 'active',
      description: 'The trigger state: active, inactive, or failed',
      default: undefined,
    }),
  ),
  _lastFailedAt: t.Optional(UnixMillisSchema),
  _integrationKey: t.Optional(
    t.String({
      example: 'generic-trigger',
      description: 'The unique identifier of the integration for your trigger',
    }),
  ),
  instructions: t.Optional(InstructionsSchema),
  _lastTriggeredAt: t.Optional(UnixMillisSchema),
  _recentTriggerBodies: t.Optional(
    t.Array(RecentTriggerBodySchema, { description: 'Details on recent flag trigger requests.' }),
  ),
  _triggerCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 3,
      description: 'Number of times the trigger has been executed',
    }),
  ),
  triggerURL: t.Optional(t.String({ description: 'The unguessable URL for this flag trigger' })),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
})

export const TriggerWorkflowCollectionRepSchema = t.Object({
  items: t.Optional(
    t.Array(TriggerWorkflowRepSchema, { description: 'An array of flag triggers' }),
  ),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
})

export const UnauthorizedErrorRepSchema = t.Object({
  code: t.String({ example: 'unauthorized', description: 'Specific error code encountered' }),
  message: t.String({ example: 'Invalid access token', description: 'Description of the error' }),
})

export const UpdatePhaseStatusInputSchema = t.Object({
  status: t.Optional(PhaseStatusSchema),
  audiences: t.Optional(
    t.Array(PipelineReleaseAudienceConfigInputSchema, {
      description: 'Extra configuration for audiences required upon phase initialization.',
    }),
  ),
})

export const UpdateReleasePipelineInputSchema = t.Object({
  description: t.Optional(
    t.String({
      example: 'Standard pipeline to roll out to production',
      description: 'The release pipeline description',
    }),
  ),
  name: t.String({ example: 'Standard Pipeline', description: 'The name of the release pipeline' }),
  phases: t.Array(CreatePhaseInputSchema, {
    description:
      'A logical grouping of one or more environments that share attributes for rolling out changes',
  }),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['example-tag'],
      description: 'A list of tags for this release pipeline',
    }),
  ),
})

export const UpsertContextKindPayloadSchema = t.Object({
  name: t.String({ example: 'organization', description: 'The context kind name' }),
  description: t.Optional(
    t.String({
      example: 'An example context kind for organizations',
      description: 'The context kind description',
    }),
  ),
  hideInTargeting: t.Optional(t.Boolean({ example: false, description: 'Alias for archived.' })),
  archived: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Whether the context kind is archived. Archived context kinds are unavailable for targeting.',
    }),
  ),
  version: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'The context kind version. If not specified when the context kind is created, defaults to 1.',
    }),
  ),
})

export const UpsertFlagDefaultsPayloadSchema = t.Object({
  tags: t.Array(t.String(), {
    example: ['tag-1', 'tag-2'],
    description: 'A list of default tags for each flag',
  }),
  temporary: t.Boolean({
    example: true,
    description: 'Whether the flag should be temporary by default',
  }),
  booleanDefaults: BooleanFlagDefaultsSchema,
  defaultClientSideAvailability: DefaultClientSideAvailabilitySchema,
})

export const UpsertResponseRepSchema = t.Object({
  status: t.Optional(
    t.String({ example: 'success', description: 'The status of the create or update operation' }),
  ),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
})

export const UserSchema = t.Object({
  key: t.Optional(
    t.String({
      example: 'user-key-123abc',
      description: 'The user key. This is the only mandatory user attribute.',
    }),
  ),
  secondary: t.Optional(
    t.String({
      example: '2398127',
      description:
        'If provided, used with the user key to generate a variation in percentage rollouts',
    }),
  ),
  ip: t.Optional(t.String({ example: '10.10.10.10', description: "The user's IP address" })),
  country: t.Optional(t.String({ example: 'United States', description: "The user's country" })),
  email: t.Optional(t.String({ example: 'sandy@example.com', description: "The user's email" })),
  firstName: t.Optional(t.String({ example: 'Sandy', description: "The user's first name" })),
  lastName: t.Optional(t.String({ example: 'Smith', description: "The user's last name" })),
  avatar: t.Optional(
    t.String({
      example: 'http://example.com/avatar.png',
      description: 'An absolute URL to an avatar image.',
    }),
  ),
  name: t.Optional(t.String({ example: 'Sandy Smith', description: "The user's full name" })),
  anonymous: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Whether the user is anonymous. If true, this user does not appear on the Contexts list in the LaunchDarkly user interface.',
    }),
  ),
  custom: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      description:
        'Any other custom attributes for this user. Custom attributes contain any other user data that you would like to use to conditionally target your users.',
    }),
  ),
  privateAttrs: t.Optional(
    t.Array(t.String(), {
      description:
        "A list of attribute names that are marked as private. You can use these attributes in targeting rules and segments. If you are using a server-side SDK, the SDK will not send the private attribute back to LaunchDarkly. If you are using a client-side SDK, the SDK will send the private attribute back to LaunchDarkly for evaluation. However, the SDK won't send the attribute to LaunchDarkly in events data, LaunchDarkly won't store the private attribute, and the private attribute will not appear on the Contexts list.",
    }),
  ),
})

export const UserFlagSettingSchema = t.Object({
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      'sort.order': {
        href: '/api/v2/users/lacuna/production/Abbie_Braun/flags/sort.order',
        type: 'application/json',
      },
    },
    description: 'The location and content type of related resources.',
  }),
  _value: t.Unknown(),
  setting: t.Unknown(),
  reason: t.Optional(EvaluationReasonSchema),
})

export const UserFlagSettingsSchema = t.Object({
  items: t.Record(t.String(), UserFlagSettingSchema, {
    example: {
      'alternate.page': {
        _links: {
          self: {
            href: '/api/v2/users/lacuna/production/Abbie_Braun/flags/alternate.page',
            type: 'application/json',
          },
        },
        _value: false,
        setting: null,
      },
      'sort.order': {
        _links: {
          self: {
            href: '/api/v2/users/lacuna/production/Abbie_Braun/flags/sort.order',
            type: 'application/json',
          },
        },
        _value: true,
        setting: null,
      },
    },
    description: 'An array of flag settings for the user',
  }),
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      self: { href: '/api/v2/users/lacuna/production/Abbie_Braun/flags', type: 'application/json' },
    },
    description: 'The location and content type of related resources',
  }),
})

export const UserRecordSchema = t.Object({
  lastPing: t.Optional(
    t.Date({
      example: '2022-06-28T23:21:29.176609596Z',
      description: 'Timestamp of the last time this user was seen',
    }),
  ),
  environmentId: t.Optional(ObjectIdSchema),
  ownerId: t.Optional(ObjectIdSchema),
  user: t.Optional(UserSchema),
  sortValue: t.Optional(t.Unknown()),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      example: {
        parent: { href: '/api/v2/users/my-project/my-environment', type: 'application/json' },
        self: { href: '/api/v2/users/my-project/my-environment/my-user', type: 'application/json' },
        settings: {
          href: '/api/v2/users/my-project/my-environment/my-user/flags',
          type: 'text/html',
        },
        site: { href: '/my-project/my-environment/users/my-user', type: 'text/html' },
      },
      description: 'The location and content type of related resources',
    }),
  ),
  _access: t.Optional(AccessSchema),
})

export const UserSegmentsSchema = t.Object({
  items: t.Array(UserSegmentSchema, { description: 'An array of segments' }),
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
  totalCount: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The total number of segments' }),
  ),
})

export const UsersSchema = t.Object({
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      example: {
        next: {
          href: '/api/v2/user-search/my-project/my-environment?after=1647993600000&limit=20&searchAfter=my-user&sort=userKey',
          type: 'application/json',
        },
        self: {
          href: '/api/v2/user-search/my-project/my-environment?after=1647993600000&limit=20&sort=userKey',
          type: 'application/json',
        },
      },
      description: 'The location and content type of related resources',
    }),
  ),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 245,
    description: 'The total number of users in the environment',
  }),
  items: t.Array(UserRecordSchema, { description: 'Details on the users' }),
})

export const UsersRepSchema = t.Object({
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      example: {
        next: {
          href: '/api/v2/users/my-project/my-environment?after=1647993600000&limit=20&searchAfter=my-user',
          type: 'application/json',
        },
        self: {
          href: '/api/v2/users/my-project/my-environment?after=1647993600000&limit=20',
          type: 'application/json',
        },
      },
      description: 'The location and content type of related resources',
    }),
  ),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 245,
    description: 'The total number of users in the environment',
  }),
  items: t.Array(UserRecordSchema, { description: 'Details on the users' }),
})

export const ValuePutSchema = t.Object({
  setting: t.Optional(t.Unknown()),
  comment: t.Optional(
    t.String({
      example: 'make sure this context experiences a specific variation',
      description: 'Optional comment describing the change',
    }),
  ),
})

export const VersionsRepSchema = t.Object({
  validVersions: t.Array(DateVersionSchema, {
    description:
      'A list of all valid API versions. To learn more about our versioning, read [Versioning](https://launchdarkly.com/docs/api#versioning).',
  }),
  latestVersion: DateVersionSchema,
  currentVersion: DateVersionSchema,
  beta: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Whether the version of the API currently is use is a beta version. This is always <code>true</code> if you add the <code>LD-API-Version: beta</code> header to your request.',
    }),
  ),
})

export const WarehouseDestinationSetupScriptRepSchema = t.Object({
  script: t.Optional(
    t.String({ description: 'The SQL setup script to run in your data warehouse' }),
  ),
  publicKey: t.Optional(
    t.String({
      description: 'The RSA public key (Snowflake only) to store as the destination public_key',
    }),
  ),
  publicKeyPkcs8: t.Optional(
    t.String({ description: 'The PKCS8 RSA public key (Snowflake only)' }),
  ),
  redshiftIAMPermissionsPolicy: t.Optional(
    t.String({
      description:
        'For Redshift, present only when clusterIdentifier, clusterRegion, and clusterAwsAccountId are supplied in the request body.',
    }),
  ),
  redshiftIAMTrustPolicy: t.Optional(
    t.String({
      description:
        'For Redshift, present only when clusterIdentifier, clusterRegion, and clusterAwsAccountId are supplied in the request body.',
    }),
  ),
  s3BucketName: t.Optional(
    t.String({
      description:
        'The S3 staging bucket name (ClickHouse and Redshift). For Redshift this is the name chosen for setup, a previously saved name, or an auto-generated default.',
    }),
  ),
})

export const WebhookSchema = t.Object({
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
  _id: t.String({ example: '57be1db38b75bf0772d11384', description: 'The ID of this webhook' }),
  name: t.Optional(
    t.String({ example: 'Example hook', description: 'A human-readable name for this webhook' }),
  ),
  url: t.String({
    example: 'http://www.example.com',
    description: 'The URL to which LaunchDarkly sends an HTTP POST payload for this webhook',
  }),
  secret: t.Optional(t.String({ example: 'frobozz', description: 'The secret for this webhook' })),
  hasBearerToken: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether this webhook sends a bearer token. The token itself is never returned.',
    }),
  ),
  statements: t.Optional(
    t.Array(StatementSchema, {
      description:
        'Represents a Custom role policy, defining a resource kinds filter the webhook responds to.',
    }),
  ),
  on: t.Boolean({ example: true, description: 'Whether or not this webhook is enabled' }),
  tags: t.Array(t.String(), {
    example: ['examples'],
    description: 'List of tags for this webhook',
  }),
  _access: t.Optional(AccessSchema),
})

export const WebhooksSchema = t.Object({
  _links: t.Record(t.String(), LinkSchema, {
    description: 'The location and content type of related resources',
  }),
  items: t.Array(WebhookSchema, { description: 'An array of webhooks' }),
})

export const WorkflowTemplateOutputSchema = t.Object({
  _id: t.String(),
  _key: t.String(),
  name: t.Optional(t.String()),
  _creationDate: UnixMillisSchema,
  _ownerId: t.String(),
  _maintainerId: t.String(),
  _links: t.Record(t.String(), LinkSchema),
  description: t.Optional(t.String()),
  stages: t.Optional(t.Array(StageOutputSchema)),
})

export const WorkflowTemplatesListingOutputRepSchema = t.Object({
  items: t.Array(WorkflowTemplateOutputSchema),
})

export const ApprovalRequestPatchInputSchema = t.Object({
  comment: t.Optional(
    t.String({
      example: 'Update targeting to serve true to beta testers',
      description: 'Optional comment describing the update',
    }),
  ),
  instructions: InstructionsSchema,
})

export const CompleteSetupPostBodySchema = t.Object({ publicKey: t.Optional(t.String()) })

export const SourceFlagSchema = t.Object({
  key: t.String({
    example: 'environment-key-123abc',
    description: 'The environment key for the source environment',
  }),
  version: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The version of the source flag from which to copy',
    }),
  ),
})

export const CreateCopyFlagConfigApprovalRequestRequestSchema = t.Object({
  comment: t.Optional(
    t.String({
      example: 'optional comment',
      description: 'Optional comment describing the approval request',
    }),
  ),
  description: t.String({
    example: 'copy flag settings to another environment',
    description: 'A brief description of your changes',
  }),
  notifyMemberIds: t.Optional(
    t.Array(t.String(), {
      example: ['1234a56b7c89d012345e678f'],
      description:
        'An array of member IDs. These members are notified to review the approval request.',
    }),
  ),
  notifyTeamKeys: t.Optional(
    t.Array(t.String(), {
      example: ['example-reviewer-team'],
      description:
        'An array of team keys. The members of these teams are notified to review the approval request.',
    }),
  ),
  source: SourceFlagSchema,
  includedActions: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'updateOn',
          'updateFallthrough',
          'updateOffVariation',
          'updateRules',
          'updateTargets',
          'updatePrerequisites',
        ],
        { default: undefined },
      ),
      {
        example: ['updateOn'],
        description:
          'Optional list of the flag changes to copy from the source environment to the target environment. You may include either <code>includedActions</code> or <code>excludedActions</code>, but not both. If neither are included, then all flag changes will be copied.',
      },
    ),
  ),
  excludedActions: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'updateOn',
          'updateFallthrough',
          'updateOffVariation',
          'updateRules',
          'updateTargets',
          'updatePrerequisites',
        ],
        { default: undefined },
      ),
      {
        example: ['updateOn'],
        description:
          'Optional list of the flag changes NOT to copy from the source environment to the target environment. You may include either <code>includedActions</code> or <code>excludedActions</code>, but not both. If neither are included, then all flag changes will be copied.',
      },
    ),
  ),
})

export const CreateFlagConfigApprovalRequestRequestSchema = t.Object({
  comment: t.Optional(
    t.String({
      example: 'optional comment',
      description: 'Optional comment describing the approval request',
    }),
  ),
  description: t.String({
    example: 'Requesting to update targeting',
    description: "A brief description of the changes you're requesting",
  }),
  instructions: InstructionsSchema,
  notifyMemberIds: t.Optional(
    t.Array(t.String(), {
      example: ['1234a56b7c89d012345e678f'],
      description:
        'An array of member IDs. These members are notified to review the approval request.',
    }),
  ),
  notifyTeamKeys: t.Optional(
    t.Array(t.String(), {
      example: ['example-reviewer-team'],
      description:
        'An array of team keys. The members of these teams are notified to review the approval request.',
    }),
  ),
  executionDate: t.Optional(UnixMillisSchema),
  operatingOnId: t.Optional(
    t.String({
      example: '6297ed79dee7dc14e1f9a80c',
      description:
        'The ID of a scheduled change. Include this if your <code>instructions</code> include editing or deleting a scheduled change.',
    }),
  ),
  integrationConfig: t.Optional(FormVariableConfigSchema),
})

export const FlagDefaultsRepSchema = t.Object({
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
  key: t.Optional(t.String({ description: 'A unique key for the flag default' })),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['tag-1', 'tag-2'],
      description: 'A list of default tags for each flag',
    }),
  ),
  temporary: t.Optional(
    t.Boolean({ example: true, description: 'Whether the flag should be temporary by default' }),
  ),
  defaultClientSideAvailability: t.Optional(ClientSideAvailabilitySchema),
  booleanDefaults: t.Optional(BooleanDefaultsSchema),
})

export const FlagLinkPostSchema = t.Object({
  key: t.Optional(t.String({ example: 'flag-link-key-123abc', description: 'The flag link key' })),
  integrationKey: t.Optional(
    t.String({
      description:
        'The integration key for an integration whose <code>manifest.json</code> includes the <code>flagLink</code> capability, if this is a flag link for an existing integration. Do not include for URL flag links.',
    }),
  ),
  timestamp: t.Optional(UnixMillisSchema),
  deepLink: t.Optional(
    t.String({
      example: 'https://example.com/archives/123123123',
      description: 'The URL for the external resource you are linking the flag to',
    }),
  ),
  title: t.Optional(
    t.String({ example: 'Example link title', description: 'The title of the flag link' }),
  ),
  description: t.Optional(
    t.String({
      example: 'Example link description',
      description: 'The description of the flag link',
    }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        "The metadata required by this integration in order to create a flag link, if this is a flag link for an existing integration. Defined in the integration's <code>manifest.json</code> file under <code>flagLink</code>.",
    }),
  ),
})

export const FlagSempatchSchema = t.Object({
  instructions: InstructionsSchema,
  comment: t.Optional(t.String()),
})

export const InstructionUserRequestSchema = t.Object({
  kind: t.UnionEnum(
    ['addExpireUserTargetDate', 'updateExpireUserTargetDate', 'removeExpireUserTargetDate'],
    {
      example: 'addExpireUserTargetDate',
      description:
        'The type of change to make to the removal date for this user from individual targeting for this flag.',
      default: undefined,
    },
  ),
  flagKey: t.String({ example: 'sample-flag-key', description: 'The flag key' }),
  variationId: t.String({
    example: 'ce12d345-a1b2-4fb5-a123-ab123d4d5f5d',
    description: 'ID of a variation on the flag',
  }),
  value: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1653469200000,
      description:
        'The time, in Unix milliseconds, when LaunchDarkly should remove the user from individual targeting for this flag. Required if <code>kind</code> is <code>addExpireUserTargetDate</code> or <code>updateExpireUserTargetDate</code>.',
    }),
  ),
  version: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        "The version of the expiring user target to update. Optional and only used if <code>kind</code> is <code>updateExpireUserTargetDate</code>. If included, update will fail if version doesn't match current version of the expiring user target.",
    }),
  ),
})

export const IpListSchema = t.Object({
  addresses: t.Array(t.String(), {
    example: ['104.156.80.0/20', '151.101.0.0/16'],
    description: 'A list of IP addresses used by the LaunchDarkly service',
  }),
  outboundAddresses: t.Array(t.String(), {
    example: ['52.21.152.96/32'],
    description: 'A list of the IP addresses outgoing webhook notifications use',
  }),
})

export const MembersPatchInputSchema = t.Object({
  comment: t.Optional(
    t.String({
      example: 'Optional comment about the update',
      description: 'Optional comment describing the update',
    }),
  ),
  instructions: InstructionsSchema,
})

export const OauthClientPostSchema = t.Object({
  name: t.Optional(
    t.String({ description: 'The name of your new LaunchDarkly OAuth 2.0 client.' }),
  ),
  redirectUri: t.Optional(
    t.String({
      description:
        'The redirect URI for your new OAuth 2.0 application. This should be an absolute URL conforming with the standard HTTPS protocol.',
    }),
  ),
  description: t.Optional(t.String({ description: 'Description of your OAuth 2.0 client.' })),
})

export const PatchFlagsRequestSchema = t.Object({
  comment: t.Optional(
    t.String({
      example: 'optional comment',
      description: 'Optional comment describing the change',
    }),
  ),
  instructions: t.Array(InstructionSchema, {
    example: [
      {
        kind: 'addExpireUserTargetDate',
        userKey: 'sandy',
        value: 1686412800000,
        variationId: 'ce12d345-a1b2-4fb5-a123-ab123d4d5f5d',
      },
    ],
    description: 'The instructions to perform when updating',
  }),
})

export const PatchSegmentExpiringTargetInstructionSchema = t.Object({
  kind: t.UnionEnum(['addExpiringTarget', 'updateExpiringTarget', 'removeExpiringTarget'], {
    example: 'addExpiringTarget',
    description: "The type of change to make to the context's removal date from this segment",
    default: undefined,
  }),
  contextKey: t.String({ description: 'A unique key used to represent the context' }),
  contextKind: t.String({ example: 'user', description: 'The kind of context' }),
  targetType: t.UnionEnum(['included', 'excluded'], {
    description: "The segment's target type",
    default: undefined,
  }),
  value: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1653469200000,
      description:
        'The time, in Unix milliseconds, when the context should be removed from this segment. Required if <code>kind</code> is <code>addExpiringTarget</code> or <code>updateExpiringTarget</code>.',
    }),
  ),
  version: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        "The version of the expiring target to update. Optional and only used if <code>kind</code> is <code>updateExpiringTarget</code>. If included, update will fail if version doesn't match current version of the expiring target.",
    }),
  ),
})

export const PatchSegmentExpiringTargetInputRepSchema = t.Object({
  comment: t.Optional(
    t.String({ example: 'optional comment', description: 'Optional description of changes' }),
  ),
  instructions: t.Array(PatchSegmentExpiringTargetInstructionSchema, {
    example: [
      {
        contextKey: 'user@email.com',
        contextKind: 'user',
        kind: 'updateExpiringTarget',
        targetType: 'included',
        value: 1587582000000,
        version: 0,
      },
    ],
    description: 'Semantic patch instructions for the desired changes to the resource',
  }),
})

export const PatchSegmentInstructionSchema = t.Object({
  kind: t.UnionEnum(
    ['addExpireUserTargetDate', 'updateExpireUserTargetDate', 'removeExpireUserTargetDate'],
    {
      example: 'addExpireUserTargetDate',
      description: "The type of change to make to the user's removal date from this segment",
      default: undefined,
    },
  ),
  userKey: t.String({ description: 'A unique key used to represent the user' }),
  targetType: t.UnionEnum(['included', 'excluded'], {
    description: "The segment's target type",
    default: undefined,
  }),
  value: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1653469200000,
      description:
        'The time, in Unix milliseconds, when the user should be removed from this segment. Required if <code>kind</code> is <code>addExpireUserTargetDate</code> or <code>updateExpireUserTargetDate</code>.',
    }),
  ),
  version: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'The version of the segment to update. Required if <code>kind</code> is <code>updateExpireUserTargetDate</code>.',
    }),
  ),
})

export const PatchSegmentRequestSchema = t.Object({
  comment: t.Optional(
    t.String({ example: 'optional comment', description: 'Optional description of changes' }),
  ),
  instructions: t.Array(PatchSegmentInstructionSchema, {
    example: [
      {
        kind: 'updateExpireUserTargetDate',
        targetType: 'included',
        userKey: 'user-key-123abc',
        value: 1587582000000,
        version: 0,
      },
    ],
    description: 'Semantic patch instructions for the desired changes to the resource',
  }),
})

export const PatchUsersRequestSchema = t.Object({
  comment: t.Optional(
    t.String({
      example: 'optional comment',
      description: 'Optional comment describing the change',
    }),
  ),
  instructions: t.Array(InstructionUserRequestSchema, {
    description: 'The instructions to perform when updating',
  }),
})

export const PermissionGrantInputSchema = t.Object({
  actionSet: t.Optional(
    t.Literal('maintainTeam', {
      example: 'maintainTeam',
      description:
        'A group of related actions to allow. Specify either <code>actionSet</code> or <code>actions</code>. Use <code>maintainTeam</code> to add team maintainers.',
    }),
  ),
  actions: t.Optional(
    t.Array(t.String(), {
      example: ['updateTeamMembers'],
      description:
        'A list of actions to allow. Specify either <code>actionSet</code> or <code>actions</code>. To learn more, read [Role actions](https://launchdarkly.com/docs/ld-docs/home/account/role-actions).',
    }),
  ),
  memberIDs: t.Optional(
    t.Array(t.String(), {
      example: ['12ab3c45de678910fgh12345'],
      description: 'A list of member IDs who receive the permission grant.',
    }),
  ),
})

export const PostApprovalRequestApplyRequestSchema = t.Object({
  comment: t.Optional(
    t.String({
      example: 'Looks good, thanks for updating',
      description: 'Optional comment about the approval request',
    }),
  ),
})

export const PostApprovalRequestReviewRequestSchema = t.Object({
  kind: t.Optional(
    t.UnionEnum(['approve', 'comment', 'decline'], {
      example: 'approve',
      description: 'The type of review for this approval request',
      default: undefined,
    }),
  ),
  comment: t.Optional(
    t.String({
      example: 'Looks good, thanks for updating',
      description: 'Optional comment about the approval request',
    }),
  ),
})

export const PutBranchSchema = t.Object({
  name: t.String({ example: 'main', description: 'The branch name' }),
  head: t.String({
    example: 'a94a8fe5ccb19ba61c4c0873d391e987982fbbd3',
    description: 'An ID representing the branch HEAD. For example, a commit SHA.',
  }),
  updateSequenceId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 25,
      description:
        'An optional ID used to prevent older data from overwriting newer data. If no sequence ID is included, the newly submitted data will always be saved.',
    }),
  ),
  syncTime: UnixMillisSchema,
  references: t.Optional(
    t.Array(ReferenceRepSchema, { description: 'An array of flag references found on the branch' }),
  ),
  commitTime: t.Optional(UnixMillisSchema),
})

export const RepositoryPostSchema = t.Object({
  name: t.String({ example: 'LaunchDarkly-Docs', description: 'The repository name' }),
  sourceLink: t.Optional(
    t.String({
      example: 'https://github.com/launchdarkly/LaunchDarkly-Docs',
      description: 'A URL to access the repository',
    }),
  ),
  commitUrlTemplate: t.Optional(
    t.String({
      example: 'https://github.com/launchdarkly/LaunchDarkly-Docs/commit/${sha}',
      description: 'A template for constructing a valid URL to view the commit',
    }),
  ),
  hunkUrlTemplate: t.Optional(
    t.String({
      example:
        'https://github.com/launchdarkly/LaunchDarkly-Docs/blob/${sha}/${filePath}#L${lineNumber}',
      description: 'A template for constructing a valid URL to view the hunk',
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['bitbucket', 'custom', 'github', 'gitlab'], {
      example: 'github',
      description:
        'The type of repository. If not specified, the default value is <code>custom</code>.',
      default: undefined,
    }),
  ),
  defaultBranch: t.Optional(
    t.String({
      example: 'main',
      description:
        "The repository's default branch. If not specified, the default value is <code>main</code>.",
    }),
  ),
})

export const SubscriptionPostSchema = t.Object({
  name: t.String({
    example: 'Example audit log subscription.',
    description: 'A human-friendly name for your audit log subscription.',
  }),
  statements: t.Optional(StatementPostListSchema),
  on: t.Optional(
    t.Boolean({
      example: false,
      description: 'Whether or not you want your subscription to actively send events.',
    }),
  ),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['testing-tag'],
      description: 'An array of tags for this subscription.',
    }),
  ),
  config: t.Record(t.String(), t.Unknown(), {
    example: {
      optional: 'an optional property',
      required: 'the required property',
      url: 'https://example.com',
    },
    description:
      'The unique set of fields required to configure an audit log subscription integration of this type. Refer to the <code>formVariables</code> field in the corresponding <code>manifest.json</code> at https://github.com/launchdarkly/integration-framework/tree/main/integrations for a full list of fields for the integration you wish to configure.',
  }),
  url: t.Optional(
    t.String({
      description:
        'Slack webhook receiver URL. Only necessary for legacy Slack webhook integrations.',
    }),
  ),
  apiKey: t.Optional(
    t.String({
      description: 'Datadog API key. Only necessary for legacy Datadog webhook integrations.',
    }),
  ),
})

export const TeamPatchInputSchema = t.Object({
  comment: t.Optional(
    t.String({
      example: 'Optional comment about the update',
      description: 'Optional comment describing the update',
    }),
  ),
  instructions: InstructionsSchema,
})

export const TeamPostInputSchema = t.Object({
  customRoleKeys: t.Optional(
    t.Array(t.String(), {
      example: ['example-role1', 'example-role2'],
      description: 'List of custom role keys the team will access',
    }),
  ),
  description: t.Optional(
    t.String({ example: 'An example team', description: 'A description of the team' }),
  ),
  key: t.String({ example: 'team-key-123abc', description: 'The team key' }),
  memberIDs: t.Optional(
    t.Array(t.String(), {
      example: ['12ab3c45de678910fgh12345'],
      description: 'A list of member IDs who belong to the team',
    }),
  ),
  name: t.String({ example: 'Example team', description: 'A human-friendly name for the team' }),
  permissionGrants: t.Optional(
    t.Array(PermissionGrantInputSchema, {
      description:
        'A list of permission grants. Permission grants allow access to a specific action, without having to create or update a custom role.',
    }),
  ),
  roleAttributes: t.Optional(RoleAttributeMapSchema),
})

export const TeamsPatchInputSchema = t.Object({
  comment: t.Optional(
    t.String({
      example: 'Optional comment about the update',
      description: 'Optional comment describing the update',
    }),
  ),
  instructions: InstructionsSchema,
})

export const TriggerPostSchema = t.Object({
  comment: t.Optional(
    t.String({
      example: 'example comment',
      description: 'Optional comment describing the trigger',
    }),
  ),
  instructions: t.Optional(
    t.Array(InstructionSchema, {
      example: [{ kind: 'turnFlagOn' }],
      description:
        'The action to perform when triggering. This should be an array with a single object that looks like <code>{"kind": "flag_action"}</code>. Supported flag actions are <code>turnFlagOn</code> and <code>turnFlagOff</code>.',
    }),
  ),
  integrationKey: t.String({
    example: 'generic-trigger',
    description:
      'The unique identifier of the integration for your trigger. Use <code>generic-trigger</code> for integrations not explicitly supported.',
  }),
})

export const UpsertPayloadRepSchema = t.Object({
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
  tags: t.Array(t.String(), {
    example: ['tag-1', 'tag-2'],
    description: 'A list of default tags for each flag',
  }),
  temporary: t.Boolean({
    example: true,
    description: 'Whether the flag should be temporary by default',
  }),
  booleanDefaults: BooleanFlagDefaultsSchema,
  defaultClientSideAvailability: DefaultClientSideAvailabilitySchema,
})

export const WarehouseSetupScriptPostBodySchema = t.Object({
  name: t.Optional(t.String()),
  snowflakeHostAddress: t.Optional(t.String()),
  databaseName: t.Optional(t.String()),
  warehouseName: t.Optional(t.String()),
  roleName: t.Optional(t.String()),
  schemaName: t.Optional(t.String()),
  userName: t.Optional(t.String()),
  includeNetworkPolicy: t.Optional(t.Boolean()),
  clusterIdentifier: t.Optional(t.String()),
  clusterRegion: t.Optional(t.String()),
  clusterAwsAccountId: t.Optional(t.String()),
  endpoint: t.Optional(t.String()),
  clickHouseDatabaseName: t.Optional(t.String()),
  clickHouseUserName: t.Optional(t.String()),
  clickHouseS3BucketName: t.Optional(t.String()),
  clickHouseIncludeHostRestriction: t.Optional(t.Boolean()),
  clickHouseServiceRoleArn: t.Optional(t.String()),
  clickHousePassword: t.Optional(t.String()),
  s3BucketName: t.Optional(t.String()),
})

export const WebhookPostSchema = t.Object({
  name: t.Optional(
    t.String({ example: 'Example hook', description: 'A human-readable name for your webhook' }),
  ),
  url: t.String({
    example: 'http://www.example.com',
    description: 'The URL of the remote webhook',
  }),
  secret: t.Optional(
    t.String({
      example: 'frobozz',
      description:
        'If sign is true, and the secret attribute is omitted, LaunchDarkly automatically generates a secret for you.',
    }),
  ),
  bearerToken: t.Optional(
    t.String({
      example: 'example-token',
      description:
        'An optional token. If set, LaunchDarkly sends it in an Authorization: Bearer header with each request. It is write-only and is never returned.',
    }),
  ),
  statements: t.Optional(StatementPostListSchema),
  sign: t.Boolean({
    example: true,
    description:
      'If sign is false, the webhook does not include a signature header, and the secret can be omitted.',
  }),
  on: t.Boolean({ example: true, description: 'Whether or not this webhook is enabled.' }),
  tags: t.Optional(
    t.Array(t.String(), { example: [], description: 'List of tags for this webhook' }),
  ),
})

export const TagsLinkSchema = t.Object(
  { href: t.Optional(t.String()), type: t.Optional(t.String()) },
  { example: { href: 'href', type: 'type' } },
)

export const TagsCollectionSchema = t.Object(
  {
    items: t.Array(t.String(), { example: ['ops', 'pro'], description: 'List of tags' }),
    _links: t.Record(t.String(), TagsLinkSchema),
    totalCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 103,
        description: 'The total number of tags',
      }),
    ),
  },
  {
    example: {
      _links: { key: { href: 'href', type: 'type' } },
      totalCount: 103,
      items: ['ops', 'pro'],
    },
  },
)

export const CoreLinkSchema = t.Object(
  { href: t.String(), type: t.String() },
  { example: { href: 'href', type: 'type' } },
)

export const ErrorSchema = t.Object(
  { message: t.String(), code: t.String() },
  { example: { code: 'code', message: 'message' } },
)

export const DataExportProjectIdentityIncompleteErrorSchema = t.Object(
  {
    message: t.String({
      example:
        'Data export project identity is incomplete for the requested range; project ranking is unavailable',
    }),
    code: t.Literal('data_export_project_identity_incomplete'),
  },
  {
    example: {
      code: 'data_export_project_identity_incomplete',
      message:
        'Data export project identity is incomplete for the requested range; project ranking is unavailable',
    },
  },
)

export const DataExportProjectRankComponentsRepSchema = t.Object(
  {
    streaming: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Successful Streaming transfers attributed to this project in the requested range.',
    }),
  },
  { example: { streaming: 1 } },
)

export const DataExportProjectRankRepSchema = t.Object(
  {
    projectKey: t.String({ description: 'The canonical project key.' }),
    projectName: t.String({ description: 'The current project name.' }),
    rank: t.Integer({
      maximum: 9007199254740991,
      description: 'The one-based rank within all matching projects.',
    }),
    usage: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Successful Streaming transfers in the requested range.',
    }),
    components: DataExportProjectRankComponentsRepSchema,
  },
  {
    example: {
      projectKey: 'projectKey',
      components: { streaming: 1 },
      usage: 6,
      rank: 0,
      projectName: 'projectName',
    },
  },
)

export const DataExportProjectRankingPageRepSchema = t.Object(
  {
    limit: t.Integer({
      maximum: 9007199254740991,
      description: 'The bounded page size requested.',
    }),
    count: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of items on this page.',
    }),
    totalCount: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of matching projects with usage.',
    }),
    nextCursor: t.Optional(t.String({ description: 'An opaque cursor for the next page.' })),
  },
  { example: { nextCursor: 'nextCursor', limit: 5, count: 5, totalCount: 2 } },
)

export const DataExportProjectRankingScopeRepSchema = t.Object(
  {
    source: t.Literal('streaming', { description: 'The included usage source.' }),
    dimension: t.Literal('project', { description: 'The ranked dimension.' }),
    from: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Inclusive UTC range start in Unix milliseconds.',
    }),
    to: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Exclusive UTC range end in Unix milliseconds.',
    }),
  },
  { example: { from: 7, source: 'streaming', to: 9, dimension: 'project' } },
)

export const DataExportProjectRankingRepSchema = t.Object(
  {
    items: t.Array(DataExportProjectRankRepSchema, {
      description: 'Projects in deterministic rank order.',
    }),
    page: DataExportProjectRankingPageRepSchema,
    scope: DataExportProjectRankingScopeRepSchema,
  },
  {
    example: {
      scope: { from: 7, source: 'streaming', to: 9, dimension: 'project' },
      page: { nextCursor: 'nextCursor', limit: 5, count: 5, totalCount: 2 },
      items: [
        {
          projectKey: 'projectKey',
          components: { streaming: 1 },
          usage: 6,
          rank: 0,
          projectName: 'projectName',
        },
        {
          projectKey: 'projectKey',
          components: { streaming: 1 },
          usage: 6,
          rank: 0,
          projectName: 'projectName',
        },
      ],
    },
    description: 'A bounded Streaming project ranking.',
  },
)

export const QuickStatsSchema = t.Object(
  {
    activeConfigs: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of active agent configs',
    }),
    activeExperiments: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of active experiments on agent configs',
    }),
    averageSatisfaction7D: t.Optional(
      t.Union([
        t.Number({
          format: 'float',
          description: 'Average satisfaction rating over the last 7 days',
        }),
        t.Null(),
      ]),
    ),
    spendMonthToDate: t.Optional(
      t.Union([t.Number({ format: 'double', description: 'Spend so far this month' }), t.Null()]),
    ),
  },
  {
    example: {
      activeExperiments: 6,
      averageSatisfaction7D: 1.4658129,
      activeConfigs: 0,
      spendMonthToDate: 5.962133916683182,
    },
  },
)

export const AiConfigsLinkSchema = t.Object(
  { href: t.Optional(t.String()), type: t.Optional(t.String()) },
  { example: { href: 'href', type: 'type' } },
)

export const PaginatedLinksSchema = t.Object(
  {
    first: t.Optional(AiConfigsLinkSchema),
    last: t.Optional(AiConfigsLinkSchema),
    next: t.Optional(AiConfigsLinkSchema),
    prev: t.Optional(AiConfigsLinkSchema),
    self: AiConfigsLinkSchema,
  },
  {
    example: {
      next: { href: 'href', type: 'type' },
      last: { href: 'href', type: 'type' },
      prev: { href: 'href', type: 'type' },
      self: { href: 'href', type: 'type' },
      first: { href: 'href', type: 'type' },
    },
  },
)

export const AiConfigsAccessDeniedReasonSchema = t.Object(
  {
    resources: t.Optional(
      t.Array(t.String(), {
        example: ['proj/*:env/*;qa_*:/flag/*'],
        description: 'Resource specifier strings',
      }),
    ),
    notResources: t.Optional(
      t.Array(t.String(), {
        description:
          'Targeted resources are the resources NOT in this list. The <code>resources</code> and <code>notActions</code> fields must be empty to use this field.',
      }),
    ),
    actions: t.Optional(
      t.Array(ActionSpecifierSchema, {
        example: ['*'],
        description: 'Actions to perform on a resource',
      }),
    ),
    notActions: t.Optional(
      t.Array(ActionSpecifierSchema, {
        description:
          'Targeted actions are the actions NOT in this list. The <code>actions</code> and <code>notResources</code> fields must be empty to use this field.',
      }),
    ),
    effect: t.UnionEnum(['allow', 'deny'], {
      example: 'allow',
      description: 'Whether this statement should allow or deny actions on the resources.',
      default: undefined,
    }),
    role_name: t.Optional(t.String()),
  },
  {
    example: {
      role_name: 'role_name',
      notActions: [null, null],
      notResources: ['notResources', 'notResources'],
      effect: 'allow',
      resources: ['proj/*:env/*;qa_*:/flag/*'],
      actions: ['*'],
    },
  },
)

export const AiConfigsAccessDeniedSchema = t.Object(
  { action: t.String(), reason: AiConfigsAccessDeniedReasonSchema },
  {
    example: {
      reason: {
        role_name: 'role_name',
        notActions: [null, null],
        notResources: ['notResources', 'notResources'],
        effect: 'allow',
        resources: ['proj/*:env/*;qa_*:/flag/*'],
        actions: ['*'],
      },
      action: 'action',
    },
  },
)

export const AiConfigsAccessAllowedReasonSchema = t.Object(
  {
    resources: t.Optional(
      t.Array(t.String(), {
        example: ['proj/*:env/*;qa_*:/flag/*'],
        description: 'Resource specifier strings',
      }),
    ),
    notResources: t.Optional(
      t.Array(t.String(), {
        description:
          'Targeted resources are the resources NOT in this list. The <code>resources</code> and <code>notActions</code> fields must be empty to use this field.',
      }),
    ),
    actions: t.Optional(
      t.Array(ActionSpecifierSchema, {
        example: ['*'],
        description: 'Actions to perform on a resource',
      }),
    ),
    notActions: t.Optional(
      t.Array(ActionSpecifierSchema, {
        description:
          'Targeted actions are the actions NOT in this list. The <code>actions</code> and <code>notResources</code> fields must be empty to use this field.',
      }),
    ),
    effect: t.UnionEnum(['allow', 'deny'], {
      example: 'allow',
      description: 'Whether this statement should allow or deny actions on the resources.',
      default: undefined,
    }),
    role_name: t.Optional(t.String()),
  },
  {
    example: {
      role_name: 'role_name',
      notActions: [null, null],
      notResources: ['notResources', 'notResources'],
      effect: 'allow',
      resources: ['proj/*:env/*;qa_*:/flag/*'],
      actions: ['*'],
    },
  },
)

export const AiConfigsAccessAllowedRepSchema = t.Object(
  { action: t.String(), reason: AiConfigsAccessAllowedReasonSchema },
  {
    example: {
      reason: {
        role_name: 'role_name',
        notActions: [null, null],
        notResources: ['notResources', 'notResources'],
        effect: 'allow',
        resources: ['proj/*:env/*;qa_*:/flag/*'],
        actions: ['*'],
      },
      action: 'action',
    },
  },
)

export const AiConfigsAccessSchema = t.Object(
  {
    denied: t.Array(AiConfigsAccessDeniedSchema),
    allowed: t.Array(AiConfigsAccessAllowedRepSchema),
  },
  {
    example: {
      allowed: [
        {
          reason: {
            role_name: 'role_name',
            notActions: [null, null],
            notResources: ['notResources', 'notResources'],
            effect: 'allow',
            resources: ['proj/*:env/*;qa_*:/flag/*'],
            actions: ['*'],
          },
          action: 'action',
        },
        {
          reason: {
            role_name: 'role_name',
            notActions: [null, null],
            notResources: ['notResources', 'notResources'],
            effect: 'allow',
            resources: ['proj/*:env/*;qa_*:/flag/*'],
            actions: ['*'],
          },
          action: 'action',
        },
      ],
      denied: [
        {
          reason: {
            role_name: 'role_name',
            notActions: [null, null],
            notResources: ['notResources', 'notResources'],
            effect: 'allow',
            resources: ['proj/*:env/*;qa_*:/flag/*'],
            actions: ['*'],
          },
          action: 'action',
        },
        {
          reason: {
            role_name: 'role_name',
            notActions: [null, null],
            notResources: ['notResources', 'notResources'],
            effect: 'allow',
            resources: ['proj/*:env/*;qa_*:/flag/*'],
            actions: ['*'],
          },
          action: 'action',
        },
      ],
    },
  },
)

export const ParentAndSelfLinksSchema = t.Object(
  { self: CoreLinkSchema, parent: CoreLinkSchema },
  {
    example: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
    description: 'The location and content type of related resources',
  },
)

export const MaintainerMemberSchema = t.Object({
  _id: t.String({ description: 'The member ID' }),
  email: t.String({ description: 'The member email address' }),
  firstName: t.Optional(t.String({ description: 'The member first name' })),
  lastName: t.Optional(t.String({ description: 'The member last name' })),
  role: t.String({ description: 'The member role' }),
})

export const AiConfigsMaintainerTeamSchema = t.Object({
  key: t.String({ description: 'The team key' }),
  name: t.String({ description: 'The team name' }),
})

export const AIConfigMaintainerSchema = t.Union(
  [MaintainerMemberSchema, AiConfigsMaintainerTeamSchema],
  { example: { kind: 'kind' }, description: 'The member or team that maintains this resource' },
)

export const ParentLinkSchema = t.Object(
  { parent: CoreLinkSchema },
  { example: { parent: { href: 'href', type: 'type' } } },
)

export const ClassifierSchema = t.Object(
  {
    key: t.String(),
    type: t.UnionEnum(['bool', 'float', 'enum'], { default: undefined }),
    instructions: t.String(),
    criteria: t.Optional(t.Unknown()),
  },
  { example: { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' } },
)

export const MessageSchema = t.Object(
  {
    content: t.String({ description: 'The message text' }),
    role: t.String({ description: 'The message role, such as system, user, or assistant' }),
  },
  { example: { role: 'role', content: 'content' } },
)

export const VariationToolSchema = t.Object(
  {
    key: t.String({ description: 'The key of the tool to use.' }),
    version: t.Integer({ maximum: 9007199254740991, description: 'The version of the tool.' }),
    customParameters: t.Optional(
      t.Object({}, { description: 'Custom metadata and configuration for application-level use' }),
    ),
  },
  { example: { customParameters: { key: '' }, version: 7, key: 'key' } },
)

export const VariationSkillSchema = t.Object(
  {
    key: t.String({ description: 'The key of the attached agent skill.' }),
    version: t.Integer({ maximum: 9007199254740991, description: 'The pinned skill version.' }),
  },
  { example: { version: 9, key: 'key' } },
)

export const JudgeAttachmentSchema = t.Object(
  {
    judgeConfigKey: t.String({ description: 'Judge config key' }),
    samplingRate: t.Number({
      format: 'float',
      minimum: 0,
      maximum: 1,
      description: 'Sampling rate for this judge attachment (0.0 to 1.0)',
    }),
  },
  { example: { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' } },
)

export const JudgeConfigurationSchema = t.Object(
  {
    judges: t.Optional(
      t.Array(JudgeAttachmentSchema, {
        description:
          'List of judges for this variation. When updating, this replaces all existing judge attachments, and if empty, removes all judge attachments.\n',
      }),
    ),
  },
  {
    example: {
      judges: [
        { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
        { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
      ],
    },
  },
)

export const AIConfigVariationSchema = t.Object(
  {
    _links: t.Optional(ParentLinkSchema),
    color: t.Optional(t.String({ description: 'The color used for this variation in the UI' })),
    classifiers: t.Optional(
      t.Array(ClassifierSchema, {
        description:
          'Classifier rules for a judge variation. When this array is non-empty, messages must be empty.\n',
      }),
    ),
    comment: t.Optional(
      t.String({ description: 'A comment describing this version of the variation' }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Returns the description for the agent. This is only returned for agent variations.',
      }),
    ),
    instructions: t.Optional(
      t.String({
        description:
          'Returns the instructions for the agent. This is only returned for agent variations.',
      }),
    ),
    key: t.String({ description: 'The variation key' }),
    _id: t.String({ description: 'The variation ID' }),
    messages: t.Optional(
      t.Array(MessageSchema, { description: 'The prompt messages for this variation' }),
    ),
    model: t.Object(
      {},
      {
        description:
          'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
      },
    ),
    modelConfigKey: t.Optional(
      t.String({
        example: 'OpenAI.gpt-4.1',
        description:
          'The key of the model config that this variation uses, not the provider model ID. Absent\nwhen the variation does not use a model config.\n',
      }),
    ),
    modelConfigVersion: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The version of the model config that this variation is pinned to, when it references a\ncustom model config. Absent when the variation does not reference a model config, when\nthe variation is not pinned to a specific version, or when custom model config versioning\nis not enabled for the project.\n',
      }),
    ),
    name: t.String({ description: 'The variation name' }),
    outputFormat: t.Optional(
      t.Object(
        {},
        { description: 'JSON Schema defining the structured output format for the variation.' },
      ),
    ),
    createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    version: t.Integer({
      maximum: 9007199254740991,
      description: 'The version number of this resource',
    }),
    state: t.Optional(
      t.UnionEnum(['archived', 'published'], {
        example: 'published',
        description:
          'The state of the variation.\n- `archived`: The variation is archived. To restore it, update the variation with `state` set to `published`.\n- `published`: The variation is active.\n',
        default: undefined,
      }),
    ),
    _archivedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    _publishedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    tools: t.Optional(
      t.Array(VariationToolSchema, { description: 'The tools this variation can use' }),
    ),
    skills: t.Optional(
      t.Array(VariationSkillSchema, { description: 'The agent skills this variation can use' }),
    ),
    judgeConfiguration: t.Optional(JudgeConfigurationSchema),
    judgingConfigKeys: t.Optional(
      t.Array(t.String(), {
        description: 'Keys of the judge agent configs attached to this variation',
      }),
    ),
  },
  {
    example: {
      judgeConfiguration: {
        judges: [
          { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
          { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
        ],
      },
      instructions: 'instructions',
      color: 'color',
      _links: { parent: { href: 'href', type: 'type' } },
      description: 'description',
      modelConfigKey: 'OpenAI.gpt-4.1',
      judgingConfigKeys: ['judgingConfigKeys', 'judgingConfigKeys'],
      version: 5,
      tools: [
        { customParameters: { key: '' }, version: 7, key: 'key' },
        { customParameters: { key: '' }, version: 7, key: 'key' },
      ],
      skills: [
        { version: 9, key: 'key' },
        { version: 9, key: 'key' },
      ],
      createdAt: 1,
      _publishedAt: 2,
      _archivedAt: 5,
      classifiers: [
        { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
        { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
      ],
      name: 'name',
      messages: [
        { role: 'role', content: 'content' },
        { role: 'role', content: 'content' },
      ],
      comment: 'comment',
      model: '{}',
      _id: '_id',
      state: 'published',
      outputFormat: { key: '' },
      key: 'key',
      modelConfigVersion: 6,
    },
  },
)

export const AIConfigDependencySchema = t.Object(
  {
    type: t.Literal('agent-graph', { description: 'The type of the dependent resource' }),
    key: t.String({ description: 'The key of the dependent resource' }),
  },
  {
    example: { type: 'agent-graph', key: 'key' },
    description: 'A resource that depends on this config',
  },
)

export const AIConfigSchema = t.Object(
  {
    _access: t.Optional(AiConfigsAccessSchema),
    _links: t.Optional(ParentAndSelfLinksSchema),
    _site: t.Optional(CoreLinkSchema),
    description: t.String({ description: 'A description of the agent config' }),
    key: t.String({ description: 'The agent config key' }),
    _maintainer: t.Optional(AIConfigMaintainerSchema),
    mode: t.Optional(
      t.UnionEnum(['agent', 'completion', 'judge'], {
        description: 'The agent config mode',
        default: 'completion',
      }),
    ),
    name: t.String({ description: 'The agent config name' }),
    tags: t.Array(t.String(), { description: 'Tags for this resource' }),
    version: t.Integer({
      maximum: 9007199254740991,
      description: 'The version number of this resource',
    }),
    variations: t.Array(AIConfigVariationSchema, {
      description: 'The variations of this agent config',
    }),
    createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    updatedAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    evaluationMetricKey: t.Optional(
      t.String({ description: 'Evaluation metric key for this config' }),
    ),
    evaluationMetricKeys: t.Optional(
      t.Array(t.String(), {
        description: 'List of evaluation metric keys for this config',
        deprecated: true,
      }),
    ),
    isInverted: t.Optional(
      t.Boolean({
        example: true,
        description:
          'The success direction of a judge. Offline evaluations use it to decide whether a score passes.\n\n- `true`: A lower score is better. Use this for a judge that scores bad output, such as a toxicity or hallucination judge.\n- `false`: A higher score is better. Use this for a judge that scores good output, such as an accuracy or relevance judge.\n\nThe response includes this field only when `mode` is `judge`. For a built-in judge key, the value is always the built-in direction. Built-in judge keys are `ld-ai-judge-accuracy`, `ld-ai-judge-relevance`, and `ld-ai-judge-toxicity`, with or without a `-<timestamp>` suffix such as `ld-ai-judge-accuracy-1760000000000`. A custom judge with no stored direction omits this field.\n',
      }),
    ),
    defaultThreshold: t.Optional(
      t.Number({
        format: 'double',
        example: 0.9,
        description:
          "The judge's threshold: the pass line for its main score, from 0 to 1. It applies wherever the judge is used. The average score passes when it is at or above this value, or at or below it when `isInverted` is `true`.\n\nThe response includes this field only when `mode` is `judge` and a threshold is set.\n",
      }),
    ),
    dependencies: t.Optional(
      t.Array(AIConfigDependencySchema, {
        description: 'Resources that depend on this config, grouped by type',
      }),
    ),
  },
  {
    example: {
      _maintainer: { kind: 'kind' },
      _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
      description: 'description',
      evaluationMetricKey: 'evaluationMetricKey',
      version: 0,
      tags: ['tags', 'tags'],
      dependencies: [
        { type: 'agent-graph', key: 'key' },
        { type: 'agent-graph', key: 'key' },
      ],
      mode: 'completion',
      createdAt: 2,
      evaluationMetricKeys: ['evaluationMetricKeys', 'evaluationMetricKeys'],
      _access: {
        allowed: [
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
        ],
        denied: [
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
        ],
      },
      _site: { href: 'href', type: 'type' },
      variations: [
        {
          judgeConfiguration: {
            judges: [
              { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
              { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
            ],
          },
          instructions: 'instructions',
          color: 'color',
          _links: { parent: { href: 'href', type: 'type' } },
          description: 'description',
          modelConfigKey: 'OpenAI.gpt-4.1',
          judgingConfigKeys: ['judgingConfigKeys', 'judgingConfigKeys'],
          version: 5,
          tools: [
            { customParameters: { key: '' }, version: 7, key: 'key' },
            { customParameters: { key: '' }, version: 7, key: 'key' },
          ],
          skills: [
            { version: 9, key: 'key' },
            { version: 9, key: 'key' },
          ],
          createdAt: 1,
          _publishedAt: 2,
          _archivedAt: 5,
          classifiers: [
            { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
            { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
          ],
          name: 'name',
          messages: [
            { role: 'role', content: 'content' },
            { role: 'role', content: 'content' },
          ],
          comment: 'comment',
          model: '{}',
          _id: '_id',
          state: 'published',
          outputFormat: { key: '' },
          key: 'key',
          modelConfigVersion: 6,
        },
        {
          judgeConfiguration: {
            judges: [
              { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
              { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
            ],
          },
          instructions: 'instructions',
          color: 'color',
          _links: { parent: { href: 'href', type: 'type' } },
          description: 'description',
          modelConfigKey: 'OpenAI.gpt-4.1',
          judgingConfigKeys: ['judgingConfigKeys', 'judgingConfigKeys'],
          version: 5,
          tools: [
            { customParameters: { key: '' }, version: 7, key: 'key' },
            { customParameters: { key: '' }, version: 7, key: 'key' },
          ],
          skills: [
            { version: 9, key: 'key' },
            { version: 9, key: 'key' },
          ],
          createdAt: 1,
          _publishedAt: 2,
          _archivedAt: 5,
          classifiers: [
            { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
            { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
          ],
          name: 'name',
          messages: [
            { role: 'role', content: 'content' },
            { role: 'role', content: 'content' },
          ],
          comment: 'comment',
          model: '{}',
          _id: '_id',
          state: 'published',
          outputFormat: { key: '' },
          key: 'key',
          modelConfigVersion: 6,
        },
      ],
      name: 'name',
      defaultThreshold: 0.9,
      key: 'key',
      isInverted: true,
      updatedAt: 4,
    },
  },
)

export const AIConfigsSchema = t.Object(
  {
    _links: t.Optional(PaginatedLinksSchema),
    items: t.Array(AIConfigSchema, { description: 'The items on this page' }),
    totalCount: t.Integer({ maximum: 9007199254740991, description: 'The total number of items' }),
  },
  {
    example: {
      _links: {
        next: { href: 'href', type: 'type' },
        last: { href: 'href', type: 'type' },
        prev: { href: 'href', type: 'type' },
        self: { href: 'href', type: 'type' },
        first: { href: 'href', type: 'type' },
      },
      totalCount: 7,
      items: [
        {
          _maintainer: { kind: 'kind' },
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          description: 'description',
          evaluationMetricKey: 'evaluationMetricKey',
          version: 0,
          tags: ['tags', 'tags'],
          dependencies: [
            { type: 'agent-graph', key: 'key' },
            { type: 'agent-graph', key: 'key' },
          ],
          mode: 'completion',
          createdAt: 2,
          evaluationMetricKeys: ['evaluationMetricKeys', 'evaluationMetricKeys'],
          _access: {
            allowed: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
            denied: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
          },
          _site: { href: 'href', type: 'type' },
          variations: [
            {
              judgeConfiguration: {
                judges: [
                  { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
                  { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
                ],
              },
              instructions: 'instructions',
              color: 'color',
              _links: { parent: { href: 'href', type: 'type' } },
              description: 'description',
              modelConfigKey: 'OpenAI.gpt-4.1',
              judgingConfigKeys: ['judgingConfigKeys', 'judgingConfigKeys'],
              version: 5,
              tools: [
                { customParameters: { key: '' }, version: 7, key: 'key' },
                { customParameters: { key: '' }, version: 7, key: 'key' },
              ],
              skills: [
                { version: 9, key: 'key' },
                { version: 9, key: 'key' },
              ],
              createdAt: 1,
              _publishedAt: 2,
              _archivedAt: 5,
              classifiers: [
                { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
                { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
              ],
              name: 'name',
              messages: [
                { role: 'role', content: 'content' },
                { role: 'role', content: 'content' },
              ],
              comment: 'comment',
              model: '{}',
              _id: '_id',
              state: 'published',
              outputFormat: { key: '' },
              key: 'key',
              modelConfigVersion: 6,
            },
            {
              judgeConfiguration: {
                judges: [
                  { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
                  { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
                ],
              },
              instructions: 'instructions',
              color: 'color',
              _links: { parent: { href: 'href', type: 'type' } },
              description: 'description',
              modelConfigKey: 'OpenAI.gpt-4.1',
              judgingConfigKeys: ['judgingConfigKeys', 'judgingConfigKeys'],
              version: 5,
              tools: [
                { customParameters: { key: '' }, version: 7, key: 'key' },
                { customParameters: { key: '' }, version: 7, key: 'key' },
              ],
              skills: [
                { version: 9, key: 'key' },
                { version: 9, key: 'key' },
              ],
              createdAt: 1,
              _publishedAt: 2,
              _archivedAt: 5,
              classifiers: [
                { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
                { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
              ],
              name: 'name',
              messages: [
                { role: 'role', content: 'content' },
                { role: 'role', content: 'content' },
              ],
              comment: 'comment',
              model: '{}',
              _id: '_id',
              state: 'published',
              outputFormat: { key: '' },
              key: 'key',
              modelConfigVersion: 6,
            },
          ],
          name: 'name',
          defaultThreshold: 0.9,
          key: 'key',
          isInverted: true,
          updatedAt: 4,
        },
        {
          _maintainer: { kind: 'kind' },
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          description: 'description',
          evaluationMetricKey: 'evaluationMetricKey',
          version: 0,
          tags: ['tags', 'tags'],
          dependencies: [
            { type: 'agent-graph', key: 'key' },
            { type: 'agent-graph', key: 'key' },
          ],
          mode: 'completion',
          createdAt: 2,
          evaluationMetricKeys: ['evaluationMetricKeys', 'evaluationMetricKeys'],
          _access: {
            allowed: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
            denied: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
          },
          _site: { href: 'href', type: 'type' },
          variations: [
            {
              judgeConfiguration: {
                judges: [
                  { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
                  { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
                ],
              },
              instructions: 'instructions',
              color: 'color',
              _links: { parent: { href: 'href', type: 'type' } },
              description: 'description',
              modelConfigKey: 'OpenAI.gpt-4.1',
              judgingConfigKeys: ['judgingConfigKeys', 'judgingConfigKeys'],
              version: 5,
              tools: [
                { customParameters: { key: '' }, version: 7, key: 'key' },
                { customParameters: { key: '' }, version: 7, key: 'key' },
              ],
              skills: [
                { version: 9, key: 'key' },
                { version: 9, key: 'key' },
              ],
              createdAt: 1,
              _publishedAt: 2,
              _archivedAt: 5,
              classifiers: [
                { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
                { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
              ],
              name: 'name',
              messages: [
                { role: 'role', content: 'content' },
                { role: 'role', content: 'content' },
              ],
              comment: 'comment',
              model: '{}',
              _id: '_id',
              state: 'published',
              outputFormat: { key: '' },
              key: 'key',
              modelConfigVersion: 6,
            },
            {
              judgeConfiguration: {
                judges: [
                  { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
                  { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
                ],
              },
              instructions: 'instructions',
              color: 'color',
              _links: { parent: { href: 'href', type: 'type' } },
              description: 'description',
              modelConfigKey: 'OpenAI.gpt-4.1',
              judgingConfigKeys: ['judgingConfigKeys', 'judgingConfigKeys'],
              version: 5,
              tools: [
                { customParameters: { key: '' }, version: 7, key: 'key' },
                { customParameters: { key: '' }, version: 7, key: 'key' },
              ],
              skills: [
                { version: 9, key: 'key' },
                { version: 9, key: 'key' },
              ],
              createdAt: 1,
              _publishedAt: 2,
              _archivedAt: 5,
              classifiers: [
                { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
                { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
              ],
              name: 'name',
              messages: [
                { role: 'role', content: 'content' },
                { role: 'role', content: 'content' },
              ],
              comment: 'comment',
              model: '{}',
              _id: '_id',
              state: 'published',
              outputFormat: { key: '' },
              key: 'key',
              modelConfigVersion: 6,
            },
          ],
          name: 'name',
          defaultThreshold: 0.9,
          key: 'key',
          isInverted: true,
          updatedAt: 4,
        },
      ],
    },
  },
)

export const VariationToolPostSchema = t.Object(
  {
    key: t.String({ description: 'The key of the tool to use.' }),
    version: t.Integer({ maximum: 9007199254740991, description: 'The version of the tool.' }),
  },
  { example: { version: 6, key: 'key' } },
)

export const VariationSkillPostSchema = t.Object(
  {
    key: t.String({ description: 'The key of the agent skill to attach.' }),
    version: t.Integer({
      maximum: 9007199254740991,
      description: 'The version of the skill to use.',
    }),
  },
  { example: { version: 1, key: 'key' } },
)

export const AIConfigVariationPostSchema = t.Object(
  {
    classifiers: t.Optional(
      t.Array(ClassifierSchema, {
        description:
          'Classifier rules for a judge variation. When this array is non-empty, messages must be empty.\n',
      }),
    ),
    comment: t.Optional(t.String({ description: 'Human-readable description of this variation' })),
    description: t.Optional(
      t.String({
        description:
          'Returns the description for the agent. This is only returned for agent variations.',
      }),
    ),
    instructions: t.Optional(
      t.String({
        description:
          'Returns the instructions for the agent. This is only returned for agent variations.',
      }),
    ),
    key: t.String({ description: 'A unique key for the variation' }),
    messages: t.Optional(
      t.Array(MessageSchema, { description: 'The prompt messages for this variation' }),
    ),
    model: t.Optional(
      t.Object(
        {},
        {
          description:
            'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
        },
      ),
    ),
    name: t.String({ description: 'A human-readable name for the variation' }),
    modelConfigKey: t.Optional(
      t.String({
        example: 'OpenAI.gpt-4.1',
        description:
          "The key that GET /api/v2/projects/{projectKey}/ai-configs/model-configs returns for the\nmodel config. Do not use a custom model config's ID, which is the provider model ID.\n",
      }),
    ),
    modelConfigVersion: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          "The exact model config version to set this variation to. Requires modelConfigKey to be\nset, and the version must exist for that model config. When omitted, the variation\nrecords the model config's current (latest) version.\n",
      }),
    ),
    outputFormat: t.Optional(
      t.Object(
        {},
        { description: 'JSON Schema defining the structured output format for the variation.' },
      ),
    ),
    tools: t.Optional(
      t.Array(VariationToolPostSchema, {
        description:
          'List of tools to use for this variation. The latest version of the tool will be used.',
      }),
    ),
    toolKeys: t.Optional(
      t.Array(t.String(), {
        description:
          'List of tool keys to use for this variation. The latest version of the tool will be used.',
      }),
    ),
    skills: t.Optional(
      t.Array(VariationSkillPostSchema, {
        description: 'List of agent skills to attach to this variation.',
      }),
    ),
    judgeConfiguration: t.Optional(JudgeConfigurationSchema),
  },
  {
    example: {
      judgeConfiguration: {
        judges: [
          { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
          { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
        ],
      },
      instructions: 'instructions',
      description: 'description',
      modelConfigKey: 'OpenAI.gpt-4.1',
      tools: [
        { version: 6, key: 'key' },
        { version: 6, key: 'key' },
      ],
      skills: [
        { version: 1, key: 'key' },
        { version: 1, key: 'key' },
      ],
      toolKeys: ['toolKeys', 'toolKeys'],
      classifiers: [
        { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
        { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
      ],
      name: 'name',
      messages: [
        { role: 'role', content: 'content' },
        { role: 'role', content: 'content' },
      ],
      comment: 'comment',
      model: '{}',
      outputFormat: { key: '' },
      key: 'key',
      modelConfigVersion: 1,
    },
  },
)

export const AIConfigPostSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'A description of the agent config', default: '' }),
    ),
    key: t.String({ description: 'A unique key for the agent config' }),
    maintainerId: t.Optional(
      t.String({
        example: '507f1f77bcf86cd799439011',
        description: 'The ID of the member who maintains this resource',
      }),
    ),
    maintainerTeamKey: t.Optional(
      t.String({
        example: 'example-team-key',
        description: 'The key of the team that maintains this resource',
      }),
    ),
    mode: t.Optional(
      t.UnionEnum(['agent', 'completion', 'judge'], {
        description: 'The agent config mode',
        default: 'completion',
      }),
    ),
    name: t.String({ description: 'A human-readable name for the agent config' }),
    tags: t.Optional(t.Array(t.String(), { description: 'Tags for this resource' })),
    viewKeys: t.Optional(
      t.Array(t.String(), { description: 'Keys of the views to add the agent config to' }),
    ),
    defaultVariation: t.Optional(AIConfigVariationPostSchema),
    evaluationMetricKey: t.Optional(
      t.String({ description: 'Evaluation metric key for this config' }),
    ),
    isInverted: t.Optional(
      t.Boolean({
        example: true,
        description:
          "The success direction of a judge. Offline evaluations use it to decide whether a score passes.\n\n- `true`: A lower score is better. Use this for a judge that scores bad output, such as a toxicity or hallucination judge.\n- `false`: A higher score is better. Use this for a judge that scores good output, such as an accuracy or relevance judge.\n\n**Required for a custom judge.** A custom judge has `mode` set to `judge` and a `key` that is not a built-in judge key. Built-in judge keys are `ld-ai-judge-accuracy`, `ld-ai-judge-relevance`, and `ld-ai-judge-toxicity`, with or without a `-<timestamp>` suffix such as `ld-ai-judge-accuracy-1760000000000`. For a built-in judge key, this field is optional, and the API always uses the built-in direction.\n\nDo not send this field when `mode` is `agent` or `completion`.\n\nThis field is not in the schema's `required` list, because only custom judges need it.\n\nThe API returns a `400` error in these cases:\n- `isInverted is required for a custom judge: ...`: You create a custom judge without this field. Send `true` or `false`.\n- `isInverted is only supported for judge mode`: You send this field and `mode` is `agent` or `completion`. Remove the field, or set `mode` to `judge`.\n- `isInverted is not supported`: Custom judges are not available for your account. Remove the field from the request.\n",
      }),
    ),
    defaultThreshold: t.Optional(
      t.Number({
        format: 'double',
        example: 0.9,
        description:
          "The judge's threshold: the pass line for its main score, from 0 to 1. It applies wherever the judge is used. Omit it to create the judge with no threshold.\n\nSend this field only when `mode` is `judge`.\n\nThe API returns a `400` error in these cases:\n- `Threshold is only supported for judges`: You send this field and `mode` is `agent` or `completion`.\n- `Threshold must be from 0 to 1`: The value is below 0 or above 1.\n- `Thresholds don't support classifier rules yet`: The default variation uses classifier rules.\n- `Threshold is not supported`: Thresholds are not available for your account. Remove the field from the request.\n",
      }),
    ),
  },
  {
    example: {
      mode: 'completion',
      defaultVariation: {
        judgeConfiguration: {
          judges: [
            { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
            { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
          ],
        },
        instructions: 'instructions',
        description: 'description',
        modelConfigKey: 'OpenAI.gpt-4.1',
        tools: [
          { version: 6, key: 'key' },
          { version: 6, key: 'key' },
        ],
        skills: [
          { version: 1, key: 'key' },
          { version: 1, key: 'key' },
        ],
        toolKeys: ['toolKeys', 'toolKeys'],
        classifiers: [
          { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
          { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
        ],
        name: 'name',
        messages: [
          { role: 'role', content: 'content' },
          { role: 'role', content: 'content' },
        ],
        comment: 'comment',
        model: '{}',
        outputFormat: { key: '' },
        key: 'key',
        modelConfigVersion: 1,
      },
      maintainerId: '507f1f77bcf86cd799439011',
      maintainerTeamKey: 'example-team-key',
      name: 'name',
      description: '',
      viewKeys: ['viewKeys', 'viewKeys'],
      evaluationMetricKey: 'evaluationMetricKey',
      defaultThreshold: 0.9,
      key: 'key',
      isInverted: true,
      tags: ['tags', 'tags'],
    },
  },
)

export const AIConfigPatchSchema = t.Object(
  {
    defaultVariationKey: t.Optional(
      t.String({ description: 'Key of the variation this config serves by default' }),
    ),
    description: t.Optional(t.String({ description: 'A description of the agent config' })),
    maintainerId: t.Optional(
      t.String({
        example: '507f1f77bcf86cd799439011',
        description: 'The ID of the member who maintains this resource',
      }),
    ),
    maintainerTeamKey: t.Optional(
      t.String({
        example: 'example-team-key',
        description: 'The key of the team that maintains this resource',
      }),
    ),
    name: t.Optional(t.String({ description: 'A human-readable name for the agent config' })),
    tags: t.Optional(t.Array(t.String(), { description: 'Tags for this resource' })),
    evaluationMetricKey: t.Optional(
      t.String({ description: 'Evaluation metric key for this config' }),
    ),
    isInverted: t.Optional(
      t.Boolean({
        example: true,
        description:
          "The success direction of a judge. Offline evaluations use it to decide whether a score passes.\n\n- `true`: A lower score is better. Use this for a judge that scores bad output, such as a toxicity or hallucination judge.\n- `false`: A higher score is better. Use this for a judge that scores good output, such as an accuracy or relevance judge.\n\nSend this field only when the agent config's `mode` is `judge`. If you omit it, the current direction does not change. For a built-in judge key, the API always returns the built-in direction. Built-in judge keys are `ld-ai-judge-accuracy`, `ld-ai-judge-relevance`, and `ld-ai-judge-toxicity`, with or without a `-<timestamp>` suffix such as `ld-ai-judge-accuracy-1760000000000`.\n\nThe API returns a `400` error in these cases:\n- `isInverted is only supported for judge mode`: You send this field and the agent config's `mode` is `agent` or `completion`. Remove the field.\n- `isInverted is not supported`: Custom judges are not available for your account. Remove the field from the request.\n",
      }),
    ),
    defaultThreshold: t.Optional(
      t.Number({
        format: 'double',
        example: 0.9,
        description:
          "The judge's threshold: the pass line for its main score, from 0 to 1. It applies wherever the judge is used. If you omit it, the current threshold does not change. To remove the threshold, send `clearDefaultThreshold` instead.\n\nThe API returns a `400` error in these cases:\n- `Threshold is only supported for judges`: You send this field and the agent config's `mode` is `agent` or `completion`.\n- `Threshold must be from 0 to 1`: The value is below 0 or above 1.\n- `Thresholds don't support classifier rules yet`: Every active variation of the judge uses classifier rules. Archived variations don't count.\n- `Threshold can't be set and cleared in the same request`: You send this field and `clearDefaultThreshold: true`.\n- `Threshold is not supported`: Thresholds are not available for your account. Remove the field from the request.\n",
      }),
    ),
    clearDefaultThreshold: t.Optional(
      t.Boolean({
        example: true,
        description:
          "Set to `true` to remove the judge's threshold. Don't send it with `defaultThreshold`.\n\nThe API returns a `400` error with `Threshold is not supported` when thresholds are not available for your account.\n",
      }),
    ),
  },
  {
    example: {
      maintainerId: '507f1f77bcf86cd799439011',
      maintainerTeamKey: 'example-team-key',
      name: 'name',
      description: 'description',
      clearDefaultThreshold: true,
      evaluationMetricKey: 'evaluationMetricKey',
      defaultThreshold: 0.9,
      defaultVariationKey: 'defaultVariationKey',
      isInverted: true,
      tags: ['tags', 'tags'],
    },
  },
)

export const AIConfigVariationsResponseSchema = t.Object(
  {
    items: t.Array(AIConfigVariationSchema, { description: 'The items on this page' }),
    totalCount: t.Integer({ maximum: 9007199254740991, description: 'The total number of items' }),
  },
  {
    example: {
      totalCount: 0,
      items: [
        {
          judgeConfiguration: {
            judges: [
              { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
              { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
            ],
          },
          instructions: 'instructions',
          color: 'color',
          _links: { parent: { href: 'href', type: 'type' } },
          description: 'description',
          modelConfigKey: 'OpenAI.gpt-4.1',
          judgingConfigKeys: ['judgingConfigKeys', 'judgingConfigKeys'],
          version: 5,
          tools: [
            { customParameters: { key: '' }, version: 7, key: 'key' },
            { customParameters: { key: '' }, version: 7, key: 'key' },
          ],
          skills: [
            { version: 9, key: 'key' },
            { version: 9, key: 'key' },
          ],
          createdAt: 1,
          _publishedAt: 2,
          _archivedAt: 5,
          classifiers: [
            { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
            { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
          ],
          name: 'name',
          messages: [
            { role: 'role', content: 'content' },
            { role: 'role', content: 'content' },
          ],
          comment: 'comment',
          model: '{}',
          _id: '_id',
          state: 'published',
          outputFormat: { key: '' },
          key: 'key',
          modelConfigVersion: 6,
        },
        {
          judgeConfiguration: {
            judges: [
              { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
              { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
            ],
          },
          instructions: 'instructions',
          color: 'color',
          _links: { parent: { href: 'href', type: 'type' } },
          description: 'description',
          modelConfigKey: 'OpenAI.gpt-4.1',
          judgingConfigKeys: ['judgingConfigKeys', 'judgingConfigKeys'],
          version: 5,
          tools: [
            { customParameters: { key: '' }, version: 7, key: 'key' },
            { customParameters: { key: '' }, version: 7, key: 'key' },
          ],
          skills: [
            { version: 9, key: 'key' },
            { version: 9, key: 'key' },
          ],
          createdAt: 1,
          _publishedAt: 2,
          _archivedAt: 5,
          classifiers: [
            { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
            { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
          ],
          name: 'name',
          messages: [
            { role: 'role', content: 'content' },
            { role: 'role', content: 'content' },
          ],
          comment: 'comment',
          model: '{}',
          _id: '_id',
          state: 'published',
          outputFormat: { key: '' },
          key: 'key',
          modelConfigVersion: 6,
        },
      ],
    },
  },
)

export const AIConfigVariationPatchSchema = t.Object(
  {
    classifiers: t.Optional(
      t.Array(ClassifierSchema, {
        description:
          'Replaces classifier rules on a judge variation. An empty array clears them. When this array is\nnon-empty, messages must be empty.\n',
      }),
    ),
    comment: t.Optional(
      t.String({ description: 'Human-readable description of what this patch changes' }),
    ),
    description: t.Optional(
      t.String({ description: 'Description for agent when the config is in agent mode.' }),
    ),
    instructions: t.Optional(
      t.String({ description: 'Instructions for agent when the config is in agent mode.' }),
    ),
    messages: t.Optional(
      t.Array(MessageSchema, { description: 'The prompt messages for this variation' }),
    ),
    model: t.Optional(
      t.Object(
        {},
        {
          description:
            'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
        },
      ),
    ),
    modelConfigKey: t.Optional(
      t.String({
        example: 'OpenAI.gpt-4.1',
        description:
          "The key that GET /api/v2/projects/{projectKey}/ai-configs/model-configs returns for the\nmodel config. Do not use a custom model config's ID, which is the provider model ID.\n",
      }),
    ),
    modelConfigVersion: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          "The exact model config version to set this variation to. Requires modelConfigKey to be\nset (either in this patch or already on the variation), and the version must exist for\nthat model config. When omitted, the variation keeps the version it is currently set to,\nunless the patch changes modelConfigKey, in which case the variation records the new\nmodel config's current (latest) version.\n",
      }),
    ),
    name: t.Optional(t.String({ description: 'A human-readable name for the variation' })),
    outputFormat: t.Optional(
      t.Object(
        {},
        { description: 'JSON Schema defining the structured output format for the variation.' },
      ),
    ),
    published: t.Optional(
      t.Boolean({ description: 'Whether to publish this version of the variation' }),
    ),
    state: t.Optional(
      t.UnionEnum(['archived', 'published'], {
        example: 'archived',
        description:
          'The state to move the variation to. Omit this field to keep the current state.\n- `archived`: Archive a published variation. You cannot archive a variation that is already archived. You also cannot archive the only variation of an agent config. An agent config itself cannot be archived.\n- `published`: Restore an archived variation. You cannot publish a variation that is already published.\n',
        default: undefined,
      }),
    ),
    tools: t.Optional(
      t.Array(VariationToolPostSchema, {
        description:
          'List of tools to use for this variation. The latest version of the tool will be used.',
      }),
    ),
    toolKeys: t.Optional(
      t.Array(t.String(), {
        description:
          'List of tool keys to use for this variation. The latest version of the tool will be used.',
      }),
    ),
    skills: t.Optional(
      t.Array(VariationSkillPostSchema, {
        description:
          'List of agent skills to attach to this variation. Replaces the current attachments.',
      }),
    ),
    judgeConfiguration: t.Optional(JudgeConfigurationSchema),
  },
  {
    example: {
      judgeConfiguration: {
        judges: [
          { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
          { samplingRate: 0.36160767, judgeConfigKey: 'judgeConfigKey' },
        ],
      },
      instructions: 'instructions',
      description: 'description',
      published: true,
      modelConfigKey: 'OpenAI.gpt-4.1',
      tools: [
        { version: 6, key: 'key' },
        { version: 6, key: 'key' },
      ],
      skills: [
        { version: 1, key: 'key' },
        { version: 1, key: 'key' },
      ],
      toolKeys: ['toolKeys', 'toolKeys'],
      classifiers: [
        { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
        { instructions: 'instructions', criteria: '', type: 'bool', key: 'key' },
      ],
      name: 'name',
      messages: [
        { role: 'role', content: 'content' },
        { role: 'role', content: 'content' },
      ],
      comment: 'comment',
      model: '{}',
      state: 'archived',
      outputFormat: { key: '' },
      modelConfigVersion: 1,
    },
  },
)

export const ModelConfigSchema = t.Object(
  {
    _access: t.Optional(AiConfigsAccessSchema),
    _maintainer: t.Optional(AIConfigMaintainerSchema),
    name: t.String({ example: 'GPT Image 2', description: 'Human-readable name of the model' }),
    key: t.String({
      example: 'OpenAI.gpt-image-2',
      description:
        'Unique key for the model config in the project, in the format `Provider.model-id`. Use this value as `modelConfigKey` on a config variation.',
    }),
    id: t.String({
      example: 'gpt-image-2',
      description:
        "Model ID that the provider's API uses. This is different from `key`. Use this value as `modelName` on a config variation.",
    }),
    icon: t.Optional(t.String({ example: 'openai', description: 'Icon for the model' })),
    provider: t.Optional(
      t.String({
        example: 'OpenAI',
        description: 'Provider for the model. Matches the provider prefix of `key`.',
      }),
    ),
    global: t.Boolean({
      description:
        'Whether the model is in the LaunchDarkly global catalog. Global models are read-only. Model configs that you create are always custom, with `global` set to `false`.',
    }),
    params: t.Optional(
      t.Object(
        {},
        {
          description:
            'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
        },
      ),
    ),
    customParams: t.Optional(
      t.Object(
        {},
        {
          description:
            'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
        },
      ),
    ),
    tags: t.Array(t.String(), {
      example: ['image'],
      description: 'Tags for the model config. Tags can be used in custom role policies.',
    }),
    version: t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description:
        'Version of the model config. Starts at 1, and each update that changes the model config adds a new version.',
    }),
    costPerInputToken: t.Optional(
      t.Number({ format: 'double', example: 0.000005, description: 'Cost per input token in USD' }),
    ),
    costPerOutputToken: t.Optional(
      t.Number({ format: 'double', example: 0.00004, description: 'Cost per output token in USD' }),
    ),
    costPerCachedInputToken: t.Optional(
      t.Number({
        format: 'double',
        example: 0.00000125,
        description: 'Cost per cached input token in USD',
      }),
    ),
    isRestricted: t.Boolean({
      description:
        "Whether the model is on the project's restricted list. Config variations cannot select a restricted model. To change this, use the add or remove restricted models endpoints.",
    }),
    usedInCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of distinct AgentControl configs that reference this model',
      }),
    ),
  },
  {
    example: {
      costPerOutputToken: 0.00004,
      _maintainer: { kind: 'kind' },
      costPerInputToken: 0.000005,
      customParams: '{}',
      icon: 'openai',
      global: true,
      params: '{}',
      version: 2,
      tags: ['image'],
      _access: {
        allowed: [
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
        ],
        denied: [
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
        ],
      },
      usedInCount: 0,
      provider: 'OpenAI',
      name: 'GPT Image 2',
      id: 'gpt-image-2',
      isRestricted: true,
      key: 'OpenAI.gpt-image-2',
      costPerCachedInputToken: 0.00000125,
    },
  },
)

export const ModelConfigsSchema = t.Object(
  {
    _links: t.Optional(PaginatedLinksSchema),
    items: t.Array(ModelConfigSchema, { description: 'The items on this page' }),
    totalCount: t.Integer({ maximum: 9007199254740991, description: 'The total number of items' }),
  },
  {
    example: {
      _links: {
        next: { href: 'href', type: 'type' },
        last: { href: 'href', type: 'type' },
        prev: { href: 'href', type: 'type' },
        self: { href: 'href', type: 'type' },
        first: { href: 'href', type: 'type' },
      },
      totalCount: 0,
      items: [
        {
          costPerOutputToken: 0.00004,
          _maintainer: { kind: 'kind' },
          costPerInputToken: 0.000005,
          customParams: '{}',
          icon: 'openai',
          global: true,
          params: '{}',
          version: 2,
          tags: ['image'],
          _access: {
            allowed: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
            denied: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
          },
          usedInCount: 0,
          provider: 'OpenAI',
          name: 'GPT Image 2',
          id: 'gpt-image-2',
          isRestricted: true,
          key: 'OpenAI.gpt-image-2',
          costPerCachedInputToken: 0.00000125,
        },
        {
          costPerOutputToken: 0.00004,
          _maintainer: { kind: 'kind' },
          costPerInputToken: 0.000005,
          customParams: '{}',
          icon: 'openai',
          global: true,
          params: '{}',
          version: 2,
          tags: ['image'],
          _access: {
            allowed: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
            denied: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
          },
          usedInCount: 0,
          provider: 'OpenAI',
          name: 'GPT Image 2',
          id: 'gpt-image-2',
          isRestricted: true,
          key: 'OpenAI.gpt-image-2',
          costPerCachedInputToken: 0.00000125,
        },
      ],
    },
  },
)

export const ModelConfigPostSchema = t.Object(
  {
    name: t.String({ example: 'GPT Image 2', description: 'Human readable name of the model' }),
    key: t.String({
      example: 'OpenAI.gpt-image-2',
      description:
        'Unique key for the model config in the project, in the format `Provider.model-id`. Config variations reject other formats. Keys of global catalog models are reserved.',
    }),
    id: t.String({
      example: 'gpt-image-2',
      description: "Model ID that the provider's API uses. Cannot be changed after creation.",
    }),
    maintainerId: t.Optional(
      t.String({
        example: '507f1f77bcf86cd799439011',
        description:
          'The member ID of the maintainer. Not applied on create. To set the maintainer, update the model config after you create it.',
      }),
    ),
    maintainerTeamKey: t.Optional(
      t.String({
        example: 'example-team-key',
        description:
          'The key of the team that maintains the model config. Not applied on create. To set the maintainer, update the model config after you create it.',
      }),
    ),
    icon: t.Optional(t.String({ example: 'openai', description: 'Icon for the model' })),
    provider: t.Optional(
      t.String({
        example: 'OpenAI',
        description:
          'Provider for the model. Use the provider prefix of `key`. Cannot be changed after creation.',
      }),
    ),
    params: t.Optional(
      t.Object(
        {},
        {
          description:
            'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
        },
      ),
    ),
    customParams: t.Optional(
      t.Object(
        {},
        {
          description:
            'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
        },
      ),
    ),
    tags: t.Optional(
      t.Array(t.String(), { example: ['image'], description: 'Tags for the model config' }),
    ),
    costPerInputToken: t.Optional(
      t.Number({ format: 'double', example: 0.000005, description: 'Cost per input token in USD' }),
    ),
    costPerOutputToken: t.Optional(
      t.Number({ format: 'double', example: 0.00004, description: 'Cost per output token in USD' }),
    ),
    costPerCachedInputToken: t.Optional(
      t.Number({
        format: 'double',
        example: 0.00000125,
        description: 'Cost per cached input token in USD',
      }),
    ),
  },
  {
    example: {
      costPerOutputToken: 0.00004,
      costPerInputToken: 0.000005,
      customParams: '{}',
      maintainerTeamKey: 'example-team-key',
      icon: 'openai',
      params: '{}',
      tags: ['image'],
      maintainerId: '507f1f77bcf86cd799439011',
      provider: 'OpenAI',
      name: 'GPT Image 2',
      id: 'gpt-image-2',
      key: 'OpenAI.gpt-image-2',
      costPerCachedInputToken: 0.00000125,
    },
  },
)

export const ModelConfigPatchSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          'Immutable provider model identifier. To use a different model identifier, create a new model config.',
      }),
    ),
    provider: t.Optional(
      t.String({
        description:
          'Immutable model provider. To use a different provider, create a new model config.',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'GPT Image 2', description: 'Human-readable name of the model' }),
    ),
    costPerInputToken: t.Optional(
      t.Number({ format: 'double', example: 0.000005, description: 'Cost per input token in USD' }),
    ),
    costPerOutputToken: t.Optional(
      t.Number({ format: 'double', example: 0.00004, description: 'Cost per output token in USD' }),
    ),
    costPerCachedInputToken: t.Optional(
      t.Number({
        format: 'double',
        example: 0.00000125,
        description: 'Cost per cached input token in USD',
      }),
    ),
    params: t.Optional(
      t.Object(
        {},
        {
          description:
            'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
        },
      ),
    ),
    customParams: t.Optional(
      t.Object(
        {},
        {
          description:
            'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
        },
      ),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        example: ['image'],
        description: 'Tags for the model config. Replaces the current tags.',
      }),
    ),
    maintainerId: t.Optional(
      t.String({
        example: '507f1f77bcf86cd799439011',
        description:
          'The member ID of the new maintainer. Set `maintainerId` or `maintainerTeamKey`, not both. An empty string removes the maintainer.',
      }),
    ),
    maintainerTeamKey: t.Optional(
      t.String({
        example: 'example-team-key',
        description:
          'The key of the team to set as the new maintainer. Set `maintainerId` or `maintainerTeamKey`, not both.',
      }),
    ),
  },
  {
    example: {
      costPerOutputToken: 0.00004,
      maintainerId: '507f1f77bcf86cd799439011',
      costPerInputToken: 0.000005,
      provider: 'provider',
      customParams: '{}',
      name: 'GPT Image 2',
      maintainerTeamKey: 'example-team-key',
      id: 'id',
      params: '{}',
      costPerCachedInputToken: 0.00000125,
      tags: ['image'],
    },
    description:
      'Fields to update. Omitted fields keep their current values. `params`, `customParams`, and `tags` replace the current values. Global model configs cannot be updated.',
  },
)

export const RestrictedModelsRequestSchema = t.Object(
  {
    keys: t.Array(t.String(), {
      example: ['OpenAI.gpt-image-2'],
      description:
        'Model config keys, not provider model IDs. Get keys from the list AI model configs endpoint.',
    }),
  },
  { example: { keys: ['OpenAI.gpt-image-2'] } },
)

export const RestrictedModelErrorSchema = t.Object(
  {
    key: t.String({
      example: 'OpenAI.gpt-image-2',
      description: 'The model config key that was not added',
    }),
    message: t.String({
      example: 'key is already in use',
      description:
        'Why the key was not added. A key that a config variation uses cannot be restricted. Move those variations to a different model first.',
    }),
    code: t.Integer({
      maximum: 9007199254740991,
      example: 400,
      description:
        'HTTP status code for this key. `400` means a config variation uses the key. `404` means the key does not exist in the project.',
    }),
  },
  { example: { code: 400, message: 'key is already in use', key: 'OpenAI.gpt-image-2' } },
)

export const RestrictedModelsResponseSchema = t.Object(
  {
    successes: t.Array(t.String(), {
      example: ['OpenAI.gpt-image-2'],
      description: 'Model config keys that were added to the restricted list',
    }),
    errors: t.Array(RestrictedModelErrorSchema, {
      description: 'Model config keys that were not added, with the reason for each key',
    }),
  },
  {
    example: {
      successes: ['OpenAI.gpt-image-2'],
      errors: [
        { code: 400, message: 'key is already in use', key: 'OpenAI.gpt-image-2' },
        { code: 400, message: 'key is already in use', key: 'OpenAI.gpt-image-2' },
      ],
    },
  },
)

export const AIConfigTargetingDefaultsSchema = t.Object(
  {
    onVariation: t.Integer({
      maximum: 9007199254740991,
      description: 'Index of the variation served when targeting is on',
    }),
    offVariation: t.Integer({
      maximum: 9007199254740991,
      description: 'Index of the variation served when targeting is off',
    }),
  },
  { example: { onVariation: 6, offVariation: 1 } },
)

export const AIConfigTargetingEnvironmentTargetSchema = t.Object(
  {
    contextKind: t.String({ description: 'The context kind' }),
    values: t.Array(t.String(), { description: 'The context keys to target' }),
    variation: t.Integer({
      maximum: 9007199254740991,
      description: 'Index of the variation to serve',
    }),
  },
  { example: { values: ['values', 'values'], contextKind: 'contextKind', variation: 5 } },
)

export const AIConfigTargetingEnvironmentFallthroughRolloutExperimentationAllocationSchema =
  t.Object(
    {
      canReshuffle: t.Boolean({ description: 'Whether contexts can be reassigned to new buckets' }),
      defaultVariation: t.Integer({
        maximum: 9007199254740991,
        description: 'Index of the default variation',
      }),
      type: t.String({ description: 'The allocation type' }),
    },
    { example: { defaultVariation: 2, canReshuffle: true, type: 'type' } },
  )

export const AIConfigTargetingEnvironmentFallthroughRolloutVariationSchema = t.Object(
  {
    _untracked: t.Optional(
      t.Boolean({ description: 'Whether this variation is excluded from experiment tracking' }),
    ),
    variation: t.Integer({ maximum: 9007199254740991, description: 'Index of the variation' }),
    weight: t.Integer({
      maximum: 9007199254740991,
      description: 'The weight of this variation, in thousandths of a percent',
    }),
  },
  { example: { weight: 3, _untracked: true, variation: 9 } },
)

export const AIConfigTargetingEnvironmentFallthroughRolloutSchema = t.Object(
  {
    bucketBy: t.Optional(
      t.String({ description: 'The context attribute used to bucket contexts' }),
    ),
    contextKind: t.String({ description: 'The context kind used to bucket contexts' }),
    experimentAllocation: t.Optional(
      AIConfigTargetingEnvironmentFallthroughRolloutExperimentationAllocationSchema,
    ),
    seed: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The seed used for bucketing' }),
    ),
    variations: t.Array(AIConfigTargetingEnvironmentFallthroughRolloutVariationSchema, {
      description: 'The variations and their weights',
    }),
  },
  {
    example: {
      experimentAllocation: { defaultVariation: 2, canReshuffle: true, type: 'type' },
      seed: 7,
      variations: [
        { weight: 3, _untracked: true, variation: 9 },
        { weight: 3, _untracked: true, variation: 9 },
      ],
      contextKind: 'contextKind',
      bucketBy: 'bucketBy',
    },
  },
)

export const AIConfigTargetingEnvironmentFallthroughSchema = t.Object(
  {
    variation: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Index of the variation served by the default rule',
      }),
    ),
    rollout: t.Optional(AIConfigTargetingEnvironmentFallthroughRolloutSchema),
  },
  {
    example: {
      rollout: {
        experimentAllocation: { defaultVariation: 2, canReshuffle: true, type: 'type' },
        seed: 7,
        variations: [
          { weight: 3, _untracked: true, variation: 9 },
          { weight: 3, _untracked: true, variation: 9 },
        ],
        contextKind: 'contextKind',
        bucketBy: 'bucketBy',
      },
      variation: 5,
    },
  },
)

export const AIConfigTargetingEnvironmentRuleClauseSchema = t.Object(
  {
    attribute: t.String({ description: 'The context attribute to match' }),
    contextKind: t.Optional(
      t.String({
        description:
          'The context kind of the attribute to match. Omitted for clauses on the kind attribute, which match the context kind itself.',
      }),
    ),
    id: t.String({ description: 'The clause ID' }),
    negate: t.Boolean({ description: 'Whether to negate the match' }),
    op: t.String({ description: 'The operator to use' }),
    values: t.Array(t.Unknown(), { description: 'The values to match against' }),
  },
  {
    example: {
      op: 'op',
      negate: true,
      values: ['', ''],
      contextKind: 'contextKind',
      attribute: 'attribute',
      id: 'id',
    },
  },
)

export const AIConfigTargetingEnvironmentRuleSchema = t.Object(
  {
    _id: t.String({
      description:
        'The rule ID. Pass it as ruleId in targeting instructions that change this rule.',
    }),
    disabled: t.Optional(
      t.Boolean({
        description: "Whether the rule is disabled. A disabled rule doesn't match any contexts.",
      }),
    ),
    description: t.Optional(t.String({ description: 'The rule description' })),
    clauses: t.Array(AIConfigTargetingEnvironmentRuleClauseSchema, {
      description: 'The clauses a context must match',
    }),
    variation: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Index of the variation served by this rule',
      }),
    ),
    rollout: t.Optional(AIConfigTargetingEnvironmentFallthroughRolloutSchema),
    trackEvents: t.Boolean({
      description: 'Whether to send detailed events for evaluations that match this rule',
    }),
  },
  {
    example: {
      rollout: {
        experimentAllocation: { defaultVariation: 2, canReshuffle: true, type: 'type' },
        seed: 7,
        variations: [
          { weight: 3, _untracked: true, variation: 9 },
          { weight: 3, _untracked: true, variation: 9 },
        ],
        contextKind: 'contextKind',
        bucketBy: 'bucketBy',
      },
      clauses: [
        {
          op: 'op',
          negate: true,
          values: ['', ''],
          contextKind: 'contextKind',
          attribute: 'attribute',
          id: 'id',
        },
        {
          op: 'op',
          negate: true,
          values: ['', ''],
          contextKind: 'contextKind',
          attribute: 'attribute',
          id: 'id',
        },
      ],
      description: 'description',
      disabled: true,
      _id: '_id',
      trackEvents: true,
      variation: 1,
    },
  },
)

export const AIConfigTargetingEnvironmentSchema = t.Object(
  {
    contextTargets: t.Array(AIConfigTargetingEnvironmentTargetSchema, {
      description: 'Individual context targets for non-user context kinds',
    }),
    enabled: t.Boolean({ description: 'Whether targeting is on in this environment' }),
    fallthrough: AIConfigTargetingEnvironmentFallthroughSchema,
    lastModified: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    offVariation: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Index of the variation served when targeting is off',
      }),
    ),
    rules: t.Array(AIConfigTargetingEnvironmentRuleSchema, { description: 'The targeting rules' }),
    targets: t.Array(AIConfigTargetingEnvironmentTargetSchema, {
      description: 'Individual user targets',
    }),
    trackEvents: t.Boolean({ description: 'Whether to send detailed events for all evaluations' }),
    trackEventsFallthrough: t.Boolean({
      description:
        'Whether to send detailed events for evaluations that fall through to the default rule',
    }),
    _environmentName: t.String({ description: 'The environment name' }),
    _version: t.Integer({
      maximum: 9007199254740991,
      description: 'The version of the targeting in this environment',
    }),
  },
  {
    example: {
      trackEventsFallthrough: true,
      _environmentName: '_environmentName',
      contextTargets: [
        { values: ['values', 'values'], contextKind: 'contextKind', variation: 5 },
        { values: ['values', 'values'], contextKind: 'contextKind', variation: 5 },
      ],
      rules: [
        {
          rollout: {
            experimentAllocation: { defaultVariation: 2, canReshuffle: true, type: 'type' },
            seed: 7,
            variations: [
              { weight: 3, _untracked: true, variation: 9 },
              { weight: 3, _untracked: true, variation: 9 },
            ],
            contextKind: 'contextKind',
            bucketBy: 'bucketBy',
          },
          clauses: [
            {
              op: 'op',
              negate: true,
              values: ['', ''],
              contextKind: 'contextKind',
              attribute: 'attribute',
              id: 'id',
            },
            {
              op: 'op',
              negate: true,
              values: ['', ''],
              contextKind: 'contextKind',
              attribute: 'attribute',
              id: 'id',
            },
          ],
          description: 'description',
          disabled: true,
          _id: '_id',
          trackEvents: true,
          variation: 1,
        },
        {
          rollout: {
            experimentAllocation: { defaultVariation: 2, canReshuffle: true, type: 'type' },
            seed: 7,
            variations: [
              { weight: 3, _untracked: true, variation: 9 },
              { weight: 3, _untracked: true, variation: 9 },
            ],
            contextKind: 'contextKind',
            bucketBy: 'bucketBy',
          },
          clauses: [
            {
              op: 'op',
              negate: true,
              values: ['', ''],
              contextKind: 'contextKind',
              attribute: 'attribute',
              id: 'id',
            },
            {
              op: 'op',
              negate: true,
              values: ['', ''],
              contextKind: 'contextKind',
              attribute: 'attribute',
              id: 'id',
            },
          ],
          description: 'description',
          disabled: true,
          _id: '_id',
          trackEvents: true,
          variation: 1,
        },
      ],
      lastModified: 7,
      trackEvents: true,
      fallthrough: {
        rollout: {
          experimentAllocation: { defaultVariation: 2, canReshuffle: true, type: 'type' },
          seed: 7,
          variations: [
            { weight: 3, _untracked: true, variation: 9 },
            { weight: 3, _untracked: true, variation: 9 },
          ],
          contextKind: 'contextKind',
          bucketBy: 'bucketBy',
        },
        variation: 5,
      },
      offVariation: 1,
      targets: [
        { values: ['values', 'values'], contextKind: 'contextKind', variation: 5 },
        { values: ['values', 'values'], contextKind: 'contextKind', variation: 5 },
      ],
      _version: 1,
      enabled: true,
    },
  },
)

export const AiConfigsModificationSchema = t.Object(
  { date: t.Optional(t.Date({ example: '2021-08-05T19:46:31.148Z' })) },
  { example: { date: '2021-08-05T19:46:31.148Z' } },
)

export const AiConfigsMemberSummarySchema = t.Object(
  {
    _links: t.Record(t.String(), AiConfigsLinkSchema, {
      example: {
        self: { href: '/api/v2/members/569f183514f4432160000007', type: 'application/json' },
      },
      description: 'The location and content type of related resources',
    }),
    _id: t.String({ example: '569f183514f4432160000007', description: "The member's ID" }),
    firstName: t.Optional(t.String({ example: 'Ariel', description: "The member's first name" })),
    lastName: t.Optional(t.String({ example: 'Flores', description: "The member's last name" })),
    role: t.String({
      example: 'admin',
      description:
        "The member's base role. If the member has no additional roles, this role will be in effect.",
    }),
    email: t.String({ example: 'ariel@acme.com', description: "The member's email address" }),
  },
  {
    example: {
      firstName: 'Ariel',
      lastName: 'Flores',
      role: 'admin',
      _links: {
        self: { href: '/api/v2/members/569f183514f4432160000007', type: 'application/json' },
      },
      _id: '569f183514f4432160000007',
      email: 'ariel@acme.com',
    },
  },
)

export const AiConfigsFilterSchema = t.Object(
  {
    type: t.UnionEnum(['group', 'contextAttribute', 'eventProperty'], {
      example: 'contextAttribute',
      description: 'Filter type. One of [contextAttribute, eventProperty, group]',
      default: undefined,
    }),
    attribute: t.Optional(
      t.String({
        example: 'country',
        description:
          'If not a group node, the context attribute name or event property name to filter on',
      }),
    ),
    op: t.String(),
    values: t.Array(t.Unknown(), {
      example: ['JP'],
      description: 'The context attribute / event property values or group member nodes',
    }),
    contextKind: t.Optional(
      t.String({
        example: 'user',
        description: 'For context attribute filters, the context kind.',
      }),
    ),
    negate: t.Boolean({
      example: false,
      description: "If set, then take the inverse of the operator. 'in' becomes 'not in'.",
    }),
  },
  {
    example: {
      op: 'op',
      negate: false,
      values: ['JP'],
      contextKind: 'user',
      attribute: 'country',
      type: 'contextAttribute',
    },
  },
)

export const AiConfigsMetricEventDefaultRepSchema = t.Object(
  {
    disabled: t.Optional(
      t.Boolean({
        description:
          'Whether to disable defaulting missing unit events when calculating results. Defaults to false',
      }),
    ),
    value: t.Optional(
      t.Number({
        format: 'double',
        example: 0,
        description:
          'The default value applied to missing unit events. Set to 0 when <code>disabled</code> is false. No other values are currently supported.',
      }),
    ),
  },
  { example: { disabled: true, value: 0 } },
)

export const AiConfigsMetricDataSourceRefRepSchema = t.Object(
  {
    key: t.String(),
    environmentKey: t.Optional(t.String()),
    _name: t.Optional(t.String()),
    _integrationKey: t.Optional(t.String()),
  },
  {
    example: {
      _name: '_name',
      _integrationKey: '_integrationKey',
      key: 'key',
      environmentKey: 'environmentKey',
    },
  },
)

export const AiConfigsMetricDenominatorRepSchema = t.Object(
  {
    eventName: t.Optional(
      t.String({ description: 'The warehouse event column for the denominator' }),
    ),
    isNumeric: t.Optional(
      t.Boolean({ description: 'Whether the denominator aggregates a numeric value' }),
    ),
    unitAggregationType: t.Optional(
      t.String({ description: 'How individual unit values are aggregated for the denominator' }),
    ),
    unitAggregationField: t.Optional(
      t.String({
        description:
          'The column to count distinct values of; required when unitAggregationType is count_distinct',
      }),
    ),
    valueColumn: t.Optional(
      t.String({ description: 'For a numeric denominator, the column holding the numeric value' }),
    ),
    dataSource: t.Optional(AiConfigsMetricDataSourceRefRepSchema),
    filters: t.Optional(AiConfigsFilterSchema),
    windowStartOffset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Start of the measurement window in milliseconds',
      }),
    ),
    windowEndOffset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'End of the measurement window in milliseconds',
      }),
    ),
    winsorLowerPercentile: t.Optional(
      t.Number({ description: 'Lower winsorization percentile in the open interval (0, 100)' }),
    ),
    winsorUpperPercentile: t.Optional(
      t.Number({ description: 'Upper winsorization percentile in the open interval (0, 100)' }),
    ),
    winsorIncludeImputed: t.Optional(
      t.Boolean({
        description: 'When true, the percentile bound calculation includes imputed zeros',
      }),
    ),
  },
  {
    example: {
      isNumeric: true,
      valueColumn: 'valueColumn',
      eventName: 'eventName',
      unitAggregationType: 'unitAggregationType',
      filters: {
        op: 'op',
        negate: false,
        values: ['JP'],
        contextKind: 'user',
        attribute: 'country',
        type: 'contextAttribute',
      },
      unitAggregationField: 'unitAggregationField',
      dataSource: {
        _name: '_name',
        _integrationKey: '_integrationKey',
        key: 'key',
        environmentKey: 'environmentKey',
      },
      windowStartOffset: 9,
      windowEndOffset: 6,
      winsorLowerPercentile: 8.762042012749001,
      winsorUpperPercentile: 9.018348186070783,
      winsorIncludeImputed: true,
    },
  },
)

export const AiConfigsMetricListingRepSchema = t.Object(
  {
    experimentCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'The number of experiments using this metric',
      }),
    ),
    metricGroupCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'The number of metric groups using this metric',
      }),
    ),
    guardedRolloutCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'The number of guarded rollouts using this metric',
      }),
    ),
    releasePolicyCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'The number of release policies using this metric',
      }),
    ),
    environmentReleasePlanCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'The number of environment release plans using this metric',
      }),
    ),
    activeExperimentCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'The number of active experiments using this metric',
      }),
    ),
    activeGuardedRolloutCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The number of active guarded rollouts using this metric',
      }),
    ),
    _id: t.String({ example: '5902deadbeef667524a01290', description: 'The ID of this metric' }),
    _versionId: t.String({
      example: 'version-id-123abc',
      description: 'The version ID of the metric',
    }),
    _version: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1, description: 'Version of the metric' }),
    ),
    key: t.String({
      example: 'metric-key-123abc',
      description: 'A unique key to reference the metric',
    }),
    name: t.String({ example: 'My metric', description: 'A human-friendly name for the metric' }),
    kind: t.UnionEnum(['pageview', 'click', 'custom', 'trace'], {
      example: 'custom',
      description: 'The kind of event the metric tracks',
      default: undefined,
    }),
    _attachedFlagCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'The number of feature flags currently attached to this metric',
      }),
    ),
    _links: t.Record(t.String(), AiConfigsLinkSchema, {
      example: {
        parent: { href: '/api/v2/metrics/my-project', type: 'application/json' },
        self: { href: '/api/v2/metrics/my-project/my-metric', type: 'application/json' },
      },
      description: 'The location and content type of related resources',
    }),
    _site: t.Optional(AiConfigsLinkSchema),
    _access: t.Optional(AiConfigsAccessSchema),
    tags: t.Array(t.String(), { example: [], description: 'Tags for the metric' }),
    _creationDate: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lastModified: t.Optional(AiConfigsModificationSchema),
    maintainerId: t.Optional(
      t.String({
        example: '569fdeadbeef1644facecafe',
        description: 'The ID of the member who maintains this metric',
      }),
    ),
    _maintainer: t.Optional(AiConfigsMemberSummarySchema),
    description: t.Optional(t.String({ description: 'Description of the metric' })),
    category: t.Optional(
      t.String({ example: 'Error monitoring', description: 'The category of the metric' }),
    ),
    isNumeric: t.Optional(
      t.Boolean({
        example: true,
        description:
          'For custom and trace metrics, whether to track numeric changes in value against a baseline (<code>true</code>) or to track a conversion when an end user takes an action (<code>false</code>).',
      }),
    ),
    successCriteria: t.Optional(
      t.UnionEnum(['HigherThanBaseline', 'LowerThanBaseline'], {
        description: 'For custom and trace metrics, the success criteria',
        default: undefined,
      }),
    ),
    unit: t.Optional(
      t.String({ description: 'For numeric custom and trace metrics, the unit of measure' }),
    ),
    eventKey: t.Optional(
      t.String({
        example: 'Order placed',
        description: 'For custom metrics, the event key to use in your code',
      }),
    ),
    randomizationUnits: t.Optional(
      t.Array(t.String(), {
        example: ['user'],
        description: 'Deprecated, use <code>analysisUnits</code> instead.',
        deprecated: true,
      }),
    ),
    analysisUnits: t.Optional(
      t.Array(t.String(), {
        example: ['user'],
        description: 'An array of analysis units allowed for this metric.',
      }),
    ),
    filters: t.Optional(AiConfigsFilterSchema),
    unitAggregationType: t.Optional(
      t.UnionEnum(['average', 'sum', 'count_distinct'], {
        example: 'average',
        description: 'The method by which multiple unit event values are aggregated',
        default: undefined,
      }),
    ),
    analysisType: t.Optional(
      t.UnionEnum(['mean', 'percentile'], {
        example: 'mean',
        description: 'The method for analyzing metric events',
        default: undefined,
      }),
    ),
    percentileValue: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 95,
        description:
          'The percentile for the analysis method. An integer denoting the target percentile between 0 and 100. Required when <code>analysisType</code> is <code>percentile</code>.',
      }),
    ),
    eventDefault: t.Optional(AiConfigsMetricEventDefaultRepSchema),
    dataSource: AiConfigsMetricDataSourceRefRepSchema,
    lastSeen: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    archived: t.Optional(t.Boolean({ description: 'Whether the metric version is archived' })),
    archivedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    selector: t.Optional(t.String({ description: 'For click metrics, the CSS selectors' })),
    urls: t.Optional(t.Array(UrlMatcherSchema)),
    windowStartOffset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "Not yet implemented - The start of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
      }),
    ),
    windowEndOffset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "Not yet implemented - The end of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
      }),
    ),
    winsorLowerPercentile: t.Optional(
      t.Number({
        example: 1,
        description:
          'Lower winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, defines a two-sided clamp range. Otherwise lower-only winsorization.',
      }),
    ),
    winsorUpperPercentile: t.Optional(
      t.Number({
        example: 99.5,
        description:
          'Upper winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, must be greater than winsorLowerPercentile.',
      }),
    ),
    winsorIncludeImputed: t.Optional(
      t.Boolean({
        example: false,
        description:
          "When true, the percentile bound calculation includes imputed zeros. Only meaningful when at least one bound is set and the metric includes units that didn't send events.",
      }),
    ),
    traceQuery: t.Optional(
      t.String({
        example: 'service.name = "checkout"',
        description: 'For trace metrics, the trace query to use for the metric.',
      }),
    ),
    traceValueLocation: t.Optional(
      t.String({
        example: 'duration',
        description: 'For trace metrics, the location in the trace to use for numeric values.',
      }),
    ),
    unitAggregationField: t.Optional(
      t.String({
        description: 'For count_distinct metrics, the column to count distinct values of',
      }),
    ),
    denominator: t.Optional(AiConfigsMetricDenominatorRepSchema),
  },
  {
    example: {
      _links: {
        parent: { href: '/api/v2/metrics/my-project', type: 'application/json' },
        self: { href: '/api/v2/metrics/my-project/my-metric', type: 'application/json' },
      },
      activeExperimentCount: 2,
      windowEndOffset: 9,
      randomizationUnits: ['user'],
      guardedRolloutCount: 0,
      _access: {
        allowed: [
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
        ],
        denied: [
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
        ],
      },
      _version: 1,
      unitAggregationField: 'unitAggregationField',
      percentileValue: 95,
      traceQuery: 'service.name = "checkout"',
      kind: 'custom',
      _attachedFlagCount: 0,
      metricGroupCount: 0,
      _creationDate: 7,
      windowStartOffset: 5,
      tags: [],
      winsorIncludeImputed: false,
      denominator: {
        isNumeric: true,
        valueColumn: 'valueColumn',
        eventName: 'eventName',
        unitAggregationType: 'unitAggregationType',
        filters: {
          op: 'op',
          negate: false,
          values: ['JP'],
          contextKind: 'user',
          attribute: 'country',
          type: 'contextAttribute',
        },
        unitAggregationField: 'unitAggregationField',
        dataSource: {
          _name: '_name',
          _integrationKey: '_integrationKey',
          key: 'key',
          environmentKey: 'environmentKey',
        },
        windowStartOffset: 9,
        windowEndOffset: 6,
        winsorLowerPercentile: 8.762042012749001,
        winsorUpperPercentile: 9.018348186070783,
        winsorIncludeImputed: true,
      },
      maintainerId: '569fdeadbeef1644facecafe',
      unit: 'unit',
      lastSeen: 1,
      isNumeric: true,
      experimentCount: 0,
      name: 'My metric',
      _id: '5902deadbeef667524a01290',
      lastModified: { date: '2021-08-05T19:46:31.148Z' },
      dataSource: {
        _name: '_name',
        _integrationKey: '_integrationKey',
        key: 'key',
        environmentKey: 'environmentKey',
      },
      winsorUpperPercentile: 99.5,
      _maintainer: {
        firstName: 'Ariel',
        lastName: 'Flores',
        role: 'admin',
        _links: {
          self: { href: '/api/v2/members/569f183514f4432160000007', type: 'application/json' },
        },
        _id: '569f183514f4432160000007',
        email: 'ariel@acme.com',
      },
      description: 'description',
      activeGuardedRolloutCount: 1,
      archived: true,
      urls: [null, null],
      _site: { href: 'href', type: 'type' },
      analysisUnits: ['user'],
      selector: 'selector',
      winsorLowerPercentile: 1,
      key: 'metric-key-123abc',
      traceValueLocation: 'duration',
      filters: {
        op: 'op',
        negate: false,
        values: ['JP'],
        contextKind: 'user',
        attribute: 'country',
        type: 'contextAttribute',
      },
      environmentReleasePlanCount: 0,
      eventDefault: { disabled: true, value: 0 },
      archivedAt: 4,
      successCriteria: 'HigherThanBaseline',
      releasePolicyCount: 0,
      _versionId: 'version-id-123abc',
      eventKey: 'Order placed',
      unitAggregationType: 'average',
      category: 'Error monitoring',
      analysisType: 'mean',
    },
  },
)

export const AiConfigsExperimentEnabledPeriodRepSchema = t.Object(
  {
    startDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    stopDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { example: { startDate: 6, stopDate: 1 } },
)

export const AiConfigsExperimentEnvironmentSettingRepSchema = t.Object(
  {
    startDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    stopDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    enabledPeriods: t.Optional(t.Array(AiConfigsExperimentEnabledPeriodRepSchema)),
  },
  {
    example: {
      startDate: 6,
      stopDate: 3,
      enabledPeriods: [
        { startDate: 6, stopDate: 1 },
        { startDate: 6, stopDate: 1 },
      ],
    },
  },
)

export const AiConfigsLegacyExperimentRepSchema = t.Object(
  {
    metricKey: t.Optional(t.String({ example: 'my-metric' })),
    _metric: t.Optional(AiConfigsMetricListingRepSchema),
    environments: t.Optional(
      t.Array(t.String(), { example: ['production', 'test', 'my-environment'] }),
    ),
    _environmentSettings: t.Optional(
      t.Record(t.String(), AiConfigsExperimentEnvironmentSettingRepSchema),
    ),
  },
  {
    example: {
      metricKey: 'my-metric',
      environments: ['production', 'test', 'my-environment'],
      _environmentSettings: {
        key: {
          startDate: 6,
          stopDate: 3,
          enabledPeriods: [
            { startDate: 6, stopDate: 1 },
            { startDate: 6, stopDate: 1 },
          ],
        },
      },
      _metric: {
        _links: {
          parent: { href: '/api/v2/metrics/my-project', type: 'application/json' },
          self: { href: '/api/v2/metrics/my-project/my-metric', type: 'application/json' },
        },
        activeExperimentCount: 2,
        windowEndOffset: 9,
        randomizationUnits: ['user'],
        guardedRolloutCount: 0,
        _access: {
          allowed: [
            {
              reason: {
                role_name: 'role_name',
                notActions: [null, null],
                notResources: ['notResources', 'notResources'],
                effect: 'allow',
                resources: ['proj/*:env/*;qa_*:/flag/*'],
                actions: ['*'],
              },
              action: 'action',
            },
            {
              reason: {
                role_name: 'role_name',
                notActions: [null, null],
                notResources: ['notResources', 'notResources'],
                effect: 'allow',
                resources: ['proj/*:env/*;qa_*:/flag/*'],
                actions: ['*'],
              },
              action: 'action',
            },
          ],
          denied: [
            {
              reason: {
                role_name: 'role_name',
                notActions: [null, null],
                notResources: ['notResources', 'notResources'],
                effect: 'allow',
                resources: ['proj/*:env/*;qa_*:/flag/*'],
                actions: ['*'],
              },
              action: 'action',
            },
            {
              reason: {
                role_name: 'role_name',
                notActions: [null, null],
                notResources: ['notResources', 'notResources'],
                effect: 'allow',
                resources: ['proj/*:env/*;qa_*:/flag/*'],
                actions: ['*'],
              },
              action: 'action',
            },
          ],
        },
        _version: 1,
        unitAggregationField: 'unitAggregationField',
        percentileValue: 95,
        traceQuery: 'service.name = "checkout"',
        kind: 'custom',
        _attachedFlagCount: 0,
        metricGroupCount: 0,
        _creationDate: 7,
        windowStartOffset: 5,
        tags: [],
        winsorIncludeImputed: false,
        denominator: {
          isNumeric: true,
          valueColumn: 'valueColumn',
          eventName: 'eventName',
          unitAggregationType: 'unitAggregationType',
          filters: {
            op: 'op',
            negate: false,
            values: ['JP'],
            contextKind: 'user',
            attribute: 'country',
            type: 'contextAttribute',
          },
          unitAggregationField: 'unitAggregationField',
          dataSource: {
            _name: '_name',
            _integrationKey: '_integrationKey',
            key: 'key',
            environmentKey: 'environmentKey',
          },
          windowStartOffset: 9,
          windowEndOffset: 6,
          winsorLowerPercentile: 8.762042012749001,
          winsorUpperPercentile: 9.018348186070783,
          winsorIncludeImputed: true,
        },
        maintainerId: '569fdeadbeef1644facecafe',
        unit: 'unit',
        lastSeen: 1,
        isNumeric: true,
        experimentCount: 0,
        name: 'My metric',
        _id: '5902deadbeef667524a01290',
        lastModified: { date: '2021-08-05T19:46:31.148Z' },
        dataSource: {
          _name: '_name',
          _integrationKey: '_integrationKey',
          key: 'key',
          environmentKey: 'environmentKey',
        },
        winsorUpperPercentile: 99.5,
        _maintainer: {
          firstName: 'Ariel',
          lastName: 'Flores',
          role: 'admin',
          _links: {
            self: { href: '/api/v2/members/569f183514f4432160000007', type: 'application/json' },
          },
          _id: '569f183514f4432160000007',
          email: 'ariel@acme.com',
        },
        description: 'description',
        activeGuardedRolloutCount: 1,
        archived: true,
        urls: [null, null],
        _site: { href: 'href', type: 'type' },
        analysisUnits: ['user'],
        selector: 'selector',
        winsorLowerPercentile: 1,
        key: 'metric-key-123abc',
        traceValueLocation: 'duration',
        filters: {
          op: 'op',
          negate: false,
          values: ['JP'],
          contextKind: 'user',
          attribute: 'country',
          type: 'contextAttribute',
        },
        environmentReleasePlanCount: 0,
        eventDefault: { disabled: true, value: 0 },
        archivedAt: 4,
        successCriteria: 'HigherThanBaseline',
        releasePolicyCount: 0,
        _versionId: 'version-id-123abc',
        eventKey: 'Order placed',
        unitAggregationType: 'average',
        category: 'Error monitoring',
        analysisType: 'mean',
      },
    },
  },
)

export const AiConfigsExperimentInfoRepSchema = t.Object(
  {
    baselineIdx: t.Integer({ maximum: 9007199254740991 }),
    items: t.Array(AiConfigsLegacyExperimentRepSchema),
  },
  {
    example: {
      baselineIdx: 6,
      items: [
        {
          metricKey: 'my-metric',
          environments: ['production', 'test', 'my-environment'],
          _environmentSettings: {
            key: {
              startDate: 6,
              stopDate: 3,
              enabledPeriods: [
                { startDate: 6, stopDate: 1 },
                { startDate: 6, stopDate: 1 },
              ],
            },
          },
          _metric: {
            _links: {
              parent: { href: '/api/v2/metrics/my-project', type: 'application/json' },
              self: { href: '/api/v2/metrics/my-project/my-metric', type: 'application/json' },
            },
            activeExperimentCount: 2,
            windowEndOffset: 9,
            randomizationUnits: ['user'],
            guardedRolloutCount: 0,
            _access: {
              allowed: [
                {
                  reason: {
                    role_name: 'role_name',
                    notActions: [null, null],
                    notResources: ['notResources', 'notResources'],
                    effect: 'allow',
                    resources: ['proj/*:env/*;qa_*:/flag/*'],
                    actions: ['*'],
                  },
                  action: 'action',
                },
                {
                  reason: {
                    role_name: 'role_name',
                    notActions: [null, null],
                    notResources: ['notResources', 'notResources'],
                    effect: 'allow',
                    resources: ['proj/*:env/*;qa_*:/flag/*'],
                    actions: ['*'],
                  },
                  action: 'action',
                },
              ],
              denied: [
                {
                  reason: {
                    role_name: 'role_name',
                    notActions: [null, null],
                    notResources: ['notResources', 'notResources'],
                    effect: 'allow',
                    resources: ['proj/*:env/*;qa_*:/flag/*'],
                    actions: ['*'],
                  },
                  action: 'action',
                },
                {
                  reason: {
                    role_name: 'role_name',
                    notActions: [null, null],
                    notResources: ['notResources', 'notResources'],
                    effect: 'allow',
                    resources: ['proj/*:env/*;qa_*:/flag/*'],
                    actions: ['*'],
                  },
                  action: 'action',
                },
              ],
            },
            _version: 1,
            unitAggregationField: 'unitAggregationField',
            percentileValue: 95,
            traceQuery: 'service.name = "checkout"',
            kind: 'custom',
            _attachedFlagCount: 0,
            metricGroupCount: 0,
            _creationDate: 7,
            windowStartOffset: 5,
            tags: [],
            winsorIncludeImputed: false,
            denominator: {
              isNumeric: true,
              valueColumn: 'valueColumn',
              eventName: 'eventName',
              unitAggregationType: 'unitAggregationType',
              filters: {
                op: 'op',
                negate: false,
                values: ['JP'],
                contextKind: 'user',
                attribute: 'country',
                type: 'contextAttribute',
              },
              unitAggregationField: 'unitAggregationField',
              dataSource: {
                _name: '_name',
                _integrationKey: '_integrationKey',
                key: 'key',
                environmentKey: 'environmentKey',
              },
              windowStartOffset: 9,
              windowEndOffset: 6,
              winsorLowerPercentile: 8.762042012749001,
              winsorUpperPercentile: 9.018348186070783,
              winsorIncludeImputed: true,
            },
            maintainerId: '569fdeadbeef1644facecafe',
            unit: 'unit',
            lastSeen: 1,
            isNumeric: true,
            experimentCount: 0,
            name: 'My metric',
            _id: '5902deadbeef667524a01290',
            lastModified: { date: '2021-08-05T19:46:31.148Z' },
            dataSource: {
              _name: '_name',
              _integrationKey: '_integrationKey',
              key: 'key',
              environmentKey: 'environmentKey',
            },
            winsorUpperPercentile: 99.5,
            _maintainer: {
              firstName: 'Ariel',
              lastName: 'Flores',
              role: 'admin',
              _links: {
                self: {
                  href: '/api/v2/members/569f183514f4432160000007',
                  type: 'application/json',
                },
              },
              _id: '569f183514f4432160000007',
              email: 'ariel@acme.com',
            },
            description: 'description',
            activeGuardedRolloutCount: 1,
            archived: true,
            urls: [null, null],
            _site: { href: 'href', type: 'type' },
            analysisUnits: ['user'],
            selector: 'selector',
            winsorLowerPercentile: 1,
            key: 'metric-key-123abc',
            traceValueLocation: 'duration',
            filters: {
              op: 'op',
              negate: false,
              values: ['JP'],
              contextKind: 'user',
              attribute: 'country',
              type: 'contextAttribute',
            },
            environmentReleasePlanCount: 0,
            eventDefault: { disabled: true, value: 0 },
            archivedAt: 4,
            successCriteria: 'HigherThanBaseline',
            releasePolicyCount: 0,
            _versionId: 'version-id-123abc',
            eventKey: 'Order placed',
            unitAggregationType: 'average',
            category: 'Error monitoring',
            analysisType: 'mean',
          },
        },
        {
          metricKey: 'my-metric',
          environments: ['production', 'test', 'my-environment'],
          _environmentSettings: {
            key: {
              startDate: 6,
              stopDate: 3,
              enabledPeriods: [
                { startDate: 6, stopDate: 1 },
                { startDate: 6, stopDate: 1 },
              ],
            },
          },
          _metric: {
            _links: {
              parent: { href: '/api/v2/metrics/my-project', type: 'application/json' },
              self: { href: '/api/v2/metrics/my-project/my-metric', type: 'application/json' },
            },
            activeExperimentCount: 2,
            windowEndOffset: 9,
            randomizationUnits: ['user'],
            guardedRolloutCount: 0,
            _access: {
              allowed: [
                {
                  reason: {
                    role_name: 'role_name',
                    notActions: [null, null],
                    notResources: ['notResources', 'notResources'],
                    effect: 'allow',
                    resources: ['proj/*:env/*;qa_*:/flag/*'],
                    actions: ['*'],
                  },
                  action: 'action',
                },
                {
                  reason: {
                    role_name: 'role_name',
                    notActions: [null, null],
                    notResources: ['notResources', 'notResources'],
                    effect: 'allow',
                    resources: ['proj/*:env/*;qa_*:/flag/*'],
                    actions: ['*'],
                  },
                  action: 'action',
                },
              ],
              denied: [
                {
                  reason: {
                    role_name: 'role_name',
                    notActions: [null, null],
                    notResources: ['notResources', 'notResources'],
                    effect: 'allow',
                    resources: ['proj/*:env/*;qa_*:/flag/*'],
                    actions: ['*'],
                  },
                  action: 'action',
                },
                {
                  reason: {
                    role_name: 'role_name',
                    notActions: [null, null],
                    notResources: ['notResources', 'notResources'],
                    effect: 'allow',
                    resources: ['proj/*:env/*;qa_*:/flag/*'],
                    actions: ['*'],
                  },
                  action: 'action',
                },
              ],
            },
            _version: 1,
            unitAggregationField: 'unitAggregationField',
            percentileValue: 95,
            traceQuery: 'service.name = "checkout"',
            kind: 'custom',
            _attachedFlagCount: 0,
            metricGroupCount: 0,
            _creationDate: 7,
            windowStartOffset: 5,
            tags: [],
            winsorIncludeImputed: false,
            denominator: {
              isNumeric: true,
              valueColumn: 'valueColumn',
              eventName: 'eventName',
              unitAggregationType: 'unitAggregationType',
              filters: {
                op: 'op',
                negate: false,
                values: ['JP'],
                contextKind: 'user',
                attribute: 'country',
                type: 'contextAttribute',
              },
              unitAggregationField: 'unitAggregationField',
              dataSource: {
                _name: '_name',
                _integrationKey: '_integrationKey',
                key: 'key',
                environmentKey: 'environmentKey',
              },
              windowStartOffset: 9,
              windowEndOffset: 6,
              winsorLowerPercentile: 8.762042012749001,
              winsorUpperPercentile: 9.018348186070783,
              winsorIncludeImputed: true,
            },
            maintainerId: '569fdeadbeef1644facecafe',
            unit: 'unit',
            lastSeen: 1,
            isNumeric: true,
            experimentCount: 0,
            name: 'My metric',
            _id: '5902deadbeef667524a01290',
            lastModified: { date: '2021-08-05T19:46:31.148Z' },
            dataSource: {
              _name: '_name',
              _integrationKey: '_integrationKey',
              key: 'key',
              environmentKey: 'environmentKey',
            },
            winsorUpperPercentile: 99.5,
            _maintainer: {
              firstName: 'Ariel',
              lastName: 'Flores',
              role: 'admin',
              _links: {
                self: {
                  href: '/api/v2/members/569f183514f4432160000007',
                  type: 'application/json',
                },
              },
              _id: '569f183514f4432160000007',
              email: 'ariel@acme.com',
            },
            description: 'description',
            activeGuardedRolloutCount: 1,
            archived: true,
            urls: [null, null],
            _site: { href: 'href', type: 'type' },
            analysisUnits: ['user'],
            selector: 'selector',
            winsorLowerPercentile: 1,
            key: 'metric-key-123abc',
            traceValueLocation: 'duration',
            filters: {
              op: 'op',
              negate: false,
              values: ['JP'],
              contextKind: 'user',
              attribute: 'country',
              type: 'contextAttribute',
            },
            environmentReleasePlanCount: 0,
            eventDefault: { disabled: true, value: 0 },
            archivedAt: 4,
            successCriteria: 'HigherThanBaseline',
            releasePolicyCount: 0,
            _versionId: 'version-id-123abc',
            eventKey: 'Order placed',
            unitAggregationType: 'average',
            category: 'Error monitoring',
            analysisType: 'mean',
          },
        },
      ],
    },
  },
)

export const AIConfigTargetingVariationBooleanSchema = t.Boolean()

export const AIConfigTargetingVariationJSONSchema = t.Object({})

export const AIConfigTargetingVariationNumberSchema = t.Number()

export const AIConfigTargetingVariationStringSchema = t.String()

export const AIConfigTargetingVariationValueSchema = t.Union(
  [
    AIConfigTargetingVariationBooleanSchema,
    AIConfigTargetingVariationJSONSchema,
    AIConfigTargetingVariationNumberSchema,
    AIConfigTargetingVariationStringSchema,
  ],
  { description: 'The variation value' },
)

export const AIConfigTargetingVariationSchema = t.Object(
  {
    _id: t.String({ description: 'The variation ID' }),
    description: t.String({ description: 'A description of the variation' }),
    name: t.String({ description: 'The variation name' }),
    value: AIConfigTargetingVariationValueSchema,
  },
  { example: { name: 'name', description: 'description', _id: '_id', value: null } },
)

export const AIConfigTargetingSchema = t.Object(
  {
    createdAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp in milliseconds',
    }),
    defaults: t.Optional(AIConfigTargetingDefaultsSchema),
    environments: t.Record(t.String(), AIConfigTargetingEnvironmentSchema, {
      description: 'Targeting for each environment, keyed by environment key',
    }),
    experiments: AiConfigsExperimentInfoRepSchema,
    key: t.String({ description: 'The agent config key' }),
    name: t.String({ description: 'The agent config name' }),
    tags: t.Array(t.String(), { description: 'Tags for this resource' }),
    variations: t.Array(AIConfigTargetingVariationSchema, {
      description: 'The variations of this agent config',
    }),
    _version: t.Integer({
      maximum: 9007199254740991,
      description: 'The version number of this resource',
    }),
  },
  {
    example: {
      createdAt: 0,
      defaults: { onVariation: 6, offVariation: 1 },
      environments: {
        key: {
          trackEventsFallthrough: true,
          _environmentName: '_environmentName',
          contextTargets: [
            { values: ['values', 'values'], contextKind: 'contextKind', variation: 5 },
            { values: ['values', 'values'], contextKind: 'contextKind', variation: 5 },
          ],
          rules: [
            {
              rollout: {
                experimentAllocation: { defaultVariation: 2, canReshuffle: true, type: 'type' },
                seed: 7,
                variations: [
                  { weight: 3, _untracked: true, variation: 9 },
                  { weight: 3, _untracked: true, variation: 9 },
                ],
                contextKind: 'contextKind',
                bucketBy: 'bucketBy',
              },
              clauses: [
                {
                  op: 'op',
                  negate: true,
                  values: ['', ''],
                  contextKind: 'contextKind',
                  attribute: 'attribute',
                  id: 'id',
                },
                {
                  op: 'op',
                  negate: true,
                  values: ['', ''],
                  contextKind: 'contextKind',
                  attribute: 'attribute',
                  id: 'id',
                },
              ],
              description: 'description',
              disabled: true,
              _id: '_id',
              trackEvents: true,
              variation: 1,
            },
            {
              rollout: {
                experimentAllocation: { defaultVariation: 2, canReshuffle: true, type: 'type' },
                seed: 7,
                variations: [
                  { weight: 3, _untracked: true, variation: 9 },
                  { weight: 3, _untracked: true, variation: 9 },
                ],
                contextKind: 'contextKind',
                bucketBy: 'bucketBy',
              },
              clauses: [
                {
                  op: 'op',
                  negate: true,
                  values: ['', ''],
                  contextKind: 'contextKind',
                  attribute: 'attribute',
                  id: 'id',
                },
                {
                  op: 'op',
                  negate: true,
                  values: ['', ''],
                  contextKind: 'contextKind',
                  attribute: 'attribute',
                  id: 'id',
                },
              ],
              description: 'description',
              disabled: true,
              _id: '_id',
              trackEvents: true,
              variation: 1,
            },
          ],
          lastModified: 7,
          trackEvents: true,
          fallthrough: {
            rollout: {
              experimentAllocation: { defaultVariation: 2, canReshuffle: true, type: 'type' },
              seed: 7,
              variations: [
                { weight: 3, _untracked: true, variation: 9 },
                { weight: 3, _untracked: true, variation: 9 },
              ],
              contextKind: 'contextKind',
              bucketBy: 'bucketBy',
            },
            variation: 5,
          },
          offVariation: 1,
          targets: [
            { values: ['values', 'values'], contextKind: 'contextKind', variation: 5 },
            { values: ['values', 'values'], contextKind: 'contextKind', variation: 5 },
          ],
          _version: 1,
          enabled: true,
        },
      },
      variations: [
        { name: 'name', description: 'description', _id: '_id', value: null },
        { name: 'name', description: 'description', _id: '_id', value: null },
      ],
      experiments: {
        baselineIdx: 6,
        items: [
          {
            metricKey: 'my-metric',
            environments: ['production', 'test', 'my-environment'],
            _environmentSettings: {
              key: {
                startDate: 6,
                stopDate: 3,
                enabledPeriods: [
                  { startDate: 6, stopDate: 1 },
                  { startDate: 6, stopDate: 1 },
                ],
              },
            },
            _metric: {
              _links: {
                parent: { href: '/api/v2/metrics/my-project', type: 'application/json' },
                self: { href: '/api/v2/metrics/my-project/my-metric', type: 'application/json' },
              },
              activeExperimentCount: 2,
              windowEndOffset: 9,
              randomizationUnits: ['user'],
              guardedRolloutCount: 0,
              _access: {
                allowed: [
                  {
                    reason: {
                      role_name: 'role_name',
                      notActions: [null, null],
                      notResources: ['notResources', 'notResources'],
                      effect: 'allow',
                      resources: ['proj/*:env/*;qa_*:/flag/*'],
                      actions: ['*'],
                    },
                    action: 'action',
                  },
                  {
                    reason: {
                      role_name: 'role_name',
                      notActions: [null, null],
                      notResources: ['notResources', 'notResources'],
                      effect: 'allow',
                      resources: ['proj/*:env/*;qa_*:/flag/*'],
                      actions: ['*'],
                    },
                    action: 'action',
                  },
                ],
                denied: [
                  {
                    reason: {
                      role_name: 'role_name',
                      notActions: [null, null],
                      notResources: ['notResources', 'notResources'],
                      effect: 'allow',
                      resources: ['proj/*:env/*;qa_*:/flag/*'],
                      actions: ['*'],
                    },
                    action: 'action',
                  },
                  {
                    reason: {
                      role_name: 'role_name',
                      notActions: [null, null],
                      notResources: ['notResources', 'notResources'],
                      effect: 'allow',
                      resources: ['proj/*:env/*;qa_*:/flag/*'],
                      actions: ['*'],
                    },
                    action: 'action',
                  },
                ],
              },
              _version: 1,
              unitAggregationField: 'unitAggregationField',
              percentileValue: 95,
              traceQuery: 'service.name = "checkout"',
              kind: 'custom',
              _attachedFlagCount: 0,
              metricGroupCount: 0,
              _creationDate: 7,
              windowStartOffset: 5,
              tags: [],
              winsorIncludeImputed: false,
              denominator: {
                isNumeric: true,
                valueColumn: 'valueColumn',
                eventName: 'eventName',
                unitAggregationType: 'unitAggregationType',
                filters: {
                  op: 'op',
                  negate: false,
                  values: ['JP'],
                  contextKind: 'user',
                  attribute: 'country',
                  type: 'contextAttribute',
                },
                unitAggregationField: 'unitAggregationField',
                dataSource: {
                  _name: '_name',
                  _integrationKey: '_integrationKey',
                  key: 'key',
                  environmentKey: 'environmentKey',
                },
                windowStartOffset: 9,
                windowEndOffset: 6,
                winsorLowerPercentile: 8.762042012749001,
                winsorUpperPercentile: 9.018348186070783,
                winsorIncludeImputed: true,
              },
              maintainerId: '569fdeadbeef1644facecafe',
              unit: 'unit',
              lastSeen: 1,
              isNumeric: true,
              experimentCount: 0,
              name: 'My metric',
              _id: '5902deadbeef667524a01290',
              lastModified: { date: '2021-08-05T19:46:31.148Z' },
              dataSource: {
                _name: '_name',
                _integrationKey: '_integrationKey',
                key: 'key',
                environmentKey: 'environmentKey',
              },
              winsorUpperPercentile: 99.5,
              _maintainer: {
                firstName: 'Ariel',
                lastName: 'Flores',
                role: 'admin',
                _links: {
                  self: {
                    href: '/api/v2/members/569f183514f4432160000007',
                    type: 'application/json',
                  },
                },
                _id: '569f183514f4432160000007',
                email: 'ariel@acme.com',
              },
              description: 'description',
              activeGuardedRolloutCount: 1,
              archived: true,
              urls: [null, null],
              _site: { href: 'href', type: 'type' },
              analysisUnits: ['user'],
              selector: 'selector',
              winsorLowerPercentile: 1,
              key: 'metric-key-123abc',
              traceValueLocation: 'duration',
              filters: {
                op: 'op',
                negate: false,
                values: ['JP'],
                contextKind: 'user',
                attribute: 'country',
                type: 'contextAttribute',
              },
              environmentReleasePlanCount: 0,
              eventDefault: { disabled: true, value: 0 },
              archivedAt: 4,
              successCriteria: 'HigherThanBaseline',
              releasePolicyCount: 0,
              _versionId: 'version-id-123abc',
              eventKey: 'Order placed',
              unitAggregationType: 'average',
              category: 'Error monitoring',
              analysisType: 'mean',
            },
          },
          {
            metricKey: 'my-metric',
            environments: ['production', 'test', 'my-environment'],
            _environmentSettings: {
              key: {
                startDate: 6,
                stopDate: 3,
                enabledPeriods: [
                  { startDate: 6, stopDate: 1 },
                  { startDate: 6, stopDate: 1 },
                ],
              },
            },
            _metric: {
              _links: {
                parent: { href: '/api/v2/metrics/my-project', type: 'application/json' },
                self: { href: '/api/v2/metrics/my-project/my-metric', type: 'application/json' },
              },
              activeExperimentCount: 2,
              windowEndOffset: 9,
              randomizationUnits: ['user'],
              guardedRolloutCount: 0,
              _access: {
                allowed: [
                  {
                    reason: {
                      role_name: 'role_name',
                      notActions: [null, null],
                      notResources: ['notResources', 'notResources'],
                      effect: 'allow',
                      resources: ['proj/*:env/*;qa_*:/flag/*'],
                      actions: ['*'],
                    },
                    action: 'action',
                  },
                  {
                    reason: {
                      role_name: 'role_name',
                      notActions: [null, null],
                      notResources: ['notResources', 'notResources'],
                      effect: 'allow',
                      resources: ['proj/*:env/*;qa_*:/flag/*'],
                      actions: ['*'],
                    },
                    action: 'action',
                  },
                ],
                denied: [
                  {
                    reason: {
                      role_name: 'role_name',
                      notActions: [null, null],
                      notResources: ['notResources', 'notResources'],
                      effect: 'allow',
                      resources: ['proj/*:env/*;qa_*:/flag/*'],
                      actions: ['*'],
                    },
                    action: 'action',
                  },
                  {
                    reason: {
                      role_name: 'role_name',
                      notActions: [null, null],
                      notResources: ['notResources', 'notResources'],
                      effect: 'allow',
                      resources: ['proj/*:env/*;qa_*:/flag/*'],
                      actions: ['*'],
                    },
                    action: 'action',
                  },
                ],
              },
              _version: 1,
              unitAggregationField: 'unitAggregationField',
              percentileValue: 95,
              traceQuery: 'service.name = "checkout"',
              kind: 'custom',
              _attachedFlagCount: 0,
              metricGroupCount: 0,
              _creationDate: 7,
              windowStartOffset: 5,
              tags: [],
              winsorIncludeImputed: false,
              denominator: {
                isNumeric: true,
                valueColumn: 'valueColumn',
                eventName: 'eventName',
                unitAggregationType: 'unitAggregationType',
                filters: {
                  op: 'op',
                  negate: false,
                  values: ['JP'],
                  contextKind: 'user',
                  attribute: 'country',
                  type: 'contextAttribute',
                },
                unitAggregationField: 'unitAggregationField',
                dataSource: {
                  _name: '_name',
                  _integrationKey: '_integrationKey',
                  key: 'key',
                  environmentKey: 'environmentKey',
                },
                windowStartOffset: 9,
                windowEndOffset: 6,
                winsorLowerPercentile: 8.762042012749001,
                winsorUpperPercentile: 9.018348186070783,
                winsorIncludeImputed: true,
              },
              maintainerId: '569fdeadbeef1644facecafe',
              unit: 'unit',
              lastSeen: 1,
              isNumeric: true,
              experimentCount: 0,
              name: 'My metric',
              _id: '5902deadbeef667524a01290',
              lastModified: { date: '2021-08-05T19:46:31.148Z' },
              dataSource: {
                _name: '_name',
                _integrationKey: '_integrationKey',
                key: 'key',
                environmentKey: 'environmentKey',
              },
              winsorUpperPercentile: 99.5,
              _maintainer: {
                firstName: 'Ariel',
                lastName: 'Flores',
                role: 'admin',
                _links: {
                  self: {
                    href: '/api/v2/members/569f183514f4432160000007',
                    type: 'application/json',
                  },
                },
                _id: '569f183514f4432160000007',
                email: 'ariel@acme.com',
              },
              description: 'description',
              activeGuardedRolloutCount: 1,
              archived: true,
              urls: [null, null],
              _site: { href: 'href', type: 'type' },
              analysisUnits: ['user'],
              selector: 'selector',
              winsorLowerPercentile: 1,
              key: 'metric-key-123abc',
              traceValueLocation: 'duration',
              filters: {
                op: 'op',
                negate: false,
                values: ['JP'],
                contextKind: 'user',
                attribute: 'country',
                type: 'contextAttribute',
              },
              environmentReleasePlanCount: 0,
              eventDefault: { disabled: true, value: 0 },
              archivedAt: 4,
              successCriteria: 'HigherThanBaseline',
              releasePolicyCount: 0,
              _versionId: 'version-id-123abc',
              eventKey: 'Order placed',
              unitAggregationType: 'average',
              category: 'Error monitoring',
              analysisType: 'mean',
            },
          },
        ],
      },
      name: 'name',
      _version: 2,
      key: 'key',
      tags: ['tags', 'tags'],
    },
  },
)

export const AIConfigTargetingPatchSchema = t.Object(
  {
    comment: t.Optional(t.String({ description: 'A comment describing the change' })),
    environmentKey: t.String({ description: 'The environment key' }),
    instructions: t.Array(t.Object({}), {
      description: 'The semantic patch instructions to apply',
    }),
  },
  {
    example: {
      instructions: [{ key: '' }, { key: '' }],
      comment: 'comment',
      environmentKey: 'environmentKey',
    },
  },
)

export const JudgeScoreSchema = t.Object(
  {
    metricKey: t.String({
      example: '$ld:ai:judge:helpfulness',
      description: "The judge's evaluation metric key",
    }),
    score: t.Number({
      format: 'float',
      description: 'Average judge score across the recorded samples',
    }),
    count: t.Integer({ maximum: 9007199254740991, description: 'Number of judge scores recorded' }),
  },
  { example: { score: 7.4577446, metricKey: '$ld:ai:judge:helpfulness', count: 1 } },
)

export const MetricsSchema = t.Object(
  {
    inputTokens: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of input tokens' }),
    ),
    outputTokens: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of output tokens' }),
    ),
    totalTokens: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total number of tokens' }),
    ),
    generationCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of attempted generations',
        deprecated: true,
      }),
    ),
    generationSuccessCount: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of successful generations' }),
    ),
    generationErrorCount: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of generations with errors' }),
    ),
    thumbsUp: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of positive feedback ratings' }),
    ),
    thumbsDown: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of negative feedback ratings' }),
    ),
    durationMs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total generation duration, in milliseconds',
      }),
    ),
    timeToFirstTokenMs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Time to the first token, in milliseconds',
      }),
    ),
    satisfactionRating: t.Optional(
      t.Number({
        format: 'float',
        minimum: 0,
        maximum: 1,
        description: 'A value between 0 and 1 representing satisfaction rating',
      }),
    ),
    inputCost: t.Optional(
      t.Number({ format: 'double', description: 'Cost of input tokens in USD' }),
    ),
    outputCost: t.Optional(
      t.Number({ format: 'double', description: 'Cost of output tokens in USD' }),
    ),
    judgeAccuracy: t.Optional(
      t.Number({
        format: 'float',
        minimum: 0,
        maximum: 1,
        description: 'Average accuracy judge score (0.0-1.0)',
      }),
    ),
    judgeRelevance: t.Optional(
      t.Number({
        format: 'float',
        minimum: 0,
        maximum: 1,
        description: 'Average relevance judge score (0.0-1.0)',
      }),
    ),
    judgeToxicity: t.Optional(
      t.Number({
        format: 'float',
        minimum: 0,
        maximum: 1,
        description: 'Average toxicity judge score (0.0-1.0)',
      }),
    ),
    judgeScores: t.Optional(
      t.Array(JudgeScoreSchema, {
        description:
          "Average score and sample count for every judge metric recorded in the time range, keyed by the judge's evaluation metric key. Includes custom judges and the built-in accuracy, relevance, and toxicity judges. Omitted when no judge scores were recorded.",
      }),
    ),
  },
  {
    example: {
      judgeRelevance: 0.14894159,
      inputCost: 7.386281948385884,
      outputCost: 1.2315135367772556,
      generationSuccessCount: 5,
      inputTokens: 0,
      generationErrorCount: 2,
      thumbsDown: 9,
      judgeToxicity: 0.6846853,
      totalTokens: 1,
      judgeAccuracy: 0.10246457,
      judgeScores: [
        { score: 7.4577446, metricKey: '$ld:ai:judge:helpfulness', count: 1 },
        { score: 7.4577446, metricKey: '$ld:ai:judge:helpfulness', count: 1 },
      ],
      generationCount: 5,
      timeToFirstTokenMs: 2,
      outputTokens: 6,
      thumbsUp: 7,
      durationMs: 3,
      satisfactionRating: 0.4145608,
    },
  },
)

export const MetricByVariationSchema = t.Object(
  {
    variationKey: t.Optional(t.String({ description: 'The variation key' })),
    metrics: t.Optional(MetricsSchema),
  },
  {
    example: {
      metrics: {
        judgeRelevance: 0.14894159,
        inputCost: 7.386281948385884,
        outputCost: 1.2315135367772556,
        generationSuccessCount: 5,
        inputTokens: 0,
        generationErrorCount: 2,
        thumbsDown: 9,
        judgeToxicity: 0.6846853,
        totalTokens: 1,
        judgeAccuracy: 0.10246457,
        judgeScores: [
          { score: 7.4577446, metricKey: '$ld:ai:judge:helpfulness', count: 1 },
          { score: 7.4577446, metricKey: '$ld:ai:judge:helpfulness', count: 1 },
        ],
        generationCount: 5,
        timeToFirstTokenMs: 2,
        outputTokens: 6,
        thumbsUp: 7,
        durationMs: 3,
        satisfactionRating: 0.4145608,
      },
      variationKey: 'variationKey',
    },
  },
)

export const MetricsByVariationSchema = t.Array(MetricByVariationSchema)

export const AIToolSchema = t.Object(
  {
    key: t.String({ description: 'The tool key' }),
    _access: t.Optional(AiConfigsAccessSchema),
    _links: t.Optional(ParentAndSelfLinksSchema),
    _site: t.Optional(CoreLinkSchema),
    _maintainer: t.Optional(AIConfigMaintainerSchema),
    description: t.Optional(t.String({ description: 'A description of the tool' })),
    schema: t.Object(
      {},
      { description: "JSON Schema defining the tool's parameters for LLM consumption" },
    ),
    customParameters: t.Optional(
      t.Object(
        {},
        {
          example: { requiresApproval: true, timeoutMs: 5000 },
          description:
            'Custom metadata and configuration for application-level use (not sent to LLM)',
        },
      ),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        example: ['support'],
        description: 'Tags for the tool. Tags can be used in custom role policies.',
      }),
    ),
    version: t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description:
        "Version of the tool. Starts at 1, and each update that changes the description, schema, custom parameters, or tags creates a new version. Pass this value with `key` in a variation's `tools: [{key, version}]`.",
    }),
    createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  {
    example: {
      schema: '{}',
      createdAt: 0,
      _maintainer: { kind: 'kind' },
      _access: {
        allowed: [
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
        ],
        denied: [
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
        ],
      },
      _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
      _site: { href: 'href', type: 'type' },
      description: 'description',
      customParameters: { requiresApproval: true, timeoutMs: 5000 },
      version: 2,
      key: 'key',
      tags: ['support'],
    },
  },
)

export const AIToolsSchema = t.Object(
  {
    _links: t.Optional(PaginatedLinksSchema),
    items: t.Array(AIToolSchema, { description: 'The items on this page' }),
    totalCount: t.Integer({ maximum: 9007199254740991, description: 'The total number of items' }),
  },
  {
    example: {
      _links: {
        next: { href: 'href', type: 'type' },
        last: { href: 'href', type: 'type' },
        prev: { href: 'href', type: 'type' },
        self: { href: 'href', type: 'type' },
        first: { href: 'href', type: 'type' },
      },
      totalCount: 6,
      items: [
        {
          schema: '{}',
          createdAt: 0,
          _maintainer: { kind: 'kind' },
          _access: {
            allowed: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
            denied: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
          },
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          _site: { href: 'href', type: 'type' },
          description: 'description',
          customParameters: { requiresApproval: true, timeoutMs: 5000 },
          version: 2,
          key: 'key',
          tags: ['support'],
        },
        {
          schema: '{}',
          createdAt: 0,
          _maintainer: { kind: 'kind' },
          _access: {
            allowed: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
            denied: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
          },
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          _site: { href: 'href', type: 'type' },
          description: 'description',
          customParameters: { requiresApproval: true, timeoutMs: 5000 },
          version: 2,
          key: 'key',
          tags: ['support'],
        },
      ],
    },
  },
)

export const AIToolPostSchema = t.Object(
  {
    key: t.String({ description: 'A unique key for the tool' }),
    maintainerId: t.Optional(
      t.String({
        example: '507f1f77bcf86cd799439011',
        description: 'The ID of the member who maintains this resource',
      }),
    ),
    maintainerTeamKey: t.Optional(
      t.String({
        example: 'example-team-key',
        description: 'The key of the team that maintains this resource',
      }),
    ),
    description: t.Optional(t.String({ description: 'A description of the tool' })),
    schema: t.Object(
      {},
      { description: "JSON Schema defining the tool's parameters for LLM consumption" },
    ),
    customParameters: t.Optional(
      t.Object(
        {},
        {
          example: { requiresApproval: true, timeoutMs: 5000 },
          description:
            'Custom metadata and configuration for application-level use (not sent to LLM)',
        },
      ),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        example: ['support'],
        description: 'Tags for the tool. Tags can be used in custom role policies.',
      }),
    ),
  },
  {
    example: {
      schema: '{}',
      maintainerId: '507f1f77bcf86cd799439011',
      maintainerTeamKey: 'example-team-key',
      description: 'description',
      customParameters: { requiresApproval: true, timeoutMs: 5000 },
      key: 'key',
      tags: ['support'],
    },
  },
)

export const AIToolPatchSchema = t.Object(
  {
    maintainerId: t.Optional(
      t.String({
        example: '507f1f77bcf86cd799439011',
        description: 'The ID of the member who maintains this resource',
      }),
    ),
    maintainerTeamKey: t.Optional(
      t.String({
        example: 'example-team-key',
        description: 'The key of the team that maintains this resource',
      }),
    ),
    description: t.Optional(t.String({ description: 'A description of the tool' })),
    schema: t.Optional(
      t.Object(
        {},
        { description: "JSON Schema defining the tool's parameters for LLM consumption" },
      ),
    ),
    customParameters: t.Optional(
      t.Object(
        {},
        {
          example: { requiresApproval: true, timeoutMs: 5000 },
          description:
            'Custom metadata and configuration for application-level use (not sent to LLM)',
        },
      ),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        example: ['support'],
        description: 'Replaces the tags on the tool. Tags can be used in custom role policies.',
      }),
    ),
  },
  {
    example: {
      schema: '{}',
      maintainerId: '507f1f77bcf86cd799439011',
      maintainerTeamKey: 'example-team-key',
      description: 'description',
      customParameters: { requiresApproval: true, timeoutMs: 5000 },
      tags: ['support'],
    },
  },
)

export const PromptSnippetSchema = t.Object(
  {
    key: t.String({ description: 'The prompt snippet key' }),
    _access: t.Optional(AiConfigsAccessSchema),
    _links: t.Optional(ParentAndSelfLinksSchema),
    _site: t.Optional(CoreLinkSchema),
    _maintainer: t.Optional(AIConfigMaintainerSchema),
    name: t.String({ description: 'The prompt snippet name' }),
    description: t.Optional(t.String({ description: 'A description of the prompt snippet' })),
    text: t.String({ description: 'The text content of the prompt snippet' }),
    tags: t.Array(t.String(), { description: 'Tags for this resource' }),
    version: t.Integer({
      maximum: 9007199254740991,
      description: 'The version number of this resource',
    }),
    createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  {
    example: {
      createdAt: 6,
      _maintainer: { kind: 'kind' },
      _access: {
        allowed: [
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
        ],
        denied: [
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
        ],
      },
      _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
      _site: { href: 'href', type: 'type' },
      name: 'name',
      description: 'description',
      text: 'text',
      version: 0,
      key: 'key',
      tags: ['tags', 'tags'],
    },
  },
)

export const PromptSnippetsSchema = t.Object(
  {
    _links: t.Optional(PaginatedLinksSchema),
    items: t.Array(PromptSnippetSchema, { description: 'The items on this page' }),
    totalCount: t.Integer({ maximum: 9007199254740991, description: 'The total number of items' }),
  },
  {
    example: {
      _links: {
        next: { href: 'href', type: 'type' },
        last: { href: 'href', type: 'type' },
        prev: { href: 'href', type: 'type' },
        self: { href: 'href', type: 'type' },
        first: { href: 'href', type: 'type' },
      },
      totalCount: 1,
      items: [
        {
          createdAt: 6,
          _maintainer: { kind: 'kind' },
          _access: {
            allowed: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
            denied: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
          },
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          _site: { href: 'href', type: 'type' },
          name: 'name',
          description: 'description',
          text: 'text',
          version: 0,
          key: 'key',
          tags: ['tags', 'tags'],
        },
        {
          createdAt: 6,
          _maintainer: { kind: 'kind' },
          _access: {
            allowed: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
            denied: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
          },
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          _site: { href: 'href', type: 'type' },
          name: 'name',
          description: 'description',
          text: 'text',
          version: 0,
          key: 'key',
          tags: ['tags', 'tags'],
        },
      ],
    },
  },
)

export const PromptSnippetPostSchema = t.Object(
  {
    key: t.String({ description: 'A unique key for the prompt snippet' }),
    name: t.String({ description: 'A human-readable name for the prompt snippet' }),
    description: t.Optional(t.String({ description: 'A description of the prompt snippet' })),
    text: t.String({ description: 'The text content of the prompt snippet' }),
    maintainerId: t.Optional(
      t.String({
        example: '507f1f77bcf86cd799439011',
        description: 'The ID of the member who maintains this resource',
      }),
    ),
    maintainerTeamKey: t.Optional(
      t.String({
        example: 'example-team-key',
        description: 'The key of the team that maintains this resource',
      }),
    ),
    tags: t.Optional(t.Array(t.String(), { description: 'Tags for this resource' })),
  },
  {
    example: {
      maintainerId: '507f1f77bcf86cd799439011',
      name: 'name',
      maintainerTeamKey: 'example-team-key',
      description: 'description',
      text: 'text',
      key: 'key',
      tags: ['tags', 'tags'],
    },
  },
)

export const PromptSnippetPatchSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'A human-readable name for the prompt snippet' })),
    description: t.Optional(t.String({ description: 'A description of the prompt snippet' })),
    text: t.Optional(t.String({ description: 'The text content of the prompt snippet' })),
    maintainerId: t.Optional(
      t.String({
        example: '507f1f77bcf86cd799439011',
        description: 'The ID of the member who maintains this resource',
      }),
    ),
    maintainerTeamKey: t.Optional(
      t.String({
        example: 'example-team-key',
        description: 'The key of the team that maintains this resource',
      }),
    ),
    tags: t.Optional(t.Array(t.String(), { description: 'Tags for this resource' })),
  },
  {
    example: {
      maintainerId: '507f1f77bcf86cd799439011',
      name: 'name',
      maintainerTeamKey: 'example-team-key',
      description: 'description',
      text: 'text',
      tags: ['tags', 'tags'],
    },
  },
)

export const PinnedSkillToolRefSchema = t.Object(
  {
    key: t.String({ example: 'get-weather', description: 'The key of the AI tool.' }),
    version: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: 'The pinned version of the AI tool.',
    }),
  },
  { description: 'A version of an AI tool in the same project that an agent skill version pins.' },
)

export const AgentSkillSchema = t.Object(
  {
    key: t.String({ description: 'The agent skill key' }),
    _access: t.Optional(AiConfigsAccessSchema),
    _links: t.Optional(ParentAndSelfLinksSchema),
    _maintainer: t.Optional(AIConfigMaintainerSchema),
    name: t.String({
      example: 'PDF extraction',
      description: 'Human-readable name of the agent skill.',
    }),
    description: t.Optional(
      t.String({
        example: 'Extracts text and tables from PDF files.',
        description: 'Human-readable description of what the agent skill does.',
      }),
    ),
    markdown: t.String({ description: 'The verbatim SKILL.md content of the agent skill' }),
    tags: t.Array(t.String(), {
      example: ['documents'],
      description: 'Tags for the agent skill. Tags can be used in custom role policies.',
    }),
    version: t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description:
        "Version of the agent skill. Starts at 1, and each update that changes the name, description, markdown, or tools creates a new version. Pass this value with `key` in a variation's `skills: [{key, version}]`.",
    }),
    tools: t.Optional(
      t.Array(PinnedSkillToolRefSchema, {
        example: [
          { key: 'get-weather', version: 1 },
          { key: 'search-docs', version: 3 },
        ],
        description:
          'The AI tool versions this version of the agent skill pins, in the order they reach the agent.',
      }),
    ),
    createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  {
    example: {
      createdAt: 0,
      _maintainer: { kind: 'kind' },
      _access: {
        allowed: [
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
        ],
        denied: [
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
        ],
      },
      _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
      name: 'PDF extraction',
      markdown: 'markdown',
      description: 'Extracts text and tables from PDF files.',
      version: 2,
      tools: [
        { key: 'get-weather', version: 1 },
        { key: 'search-docs', version: 3 },
      ],
      key: 'key',
      tags: ['documents'],
    },
  },
)

export const SkillToolRefSchema = t.Object(
  {
    key: t.String({ example: 'get-weather', description: 'The key of the AI tool.' }),
    version: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          "The version of the AI tool to pin. Leave it out to pin the tool's latest version at the time of the request.",
      }),
    ),
  },
  {
    description:
      'A reference to a version of an AI tool in the same project, pinned to an agent skill version.',
  },
)

export const AgentSkillsSchema = t.Object(
  {
    _links: t.Optional(PaginatedLinksSchema),
    items: t.Array(AgentSkillSchema, { description: 'The items on this page' }),
    totalCount: t.Integer({ maximum: 9007199254740991, description: 'The total number of items' }),
  },
  {
    example: {
      _links: {
        next: { href: 'href', type: 'type' },
        last: { href: 'href', type: 'type' },
        prev: { href: 'href', type: 'type' },
        self: { href: 'href', type: 'type' },
        first: { href: 'href', type: 'type' },
      },
      totalCount: 6,
      items: [
        {
          createdAt: 0,
          _maintainer: { kind: 'kind' },
          _access: {
            allowed: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
            denied: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
          },
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          name: 'PDF extraction',
          markdown: 'markdown',
          description: 'Extracts text and tables from PDF files.',
          version: 2,
          tools: [
            { key: 'get-weather', version: 1 },
            { key: 'search-docs', version: 3 },
          ],
          key: 'key',
          tags: ['documents'],
        },
        {
          createdAt: 0,
          _maintainer: { kind: 'kind' },
          _access: {
            allowed: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
            denied: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
          },
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          name: 'PDF extraction',
          markdown: 'markdown',
          description: 'Extracts text and tables from PDF files.',
          version: 2,
          tools: [
            { key: 'get-weather', version: 1 },
            { key: 'search-docs', version: 3 },
          ],
          key: 'key',
          tags: ['documents'],
        },
      ],
    },
  },
)

export const AgentSkillPostSchema = t.Object(
  {
    key: t.String({
      example: 'pdf-extraction',
      description:
        "A unique key for the agent skill. The key must match `^[a-z0-9][a-z0-9-]*$`: it can only contain lowercase letters, numbers, or '-', and must start with a lowercase letter or number. The key can be at most 64 characters, and Windows reserved file names (`con`, `prn`, `aux`, `nul`, `com0`-`com9`, and `lpt0`-`lpt9`) aren't allowed.",
    }),
    name: t.String({
      example: 'PDF extraction',
      description: 'Human-readable name of the agent skill.',
    }),
    description: t.Optional(
      t.String({
        example: 'Extracts text and tables from PDF files.',
        description: 'Human-readable description of what the agent skill does.',
      }),
    ),
    markdown: t.String({ description: 'The verbatim SKILL.md content of the agent skill' }),
    maintainerId: t.Optional(
      t.String({
        example: '507f1f77bcf86cd799439011',
        description: 'The ID of the member who maintains this resource',
      }),
    ),
    maintainerTeamKey: t.Optional(
      t.String({
        example: 'example-team-key',
        description: 'The key of the team that maintains this resource',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        example: ['documents'],
        description: 'Tags for the agent skill. Tags can be used in custom role policies.',
      }),
    ),
    tools: t.Optional(
      t.Array(SkillToolRefSchema, {
        example: [{ key: 'get-weather', version: 1 }, { key: 'search-docs' }],
        description:
          'AI tools in the same project to pin to the agent skill, in the order they reach the agent. Each tool key can appear once, and a skill can pin up to 20 tools by default. You need read access to each tool.',
      }),
    ),
  },
  {
    example: {
      maintainerId: '507f1f77bcf86cd799439011',
      name: 'PDF extraction',
      markdown: 'markdown',
      maintainerTeamKey: 'example-team-key',
      description: 'Extracts text and tables from PDF files.',
      tools: [{ key: 'get-weather', version: 1 }, { key: 'search-docs' }],
      key: 'pdf-extraction',
      tags: ['documents'],
    },
  },
)

export const AgentSkillPatchSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        example: 'PDF extraction',
        description: 'Human-readable name of the agent skill.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'Extracts text and tables from PDF files.',
        description: 'Human-readable description of what the agent skill does.',
      }),
    ),
    markdown: t.Optional(
      t.String({ description: 'The verbatim SKILL.md content of the agent skill' }),
    ),
    maintainerId: t.Optional(
      t.String({
        example: '507f1f77bcf86cd799439011',
        description: 'The ID of the member who maintains this resource',
      }),
    ),
    maintainerTeamKey: t.Optional(
      t.String({
        example: 'example-team-key',
        description: 'The key of the team that maintains this resource',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        example: ['documents'],
        description:
          'Replaces the tags on the agent skill. Tags can be used in custom role policies. Changing only the tags does not create a new version.',
      }),
    ),
    tools: t.Optional(
      t.Array(SkillToolRefSchema, {
        example: [{ key: 'get-weather', version: 1 }, { key: 'search-docs' }],
        description:
          'Replaces the AI tools pinned to the agent skill, in the order they reach the agent. Leave it out to keep the current tools, or send an empty array to remove them all. A change to the tools or their order creates a new version. Each tool key can appear once, and a skill can pin up to 20 tools by default. You need read access to each tool.',
      }),
    ),
  },
  {
    example: {
      maintainerId: '507f1f77bcf86cd799439011',
      name: 'PDF extraction',
      markdown: 'markdown',
      maintainerTeamKey: 'example-team-key',
      description: 'Extracts text and tables from PDF files.',
      tools: [{ key: 'get-weather', version: 1 }, { key: 'search-docs' }],
      tags: ['documents'],
    },
  },
)

export const AgentSkillReferenceSchema = t.Object(
  {
    aiConfigKey: t.String({
      description: 'The key of the config with a variation that references this skill.',
    }),
    aiConfigName: t.String({
      description: 'The name of the config with a variation that references this skill.',
    }),
    variationId: t.String({ description: 'The ID of the variation that references this skill.' }),
    variationKey: t.String({
      description: 'The key of the config variation that references this skill.',
    }),
    variationName: t.String({
      description: 'The name of the variation that references this skill.',
    }),
    resourceVersion: t.Integer({
      maximum: 9007199254740991,
      description: 'The version of the skill being referenced.',
    }),
  },
  {
    example: {
      aiConfigKey: 'aiConfigKey',
      variationId: 'variationId',
      variationName: 'variationName',
      resourceVersion: 0,
      variationKey: 'variationKey',
      aiConfigName: 'aiConfigName',
    },
    description: 'A usage of an agent skill in a specific config variation.',
  },
)

export const ToolSkillReferenceSchema = t.Object(
  {
    skillKey: t.String({ example: 'weather-lookup', description: 'The key of the agent skill.' }),
    skillVersion: t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'The version of the agent skill that pins the tool.',
    }),
    toolVersion: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The version of the tool the skill version pins.',
    }),
  },
  {
    example: { toolVersion: 1, skillVersion: 2, skillKey: 'weather-lookup' },
    description: 'An agent skill version that pins a version of an AI tool.',
  },
)

export const AgentSkillReferencesSchema = t.Object(
  {
    _links: t.Optional(PaginatedLinksSchema),
    resourceKey: t.String({ description: 'The key of the agent skill.' }),
    resourceType: t.String({ description: 'The type of the resource being referenced.' }),
    items: t.Array(AgentSkillReferenceSchema, {
      description: 'The resources that reference this agent skill',
    }),
    totalCount: t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of references.',
    }),
  },
  {
    example: {
      resourceKey: 'resourceKey',
      _links: {
        next: { href: 'href', type: 'type' },
        last: { href: 'href', type: 'type' },
        prev: { href: 'href', type: 'type' },
        self: { href: 'href', type: 'type' },
        first: { href: 'href', type: 'type' },
      },
      totalCount: 6,
      items: [
        {
          aiConfigKey: 'aiConfigKey',
          variationId: 'variationId',
          variationName: 'variationName',
          resourceVersion: 0,
          variationKey: 'variationKey',
          aiConfigName: 'aiConfigName',
        },
        {
          aiConfigKey: 'aiConfigKey',
          variationId: 'variationId',
          variationName: 'variationName',
          resourceVersion: 0,
          variationKey: 'variationKey',
          aiConfigName: 'aiConfigName',
        },
      ],
      resourceType: 'resourceType',
    },
  },
)

export const SnippetReferenceSchema = t.Object(
  {
    aiConfigKey: t.String({
      description: 'The key of the config with a variation that references this snippet.',
    }),
    aiConfigName: t.String({
      description: 'The name of the config with a variation that references this snippet.',
    }),
    variationId: t.String({ description: 'The ID of the variation that references this snippet.' }),
    variationKey: t.String({
      description: 'The key of the config variation that references this snippet.',
    }),
    variationName: t.String({
      description: 'The name of the variation that references this snippet.',
    }),
    resourceVersion: t.Integer({
      maximum: 9007199254740991,
      description: 'The version of the snippet being referenced.',
    }),
  },
  {
    example: {
      aiConfigKey: 'aiConfigKey',
      variationId: 'variationId',
      variationName: 'variationName',
      resourceVersion: 0,
      variationKey: 'variationKey',
      aiConfigName: 'aiConfigName',
    },
    description: 'A usage of a prompt snippet in a specific config variation.',
  },
)

export const SnippetReferencesSchema = t.Object(
  {
    _links: t.Optional(PaginatedLinksSchema),
    resourceKey: t.String({ description: 'The key of the prompt snippet.' }),
    resourceType: t.String({ description: 'The type of the resource being referenced.' }),
    items: t.Array(SnippetReferenceSchema, {
      description: 'The resources that reference this prompt snippet',
    }),
    totalCount: t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of references.',
    }),
  },
  {
    example: {
      resourceKey: 'resourceKey',
      _links: {
        next: { href: 'href', type: 'type' },
        last: { href: 'href', type: 'type' },
        prev: { href: 'href', type: 'type' },
        self: { href: 'href', type: 'type' },
        first: { href: 'href', type: 'type' },
      },
      totalCount: 6,
      items: [
        {
          aiConfigKey: 'aiConfigKey',
          variationId: 'variationId',
          variationName: 'variationName',
          resourceVersion: 0,
          variationKey: 'variationKey',
          aiConfigName: 'aiConfigName',
        },
        {
          aiConfigKey: 'aiConfigKey',
          variationId: 'variationId',
          variationName: 'variationName',
          resourceVersion: 0,
          variationKey: 'variationKey',
          aiConfigName: 'aiConfigName',
        },
      ],
      resourceType: 'resourceType',
    },
  },
)

export const AgentGraphEdgePostSchema = t.Object(
  {
    key: t.String({ description: 'A unique key for this edge within the graph' }),
    sourceConfig: t.String({ description: 'The config key that is the source of this edge' }),
    targetConfig: t.String({ description: 'The config key that is the target of this edge' }),
    handoff: t.Optional(
      t.Object(
        {},
        { description: 'The handoff options from the source config to the target config' },
      ),
    ),
  },
  {
    example: {
      sourceConfig: 'sourceConfig',
      targetConfig: 'targetConfig',
      handoff: '{}',
      key: 'key',
    },
    description: 'An edge in an agent graph connecting two config',
  },
)

export const AgentGraphPostSchema = t.Object(
  {
    key: t.String({ description: 'A unique key for the agent graph' }),
    name: t.String({ description: 'A human-readable name for the agent graph' }),
    description: t.Optional(t.String({ description: 'A description of the agent graph' })),
    maintainerId: t.Optional(
      t.String({
        example: '507f1f77bcf86cd799439011',
        description: 'The ID of the member who maintains this agent graph',
      }),
    ),
    maintainerTeamKey: t.Optional(
      t.String({
        example: 'example-team-key',
        description: 'The key of the team that maintains this agent graph',
      }),
    ),
    rootConfigKey: t.Optional(
      t.String({
        description:
          'The config key of the root node. A missing root implies a newly created graph with metadata only.',
      }),
    ),
    edges: t.Optional(
      t.Array(AgentGraphEdgePostSchema, {
        description:
          'The edges in the graph. If edges or rootConfigKey is present, both must be present.',
      }),
    ),
  },
  {
    example: {
      maintainerId: '507f1f77bcf86cd799439011',
      rootConfigKey: 'rootConfigKey',
      name: 'name',
      maintainerTeamKey: 'example-team-key',
      edges: [
        { sourceConfig: 'sourceConfig', targetConfig: 'targetConfig', handoff: '{}', key: 'key' },
        { sourceConfig: 'sourceConfig', targetConfig: 'targetConfig', handoff: '{}', key: 'key' },
      ],
      description: 'description',
      key: 'key',
    },
    description: 'Request body for creating an agent graph',
  },
)

export const AgentGraphMaintainerSchema = t.Union(
  [MaintainerMemberSchema, AiConfigsMaintainerTeamSchema],
  { example: { kind: 'kind' }, description: 'The member or team that maintains this agent graph' },
)

export const AgentGraphEdgeSchema = t.Object(
  {
    key: t.String({ description: 'A unique key for this edge within the graph' }),
    sourceConfig: t.String({ description: 'The config key that is the source of this edge' }),
    targetConfig: t.String({ description: 'The config key that is the target of this edge' }),
    handoff: t.Optional(
      t.Object(
        {},
        { description: 'The handoff options from the source config to the target config' },
      ),
    ),
  },
  {
    example: {
      sourceConfig: 'sourceConfig',
      targetConfig: 'targetConfig',
      handoff: '{}',
      key: 'key',
    },
    description: 'An edge in an agent graph connecting two configs',
  },
)

export const AgentGraphSchema = t.Object(
  {
    _access: t.Optional(AiConfigsAccessSchema),
    _site: t.Optional(CoreLinkSchema),
    key: t.String({ description: 'A unique key for the agent graph' }),
    name: t.String({ description: 'A human-readable name for the agent graph' }),
    description: t.Optional(t.String({ description: 'A description of the agent graph' })),
    _maintainer: t.Optional(AgentGraphMaintainerSchema),
    rootConfigKey: t.Optional(t.String({ description: 'The config key of the root node' })),
    edges: t.Optional(t.Array(AgentGraphEdgeSchema, { description: 'The edges in the graph' })),
    createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    updatedAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  {
    example: {
      createdAt: 0,
      _maintainer: { kind: 'kind' },
      _access: {
        allowed: [
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
        ],
        denied: [
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
        ],
      },
      rootConfigKey: 'rootConfigKey',
      _site: { href: 'href', type: 'type' },
      name: 'name',
      edges: [
        { sourceConfig: 'sourceConfig', targetConfig: 'targetConfig', handoff: '{}', key: 'key' },
        { sourceConfig: 'sourceConfig', targetConfig: 'targetConfig', handoff: '{}', key: 'key' },
      ],
      description: 'description',
      key: 'key',
      updatedAt: 6,
    },
    description: 'An agent graph representing a directed graph of configs',
  },
)

export const AgentGraphsSchema = t.Object(
  {
    _links: t.Optional(PaginatedLinksSchema),
    items: t.Array(AgentGraphSchema, { description: 'The items on this page' }),
    totalCount: t.Integer({ maximum: 9007199254740991, description: 'The total number of items' }),
  },
  {
    example: {
      _links: {
        next: { href: 'href', type: 'type' },
        last: { href: 'href', type: 'type' },
        prev: { href: 'href', type: 'type' },
        self: { href: 'href', type: 'type' },
        first: { href: 'href', type: 'type' },
      },
      totalCount: 1,
      items: [
        {
          createdAt: 0,
          _maintainer: { kind: 'kind' },
          _access: {
            allowed: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
            denied: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
          },
          rootConfigKey: 'rootConfigKey',
          _site: { href: 'href', type: 'type' },
          name: 'name',
          edges: [
            {
              sourceConfig: 'sourceConfig',
              targetConfig: 'targetConfig',
              handoff: '{}',
              key: 'key',
            },
            {
              sourceConfig: 'sourceConfig',
              targetConfig: 'targetConfig',
              handoff: '{}',
              key: 'key',
            },
          ],
          description: 'description',
          key: 'key',
          updatedAt: 6,
        },
        {
          createdAt: 0,
          _maintainer: { kind: 'kind' },
          _access: {
            allowed: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
            denied: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
          },
          rootConfigKey: 'rootConfigKey',
          _site: { href: 'href', type: 'type' },
          name: 'name',
          edges: [
            {
              sourceConfig: 'sourceConfig',
              targetConfig: 'targetConfig',
              handoff: '{}',
              key: 'key',
            },
            {
              sourceConfig: 'sourceConfig',
              targetConfig: 'targetConfig',
              handoff: '{}',
              key: 'key',
            },
          ],
          description: 'description',
          key: 'key',
          updatedAt: 6,
        },
      ],
    },
    description: 'A collection of agent graphs',
  },
)

export const AgentGraphPatchSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'A human-readable name for the agent graph' })),
    description: t.Optional(t.String({ description: 'A description of the agent graph' })),
    maintainerId: t.Optional(
      t.String({
        example: '507f1f77bcf86cd799439011',
        description:
          'The ID of the member who maintains this agent graph. Pass an empty string to remove maintainer.',
      }),
    ),
    maintainerTeamKey: t.Optional(
      t.String({
        example: 'example-team-key',
        description:
          'The key of the team that maintains this agent graph. Pass an empty string to remove maintainer.',
      }),
    ),
    rootConfigKey: t.Optional(
      t.String({
        description: 'The config key of the root node. If present, edges must also be present.',
      }),
    ),
    edges: t.Optional(
      t.Array(AgentGraphEdgeSchema, {
        description:
          'The edges in the graph. If present, rootConfigKey must also be present. Replaces all existing edges.',
      }),
    ),
  },
  {
    example: {
      maintainerId: '507f1f77bcf86cd799439011',
      rootConfigKey: 'rootConfigKey',
      name: 'name',
      maintainerTeamKey: 'example-team-key',
      edges: [
        { sourceConfig: 'sourceConfig', targetConfig: 'targetConfig', handoff: '{}', key: 'key' },
        { sourceConfig: 'sourceConfig', targetConfig: 'targetConfig', handoff: '{}', key: 'key' },
      ],
      description: 'description',
    },
    description:
      'Request body for updating an agent graph. If rootConfigKey or edges are present, both must be present.',
  },
)

export const AgentOptimizationAcceptanceStatementSchema = t.Object(
  {
    statement: t.String({ description: 'A statement the response must satisfy' }),
    threshold: t.Number({ format: 'double', description: 'The minimum score needed to pass' }),
  },
  { example: { statement: 'statement', threshold: 6.027456183070403 } },
)

export const AgentOptimizationJudgeSchema = t.Object(
  {
    key: t.String({ description: 'The key of the judge agent config' }),
    threshold: t.Number({ format: 'double', description: 'The minimum score needed to pass' }),
  },
  { example: { threshold: 1.4658129805029452, key: 'key' } },
)

export const AgentOptimizationSchema = t.Object(
  {
    _access: t.Optional(AiConfigsAccessSchema),
    _links: t.Optional(ParentAndSelfLinksSchema),
    id: t.String({ description: 'The agent optimization ID' }),
    key: t.String({ description: 'The agent optimization key' }),
    aiConfigKey: t.String({ description: 'The key of the agent config to optimize' }),
    maxAttempts: t.Integer({
      maximum: 9007199254740991,
      description: 'The maximum number of attempts',
    }),
    modelChoices: t.Array(t.String(), { description: 'The models to try' }),
    judgeModel: t.String({ description: 'The model used to judge responses' }),
    variableChoices: t.Array(t.Object({}), {
      description: 'Sets of prompt variable values to try',
    }),
    acceptanceStatements: t.Array(AgentOptimizationAcceptanceStatementSchema, {
      description: 'Statements a response must satisfy to pass',
    }),
    judges: t.Array(AgentOptimizationJudgeSchema, {
      description: 'Judges that score each response',
    }),
    userInputOptions: t.Array(t.String(), { description: 'User inputs to test with' }),
    groundTruthResponses: t.Array(t.String(), {
      description: 'Expected responses to compare against',
    }),
    metricKey: t.Optional(t.String({ description: 'The key of the metric to optimize' })),
    tokenLimit: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The maximum number of tokens to use' }),
    ),
    variationKey: t.Optional(t.String({ description: 'The key of the variation to start from' })),
    label: t.Optional(t.String({ description: 'A label for the optimization' })),
    latencyOptimization: t.Optional(
      t.Boolean({ description: 'Whether to optimize for lower latency' }),
    ),
    tokenOptimization: t.Optional(
      t.Boolean({ description: 'Whether to optimize for lower token use' }),
    ),
    autoCommit: t.Optional(
      t.Boolean({
        description: 'Whether to save the best result as a new variation automatically',
      }),
    ),
    version: t.Integer({
      maximum: 9007199254740991,
      description: 'The version number of this resource',
    }),
    createdAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'When this resource was created, in Unix milliseconds',
    }),
  },
  {
    example: {
      latencyOptimization: true,
      judgeModel: 'judgeModel',
      metricKey: 'metricKey',
      _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
      groundTruthResponses: ['groundTruthResponses', 'groundTruthResponses'],
      modelChoices: ['modelChoices', 'modelChoices'],
      label: 'label',
      version: 5,
      userInputOptions: ['userInputOptions', 'userInputOptions'],
      maxAttempts: 0,
      createdAt: 2,
      aiConfigKey: 'aiConfigKey',
      _access: {
        allowed: [
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
        ],
        denied: [
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
        ],
      },
      variableChoices: [{ key: '' }, { key: '' }],
      tokenOptimization: true,
      tokenLimit: 5,
      id: 'id',
      variationKey: 'variationKey',
      autoCommit: true,
      judges: [
        { threshold: 1.4658129805029452, key: 'key' },
        { threshold: 1.4658129805029452, key: 'key' },
      ],
      key: 'key',
      acceptanceStatements: [
        { statement: 'statement', threshold: 6.027456183070403 },
        { statement: 'statement', threshold: 6.027456183070403 },
      ],
    },
  },
)

export const AgentOptimizationsSchema = t.Object(
  {
    _links: t.Optional(PaginatedLinksSchema),
    items: t.Array(AgentOptimizationSchema, { description: 'The items on this page' }),
    totalCount: t.Integer({ maximum: 9007199254740991, description: 'The total number of items' }),
  },
  {
    example: {
      _links: {
        next: { href: 'href', type: 'type' },
        last: { href: 'href', type: 'type' },
        prev: { href: 'href', type: 'type' },
        self: { href: 'href', type: 'type' },
        first: { href: 'href', type: 'type' },
      },
      totalCount: 7,
      items: [
        {
          latencyOptimization: true,
          judgeModel: 'judgeModel',
          metricKey: 'metricKey',
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          groundTruthResponses: ['groundTruthResponses', 'groundTruthResponses'],
          modelChoices: ['modelChoices', 'modelChoices'],
          label: 'label',
          version: 5,
          userInputOptions: ['userInputOptions', 'userInputOptions'],
          maxAttempts: 0,
          createdAt: 2,
          aiConfigKey: 'aiConfigKey',
          _access: {
            allowed: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
            denied: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
          },
          variableChoices: [{ key: '' }, { key: '' }],
          tokenOptimization: true,
          tokenLimit: 5,
          id: 'id',
          variationKey: 'variationKey',
          autoCommit: true,
          judges: [
            { threshold: 1.4658129805029452, key: 'key' },
            { threshold: 1.4658129805029452, key: 'key' },
          ],
          key: 'key',
          acceptanceStatements: [
            { statement: 'statement', threshold: 6.027456183070403 },
            { statement: 'statement', threshold: 6.027456183070403 },
          ],
        },
        {
          latencyOptimization: true,
          judgeModel: 'judgeModel',
          metricKey: 'metricKey',
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          groundTruthResponses: ['groundTruthResponses', 'groundTruthResponses'],
          modelChoices: ['modelChoices', 'modelChoices'],
          label: 'label',
          version: 5,
          userInputOptions: ['userInputOptions', 'userInputOptions'],
          maxAttempts: 0,
          createdAt: 2,
          aiConfigKey: 'aiConfigKey',
          _access: {
            allowed: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
            denied: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
          },
          variableChoices: [{ key: '' }, { key: '' }],
          tokenOptimization: true,
          tokenLimit: 5,
          id: 'id',
          variationKey: 'variationKey',
          autoCommit: true,
          judges: [
            { threshold: 1.4658129805029452, key: 'key' },
            { threshold: 1.4658129805029452, key: 'key' },
          ],
          key: 'key',
          acceptanceStatements: [
            { statement: 'statement', threshold: 6.027456183070403 },
            { statement: 'statement', threshold: 6.027456183070403 },
          ],
        },
      ],
    },
  },
)

export const AgentOptimizationPatchSchema = t.Object(
  {
    maxAttempts: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The maximum number of attempts' }),
    ),
    modelChoices: t.Optional(t.Array(t.String(), { description: 'The models to try' })),
    judgeModel: t.Optional(t.String({ description: 'The model used to judge responses' })),
    variableChoices: t.Optional(
      t.Array(t.Object({}), { description: 'Sets of prompt variable values to try' }),
    ),
    acceptanceStatements: t.Optional(
      t.Array(AgentOptimizationAcceptanceStatementSchema, {
        description: 'Statements a response must satisfy to pass',
      }),
    ),
    judges: t.Optional(
      t.Array(AgentOptimizationJudgeSchema, { description: 'Judges that score each response' }),
    ),
    userInputOptions: t.Optional(t.Array(t.String(), { description: 'User inputs to test with' })),
    groundTruthResponses: t.Optional(
      t.Array(t.String(), { description: 'Expected responses to compare against' }),
    ),
    metricKey: t.Optional(t.String({ description: 'The key of the metric to optimize' })),
    tokenLimit: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The maximum number of tokens to use' }),
    ),
    variationKey: t.Optional(t.String({ description: 'The key of the variation to start from' })),
    label: t.Optional(t.String({ description: 'A label for the optimization' })),
    latencyOptimization: t.Optional(
      t.Boolean({ description: 'Whether to optimize for lower latency' }),
    ),
    tokenOptimization: t.Optional(
      t.Boolean({ description: 'Whether to optimize for lower token use' }),
    ),
    autoCommit: t.Optional(
      t.Boolean({
        description: 'Whether to save the best result as a new variation automatically',
      }),
    ),
  },
  {
    example: {
      latencyOptimization: true,
      judgeModel: 'judgeModel',
      metricKey: 'metricKey',
      groundTruthResponses: ['groundTruthResponses', 'groundTruthResponses'],
      modelChoices: ['modelChoices', 'modelChoices'],
      label: 'label',
      userInputOptions: ['userInputOptions', 'userInputOptions'],
      maxAttempts: 0,
      variableChoices: [{ key: '' }, { key: '' }],
      tokenOptimization: true,
      tokenLimit: 6,
      variationKey: 'variationKey',
      autoCommit: true,
      judges: [
        { threshold: 1.4658129805029452, key: 'key' },
        { threshold: 1.4658129805029452, key: 'key' },
      ],
      acceptanceStatements: [
        { statement: 'statement', threshold: 6.027456183070403 },
        { statement: 'statement', threshold: 6.027456183070403 },
      ],
    },
  },
)

export const AgentOptimizationPostSchema = t.Object(
  {
    key: t.String({ description: 'A unique key for the agent optimization' }),
    aiConfigKey: t.String({ description: 'The key of the agent config to optimize' }),
    maxAttempts: t.Integer({
      maximum: 9007199254740991,
      description: 'The maximum number of attempts',
    }),
    modelChoices: t.Optional(t.Array(t.String(), { description: 'The models to try' })),
    judgeModel: t.String({ description: 'The model used to judge responses' }),
    variableChoices: t.Optional(
      t.Array(t.Object({}), { description: 'Sets of prompt variable values to try' }),
    ),
    acceptanceStatements: t.Optional(
      t.Array(AgentOptimizationAcceptanceStatementSchema, {
        description: 'Statements a response must satisfy to pass',
      }),
    ),
    judges: t.Optional(
      t.Array(AgentOptimizationJudgeSchema, { description: 'Judges that score each response' }),
    ),
    userInputOptions: t.Optional(t.Array(t.String(), { description: 'User inputs to test with' })),
    groundTruthResponses: t.Optional(
      t.Array(t.String(), { description: 'Expected responses to compare against' }),
    ),
    metricKey: t.Optional(t.String({ description: 'The key of the metric to optimize' })),
    tokenLimit: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The maximum number of tokens to use' }),
    ),
    variationKey: t.Optional(t.String({ description: 'The key of the variation to start from' })),
    label: t.Optional(t.String({ description: 'A label for the optimization' })),
    latencyOptimization: t.Optional(
      t.Boolean({ description: 'Whether to optimize for lower latency' }),
    ),
    tokenOptimization: t.Optional(
      t.Boolean({ description: 'Whether to optimize for lower token use' }),
    ),
    autoCommit: t.Optional(
      t.Boolean({
        description: 'Whether to save the best result as a new variation automatically',
      }),
    ),
  },
  {
    example: {
      latencyOptimization: true,
      judgeModel: 'judgeModel',
      metricKey: 'metricKey',
      groundTruthResponses: ['groundTruthResponses', 'groundTruthResponses'],
      modelChoices: ['modelChoices', 'modelChoices'],
      label: 'label',
      userInputOptions: ['userInputOptions', 'userInputOptions'],
      maxAttempts: 0,
      aiConfigKey: 'aiConfigKey',
      variableChoices: [{ key: '' }, { key: '' }],
      tokenOptimization: true,
      tokenLimit: 6,
      variationKey: 'variationKey',
      autoCommit: true,
      judges: [
        { threshold: 1.4658129805029452, key: 'key' },
        { threshold: 1.4658129805029452, key: 'key' },
      ],
      key: 'key',
      acceptanceStatements: [
        { statement: 'statement', threshold: 6.027456183070403 },
        { statement: 'statement', threshold: 6.027456183070403 },
      ],
    },
  },
)

export const AgentOptimizationResultStatusSchema = t.UnionEnum(
  ['RUNNING', 'PASSED', 'FAILED', 'ERRORED'],
  { default: undefined },
)

export const AgentOptimizationResultActivitySchema = t.UnionEnum(
  ['PENDING', 'GENERATING', 'EVALUATING', 'GENERATING_VARIATION', 'VALIDATING', 'COMPLETED'],
  { default: undefined },
)

export const AgentOptimizationResultSchema = t.Object(
  {
    _access: t.Optional(AiConfigsAccessSchema),
    _links: t.Optional(ParentAndSelfLinksSchema),
    id: t.String({ format: 'uuid', description: 'The result ID' }),
    runId: t.String({ format: 'uuid', description: 'The ID of the run this result belongs to' }),
    agentOptimizationId: t.String({ format: 'uuid', description: 'The agent optimization ID' }),
    agentOptimizationVersion: t.Integer({
      maximum: 9007199254740991,
      description: 'The version of the agent optimization used',
    }),
    status: AgentOptimizationResultStatusSchema,
    activity: AgentOptimizationResultActivitySchema,
    iteration: t.Integer({
      maximum: 9007199254740991,
      description: 'The iteration number within the run',
    }),
    instructions: t.String({ description: 'The instructions used for this attempt' }),
    parameters: t.Optional(
      t.Object({}, { description: 'The model parameters used for this attempt' }),
    ),
    userInput: t.String({ description: 'The user input used for this attempt' }),
    completionResponse: t.Optional(t.String({ description: 'The model response' })),
    variation: t.Optional(t.Object({}, { description: 'The variation that was tested' })),
    scores: t.Optional(t.Object({}, { description: 'The scores for the response' })),
    generationTokens: t.Optional(
      t.Object({}, { description: 'Token usage for generating the response' }),
    ),
    evaluationTokens: t.Optional(
      t.Object({}, { description: 'Token usage for judging the response' }),
    ),
    generationLatency: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'How long the response took to generate',
      }),
    ),
    evaluationLatencies: t.Optional(t.Object({}, { description: 'How long each evaluation took' })),
    completedAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'When this finished, in Unix milliseconds',
      }),
    ),
    createdVariationKey: t.Optional(
      t.String({ description: 'The key of the variation created from this result' }),
    ),
    createdAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'When this resource was created, in Unix milliseconds',
    }),
    updatedAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'When this resource was last updated, in Unix milliseconds',
    }),
  },
  {
    example: {
      instructions: 'instructions',
      generationTokens: { key: '' },
      completedAt: 5,
      activity: 'PENDING',
      _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
      scores: { key: '' },
      variation: { key: '' },
      evaluationLatencies: { key: '' },
      createdVariationKey: 'createdVariationKey',
      evaluationTokens: { key: '' },
      createdAt: 5,
      agentOptimizationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      generationLatency: 1,
      _access: {
        allowed: [
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
        ],
        denied: [
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
        ],
      },
      agentOptimizationVersion: 0,
      completionResponse: 'completionResponse',
      iteration: 6,
      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      runId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      userInput: 'userInput',
      parameters: { key: '' },
      status: 'RUNNING',
      updatedAt: 2,
    },
  },
)

export const AgentOptimizationResultsSchema = t.Object(
  {
    _links: t.Optional(PaginatedLinksSchema),
    items: t.Array(AgentOptimizationResultSchema, { description: 'The items on this page' }),
    totalCount: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total number of items' }),
    ),
  },
  {
    example: {
      _links: {
        next: { href: 'href', type: 'type' },
        last: { href: 'href', type: 'type' },
        prev: { href: 'href', type: 'type' },
        self: { href: 'href', type: 'type' },
        first: { href: 'href', type: 'type' },
      },
      totalCount: 7,
      items: [
        {
          instructions: 'instructions',
          generationTokens: { key: '' },
          completedAt: 5,
          activity: 'PENDING',
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          scores: { key: '' },
          variation: { key: '' },
          evaluationLatencies: { key: '' },
          createdVariationKey: 'createdVariationKey',
          evaluationTokens: { key: '' },
          createdAt: 5,
          agentOptimizationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          generationLatency: 1,
          _access: {
            allowed: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
            denied: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
          },
          agentOptimizationVersion: 0,
          completionResponse: 'completionResponse',
          iteration: 6,
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          runId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          userInput: 'userInput',
          parameters: { key: '' },
          status: 'RUNNING',
          updatedAt: 2,
        },
        {
          instructions: 'instructions',
          generationTokens: { key: '' },
          completedAt: 5,
          activity: 'PENDING',
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          scores: { key: '' },
          variation: { key: '' },
          evaluationLatencies: { key: '' },
          createdVariationKey: 'createdVariationKey',
          evaluationTokens: { key: '' },
          createdAt: 5,
          agentOptimizationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          generationLatency: 1,
          _access: {
            allowed: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
            denied: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
          },
          agentOptimizationVersion: 0,
          completionResponse: 'completionResponse',
          iteration: 6,
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          runId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          userInput: 'userInput',
          parameters: { key: '' },
          status: 'RUNNING',
          updatedAt: 2,
        },
      ],
    },
  },
)

export const AgentOptimizationRunSchema = t.Object(
  {
    runId: t.String({ format: 'uuid', description: 'The run ID' }),
    optimizationKey: t.String({ description: 'The agent optimization key' }),
    agentOptimizationId: t.String({ format: 'uuid', description: 'The agent optimization ID' }),
    agentOptimizationVersion: t.Integer({
      maximum: 9007199254740991,
      description: 'The version of the agent optimization used',
    }),
    status: AgentOptimizationResultStatusSchema,
    activity: AgentOptimizationResultActivitySchema,
    createdAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'When this resource was created, in Unix milliseconds',
    }),
    completedAt: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'When this finished, in Unix milliseconds',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      createdAt: 6,
      agentOptimizationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      completedAt: 1,
      activity: 'PENDING',
      optimizationKey: 'optimizationKey',
      agentOptimizationVersion: 0,
      runId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      status: 'RUNNING',
    },
  },
)

export const AgentOptimizationRunsSchema = t.Object(
  {
    _links: t.Optional(PaginatedLinksSchema),
    items: t.Array(AgentOptimizationRunSchema, { description: 'The items on this page' }),
    totalCount: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total number of items' }),
    ),
  },
  {
    example: {
      _links: {
        next: { href: 'href', type: 'type' },
        last: { href: 'href', type: 'type' },
        prev: { href: 'href', type: 'type' },
        self: { href: 'href', type: 'type' },
        first: { href: 'href', type: 'type' },
      },
      totalCount: 5,
      items: [
        {
          createdAt: 6,
          agentOptimizationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          completedAt: 1,
          activity: 'PENDING',
          optimizationKey: 'optimizationKey',
          agentOptimizationVersion: 0,
          runId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          status: 'RUNNING',
        },
        {
          createdAt: 6,
          agentOptimizationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          completedAt: 1,
          activity: 'PENDING',
          optimizationKey: 'optimizationKey',
          agentOptimizationVersion: 0,
          runId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          status: 'RUNNING',
        },
      ],
    },
  },
)

export const AgentOptimizationResultPostSchema = t.Object(
  {
    runId: t.String({ format: 'uuid', description: 'The ID of the run this result belongs to' }),
    agentOptimizationVersion: t.Integer({
      maximum: 9007199254740991,
      description: 'The version of the agent optimization used',
    }),
    iteration: t.Integer({
      maximum: 9007199254740991,
      description: 'The iteration number within the run',
    }),
    instructions: t.String({ description: 'The instructions used for this attempt' }),
    userInput: t.String({ description: 'The user input used for this attempt' }),
    parameters: t.Optional(
      t.Object({}, { description: 'The model parameters used for this attempt' }),
    ),
  },
  {
    example: {
      instructions: 'instructions',
      agentOptimizationVersion: 0,
      iteration: 6,
      runId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      userInput: 'userInput',
      parameters: { key: '' },
    },
  },
)

export const AgentOptimizationResultPatchSchema = t.Object(
  {
    status: t.Optional(AgentOptimizationResultStatusSchema),
    activity: t.Optional(AgentOptimizationResultActivitySchema),
    completionResponse: t.Optional(t.String({ description: 'The model response' })),
    variation: t.Optional(t.Object({}, { description: 'The variation that was tested' })),
    scores: t.Optional(t.Object({}, { description: 'The scores for the response' })),
    generationTokens: t.Optional(
      t.Object({}, { description: 'Token usage for generating the response' }),
    ),
    evaluationTokens: t.Optional(
      t.Object({}, { description: 'Token usage for judging the response' }),
    ),
    generationLatency: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'How long the response took to generate',
      }),
    ),
    evaluationLatencies: t.Optional(t.Object({}, { description: 'How long each evaluation took' })),
    createdVariationKey: t.Optional(
      t.String({ description: 'The key of the variation created from this result' }),
    ),
  },
  {
    example: {
      evaluationTokens: { key: '' },
      generationTokens: { key: '' },
      generationLatency: 0,
      activity: 'PENDING',
      scores: { key: '' },
      completionResponse: 'completionResponse',
      variation: { key: '' },
      evaluationLatencies: { key: '' },
      status: 'RUNNING',
      createdVariationKey: 'createdVariationKey',
    },
  },
)

export const ToolReferenceSchema = t.Object(
  {
    aiConfigKey: t.String({
      description: 'The key of the AgentControl config with a variation that references this tool.',
    }),
    aiConfigName: t.String({
      description:
        'The name of the AgentControl config with a variation that references this tool.',
    }),
    variationId: t.String({ description: 'The ID of the variation that references this tool.' }),
    variationKey: t.String({
      description: 'The key of the AgentControl config variation that references this tool.',
    }),
    variationName: t.String({
      description: 'The name of the variation that references this tool.',
    }),
    toolVersion: t.Integer({
      maximum: 9007199254740991,
      description: 'The version of the tool being referenced.',
    }),
  },
  {
    example: {
      toolVersion: 0,
      aiConfigKey: 'aiConfigKey',
      variationId: 'variationId',
      variationName: 'variationName',
      variationKey: 'variationKey',
      aiConfigName: 'aiConfigName',
    },
    description: 'A usage of an AI tool in a specific AgentControl config variation.',
  },
)

export const ToolReferencesSchema = t.Object(
  {
    _links: t.Optional(PaginatedLinksSchema),
    resourceKey: t.String({ description: 'The key of the AI tool.' }),
    resourceType: t.String({ description: 'The type of the resource being referenced.' }),
    items: t.Array(ToolReferenceSchema, { description: 'The resources that reference this tool' }),
    totalCount: t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of references.',
    }),
    skills: t.Optional(
      t.Array(ToolSkillReferenceSchema, {
        description:
          'One page of the agent skill versions that pin a version of this tool, ordered by skill key then skill version, newest first. It is paged by `limit` and `offset` like `items`. A tool cannot be deleted while any skill version pins it.',
      }),
    ),
    skillsTotalCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The total number of agent skill versions that pin this tool, across all pages.',
      }),
    ),
  },
  {
    example: {
      skills: [
        { toolVersion: 1, skillVersion: 2, skillKey: 'weather-lookup' },
        { toolVersion: 1, skillVersion: 2, skillKey: 'weather-lookup' },
      ],
      resourceKey: 'resourceKey',
      _links: {
        next: { href: 'href', type: 'type' },
        last: { href: 'href', type: 'type' },
        prev: { href: 'href', type: 'type' },
        self: { href: 'href', type: 'type' },
        first: { href: 'href', type: 'type' },
      },
      totalCount: 6,
      items: [
        {
          toolVersion: 0,
          aiConfigKey: 'aiConfigKey',
          variationId: 'variationId',
          variationName: 'variationName',
          variationKey: 'variationKey',
          aiConfigName: 'aiConfigName',
        },
        {
          toolVersion: 0,
          aiConfigKey: 'aiConfigKey',
          variationId: 'variationId',
          variationName: 'variationName',
          variationKey: 'variationKey',
          aiConfigName: 'aiConfigName',
        },
      ],
      resourceType: 'resourceType',
      skillsTotalCount: 1,
    },
  },
)

export const AccessRepSchema = AiConfigsAccessSchema

export const AnnouncementAccessDeniedReasonSchema = t.Object(
  {
    resources: t.Optional(
      t.Array(t.String(), {
        example: ['proj/*:env/*;qa_*:/flag/*'],
        description: 'Resource specifier strings',
      }),
    ),
    notResources: t.Optional(
      t.Array(t.String(), {
        description:
          'Targeted resources are the resources NOT in this list. The <code>resources</code> and <code>notActions</code> fields must be empty to use this field.',
      }),
    ),
    actions: t.Optional(
      t.Array(ActionSpecifierSchema, {
        example: ['*'],
        description: 'Actions to perform on a resource',
      }),
    ),
    notActions: t.Optional(
      t.Array(ActionSpecifierSchema, {
        description:
          'Targeted actions are the actions NOT in this list. The <code>actions</code> and <code>notResources</code> fields must be empty to use this field.',
      }),
    ),
    effect: t.UnionEnum(['allow', 'deny'], {
      example: 'allow',
      description: 'Whether this statement should allow or deny actions on the resources.',
      default: undefined,
    }),
    role_name: t.Optional(t.String()),
  },
  {
    example: {
      role_name: 'role_name',
      notActions: [null, null],
      notResources: ['notResources', 'notResources'],
      effect: 'allow',
      resources: ['proj/*:env/*;qa_*:/flag/*'],
      actions: ['*'],
    },
  },
)

export const AnnouncementAccessDeniedSchema = t.Object(
  { action: t.String(), reason: AnnouncementAccessDeniedReasonSchema },
  {
    example: {
      reason: {
        role_name: 'role_name',
        notActions: [null, null],
        notResources: ['notResources', 'notResources'],
        effect: 'allow',
        resources: ['proj/*:env/*;qa_*:/flag/*'],
        actions: ['*'],
      },
      action: 'action',
    },
  },
)

export const AnnouncementAccessAllowedReasonSchema = t.Object(
  {
    resources: t.Optional(
      t.Array(t.String(), {
        example: ['proj/*:env/*;qa_*:/flag/*'],
        description: 'Resource specifier strings',
      }),
    ),
    notResources: t.Optional(
      t.Array(t.String(), {
        description:
          'Targeted resources are the resources NOT in this list. The <code>resources</code> and <code>notActions</code> fields must be empty to use this field.',
      }),
    ),
    actions: t.Optional(
      t.Array(ActionSpecifierSchema, {
        example: ['*'],
        description: 'Actions to perform on a resource',
      }),
    ),
    notActions: t.Optional(
      t.Array(ActionSpecifierSchema, {
        description:
          'Targeted actions are the actions NOT in this list. The <code>actions</code> and <code>notResources</code> fields must be empty to use this field.',
      }),
    ),
    effect: t.UnionEnum(['allow', 'deny'], {
      example: 'allow',
      description: 'Whether this statement should allow or deny actions on the resources.',
      default: undefined,
    }),
    role_name: t.Optional(t.String()),
  },
  {
    example: {
      role_name: 'role_name',
      notActions: [null, null],
      notResources: ['notResources', 'notResources'],
      effect: 'allow',
      resources: ['proj/*:env/*;qa_*:/flag/*'],
      actions: ['*'],
    },
  },
)

export const AnnouncementAccessAllowedRepSchema = t.Object(
  { action: t.String(), reason: AnnouncementAccessAllowedReasonSchema },
  {
    example: {
      reason: {
        role_name: 'role_name',
        notActions: [null, null],
        notResources: ['notResources', 'notResources'],
        effect: 'allow',
        resources: ['proj/*:env/*;qa_*:/flag/*'],
        actions: ['*'],
      },
      action: 'action',
    },
  },
)

export const AnnouncementAccessSchema = t.Object({
  denied: t.Array(AnnouncementAccessDeniedSchema),
  allowed: t.Array(AnnouncementAccessAllowedRepSchema),
})

export const AnnouncementAccessRepSchema = AnnouncementAccessSchema

export const AnnouncementLinkSchema = t.Object(
  { href: t.Optional(t.String()), type: t.Optional(t.String()) },
  { example: { href: 'href', type: 'type' } },
)

export const AnnouncementResponseLinksSchema = t.Object(
  { parent: AnnouncementLinkSchema },
  { example: { parent: { href: 'href', type: 'type' } } },
)

export const AnnouncementResponseSchema = t.Object(
  {
    _id: t.String({ example: '1234567890', description: 'The ID of the announcement' }),
    isDismissible: t.Boolean({
      example: true,
      description: 'true if the announcement is dismissible',
    }),
    title: t.String({
      example: 'System Maintenance Notice',
      description: 'The title of the announcement',
    }),
    message: t.String({
      example:
        '**Important Update:**\n\nPlease be aware of the upcoming maintenance scheduled for *October 31st, 2024*. The system will be unavailable from **12:00 AM** to **4:00 AM**.',
      description: 'The message of the announcement',
    }),
    startTime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1731439812,
      description: 'The start time of the announcement. This is a Unix timestamp in milliseconds.',
    }),
    endTime: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1731439880,
        description: 'The end time of the announcement. This is a Unix timestamp in milliseconds.',
      }),
    ),
    severity: t.UnionEnum(['info', 'warning', 'critical'], {
      description: 'The severity of the announcement',
      default: undefined,
    }),
    _status: t.UnionEnum(['active', 'inactive', 'scheduled'], {
      description: 'The status of the announcement',
      default: undefined,
    }),
    _access: t.Optional(AnnouncementAccessRepSchema),
    _links: AnnouncementResponseLinksSchema,
  },
  {
    example: {
      severity: 'info',
      _access: {
        allowed: [
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
        ],
        denied: [
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
        ],
      },
      _links: { parent: { href: 'href', type: 'type' } },
      startTime: 1731439812,
      _id: '1234567890',
      isDismissible: true,
      endTime: 1731439880,
      title: 'System Maintenance Notice',
      message:
        '**Important Update:**\n\nPlease be aware of the upcoming maintenance scheduled for *October 31st, 2024*. The system will be unavailable from **12:00 AM** to **4:00 AM**.',
      _status: 'active',
    },
    description: 'Announcement response',
  },
)

export const CreateAnnouncementBodySchema = t.Object(
  {
    isDismissible: t.Boolean({
      example: true,
      description: 'true if the announcement is dismissible',
    }),
    title: t.String({
      example: 'System Maintenance Notice',
      description: 'The title of the announcement',
    }),
    message: t.String({
      example:
        '**Important Update:**\n\nPlease be aware of the upcoming maintenance scheduled for *October 31st, 2024*. The system will be unavailable from **12:00 AM** to **4:00 AM**.',
      description: 'The message of the announcement',
    }),
    startTime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1731439812,
      description: 'The start time of the announcement. This is a Unix timestamp in milliseconds.',
    }),
    endTime: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1731439880,
        description: 'The end time of the announcement. This is a Unix timestamp in milliseconds.',
      }),
    ),
    severity: t.UnionEnum(['info', 'warning', 'critical'], {
      example: 'warning',
      description: 'The severity of the announcement',
      default: undefined,
    }),
  },
  {
    example: {
      severity: 'warning',
      startTime: 1731439812,
      isDismissible: true,
      endTime: 1731439880,
      title: 'System Maintenance Notice',
      message:
        '**Important Update:**\n\nPlease be aware of the upcoming maintenance scheduled for *October 31st, 2024*. The system will be unavailable from **12:00 AM** to **4:00 AM**.',
    },
    description: 'Create announcement request body',
  },
)

export const AnnouncementPaginatedLinksSchema = t.Object(
  {
    first: t.Optional(AnnouncementLinkSchema),
    last: t.Optional(AnnouncementLinkSchema),
    next: t.Optional(AnnouncementLinkSchema),
    prev: t.Optional(AnnouncementLinkSchema),
    self: AnnouncementLinkSchema,
  },
  {
    example: {
      next: { href: 'href', type: 'type' },
      last: { href: 'href', type: 'type' },
      prev: { href: 'href', type: 'type' },
      self: { href: 'href', type: 'type' },
      first: { href: 'href', type: 'type' },
    },
  },
)

export const AnnouncementPatchOperationSchema = t.Object(
  {
    op: t.String({ example: 'replace', description: 'The type of operation to perform' }),
    path: t.String({
      example: '/exampleField',
      description: 'A JSON Pointer string specifying the part of the document to operate on',
    }),
    value: t.Optional(t.Unknown()),
  },
  { example: { op: 'replace', path: '/exampleField', value: 'new example value' } },
)

export const AnnouncementJSONPatchSchema = t.Array(AnnouncementPatchOperationSchema)

export const GetAnnouncementsPublic200ResponseSchema = t.Object(
  { items: t.Array(AnnouncementResponseSchema), _links: AnnouncementPaginatedLinksSchema },
  {
    example: {
      _links: {
        next: { href: 'href', type: 'type' },
        last: { href: 'href', type: 'type' },
        prev: { href: 'href', type: 'type' },
        self: { href: 'href', type: 'type' },
        first: { href: 'href', type: 'type' },
      },
      items: [
        {
          severity: 'info',
          _access: {
            allowed: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
            denied: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
          },
          _links: { parent: { href: 'href', type: 'type' } },
          startTime: 1731439812,
          _id: '1234567890',
          isDismissible: true,
          endTime: 1731439880,
          title: 'System Maintenance Notice',
          message:
            '**Important Update:**\n\nPlease be aware of the upcoming maintenance scheduled for *October 31st, 2024*. The system will be unavailable from **12:00 AM** to **4:00 AM**.',
          _status: 'active',
        },
        {
          severity: 'info',
          _access: {
            allowed: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
            denied: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
          },
          _links: { parent: { href: 'href', type: 'type' } },
          startTime: 1731439812,
          _id: '1234567890',
          isDismissible: true,
          endTime: 1731439880,
          title: 'System Maintenance Notice',
          message:
            '**Important Update:**\n\nPlease be aware of the upcoming maintenance scheduled for *October 31st, 2024*. The system will be unavailable from **12:00 AM** to **4:00 AM**.',
          _status: 'active',
        },
      ],
    },
  },
)

export const ApprovalRequestSettingSchema = t.Object(
  {
    required: t.Boolean({
      example: true,
      description: 'If approvals are required for this environment',
    }),
    bypassApprovalsForPendingChanges: t.Boolean({
      example: false,
      description: 'Whether to skip approvals for pending changes',
    }),
    minNumApprovals: t.Integer({
      format: 'int',
      maximum: 9007199254740991,
      example: 1,
      description:
        'Sets the amount of approvals required before a member can apply a change. The minimum is one and the maximum is five.\n',
    }),
    canReviewOwnRequest: t.Boolean({
      example: false,
      description: 'Allow someone who makes an approval request to apply their own change',
    }),
    canApplyDeclinedChanges: t.Boolean({
      example: true,
      description: 'Allow applying the change as long as at least one person has approved',
    }),
    autoApplyApprovedChanges: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description:
            'Automatically apply changes that have been approved by all reviewers. This field is only applicable for approval services other than LaunchDarkly.\n',
        }),
        t.Null(),
      ]),
    ),
    serviceKind: t.String({
      example: 'launchdarkly',
      description: 'Which service to use for managing approvals',
    }),
    serviceConfig: t.Object(
      {},
      { example: {}, description: 'Arbitrary service-specific configuration' },
    ),
    requiredApprovalTags: t.Array(t.String(), {
      example: ['require-approval'],
      description:
        'Require approval only on flags with the provided tags. Otherwise all flags will require approval.\n',
    }),
    serviceKindConfigurationId: t.Optional(
      t.Union([
        t.String({
          example: '1ef45a85-218f-4428-a8b2-a97e5f56c258',
          description:
            'Optional integration configuration ID of a custom approval integration. This is an Enterprise-only feature.\n',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Configuration that controls how changes to a resource are gated by approvals.' },
)

export const ApprovalRequestSettingWithEnvsSchema = t.Object({
  environments: t.Optional(
    t.Record(t.String(), ApprovalRequestSettingSchema, {
      description: 'Environment-specific overrides.',
    }),
  ),
  _default: t.Optional(ApprovalRequestSettingSchema),
  _strict: t.Optional(ApprovalRequestSettingSchema),
})

export const ApprovalRequestSettingsSchema = t.Record(
  t.String(),
  ApprovalRequestSettingWithEnvsSchema,
)

export const ApprovalRequestSettingsPatchSchema = t.Object(
  {
    autoApplyApprovedChanges: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description:
            'Automatically apply changes that have been approved by all reviewers. This field is only applicable for approval services other than LaunchDarkly.\n',
        }),
        t.Null(),
      ]),
    ),
    bypassApprovalsForPendingChanges: t.Optional(
      t.Boolean({ example: false, description: 'Whether to skip approvals for pending changes' }),
    ),
    canApplyDeclinedChanges: t.Optional(
      t.Boolean({
        example: true,
        description: 'Allow applying the change as long as at least one person has approved',
      }),
    ),
    canReviewOwnRequest: t.Optional(
      t.Boolean({
        example: false,
        description: 'Allow someone who makes an approval request to apply their own change',
      }),
    ),
    environmentKey: t.String(),
    minNumApprovals: t.Optional(
      t.Integer({
        format: 'int',
        maximum: 9007199254740991,
        example: 1,
        description:
          'Sets the amount of approvals required before a member can apply a change. The minimum is one and the maximum is five.\n',
      }),
    ),
    required: t.Optional(
      t.Boolean({ example: true, description: 'If approvals are required for this environment' }),
    ),
    requiredApprovalTags: t.Optional(
      t.Array(t.String(), {
        example: ['require-approval'],
        description:
          'Require approval only on flags with the provided tags. Otherwise all flags will require approval.\n',
      }),
    ),
    resourceKind: t.String(),
    serviceConfig: t.Optional(
      t.Object({}, { example: {}, description: 'Arbitrary service-specific configuration' }),
    ),
    serviceKind: t.Optional(
      t.String({
        example: 'launchdarkly',
        description: 'Which service to use for managing approvals',
      }),
    ),
    serviceKindConfigurationId: t.Optional(
      t.Union([
        t.String({
          example: '1ef45a85-218f-4428-a8b2-a97e5f56c258',
          description:
            'Optional integration configuration ID of a custom approval integration. This is an Enterprise-only feature.\n',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      resourceKind: 'resourceKind',
      serviceKind: 'launchdarkly',
      canReviewOwnRequest: false,
      requiredApprovalTags: ['require-approval'],
      serviceConfig: {},
      serviceKindConfigurationId: '1ef45a85-218f-4428-a8b2-a97e5f56c258',
      bypassApprovalsForPendingChanges: false,
      canApplyDeclinedChanges: true,
      minNumApprovals: 1,
      autoApplyApprovedChanges: true,
      required: true,
      environmentKey: 'environmentKey',
    },
  },
)

export const ViewsLinkSchema = t.Object(
  { href: t.Optional(t.String()), type: t.Optional(t.String()) },
  { example: { href: 'href', type: 'type' } },
)

export const ViewsPaginatedLinksSchema = t.Object(
  {
    first: t.Optional(ViewsLinkSchema),
    last: t.Optional(ViewsLinkSchema),
    next: t.Optional(ViewsLinkSchema),
    prev: t.Optional(ViewsLinkSchema),
    self: ViewsLinkSchema,
  },
  {
    example: {
      next: { href: 'href', type: 'type' },
      last: { href: 'href', type: 'type' },
      prev: { href: 'href', type: 'type' },
      self: { href: 'href', type: 'type' },
      first: { href: 'href', type: 'type' },
    },
  },
)

export const ViewsAccessDeniedReasonSchema = t.Object(
  {
    resources: t.Optional(
      t.Array(t.String(), {
        example: ['proj/*:env/*;qa_*:/flag/*'],
        description: 'Resource specifier strings',
      }),
    ),
    notResources: t.Optional(
      t.Array(t.String(), {
        description:
          'Targeted resources are the resources NOT in this list. The <code>resources</code> and <code>notActions</code> fields must be empty to use this field.',
      }),
    ),
    actions: t.Optional(
      t.Array(ActionSpecifierSchema, {
        example: ['*'],
        description: 'Actions to perform on a resource',
      }),
    ),
    notActions: t.Optional(
      t.Array(ActionSpecifierSchema, {
        description:
          'Targeted actions are the actions NOT in this list. The <code>actions</code> and <code>notResources</code> fields must be empty to use this field.',
      }),
    ),
    effect: t.UnionEnum(['allow', 'deny'], {
      example: 'allow',
      description: 'Whether this statement should allow or deny actions on the resources.',
      default: undefined,
    }),
    role_name: t.Optional(t.String()),
  },
  {
    example: {
      role_name: 'role_name',
      notActions: [null, null],
      notResources: ['notResources', 'notResources'],
      effect: 'allow',
      resources: ['proj/*:env/*;qa_*:/flag/*'],
      actions: ['*'],
    },
  },
)

export const ViewsAccessDeniedSchema = t.Object(
  { action: t.String(), reason: ViewsAccessDeniedReasonSchema },
  {
    example: {
      reason: {
        role_name: 'role_name',
        notActions: [null, null],
        notResources: ['notResources', 'notResources'],
        effect: 'allow',
        resources: ['proj/*:env/*;qa_*:/flag/*'],
        actions: ['*'],
      },
      action: 'action',
    },
  },
)

export const ViewsAccessAllowedReasonSchema = t.Object(
  {
    resources: t.Optional(
      t.Array(t.String(), {
        example: ['proj/*:env/*;qa_*:/flag/*'],
        description: 'Resource specifier strings',
      }),
    ),
    notResources: t.Optional(
      t.Array(t.String(), {
        description:
          'Targeted resources are the resources NOT in this list. The <code>resources</code> and <code>notActions</code> fields must be empty to use this field.',
      }),
    ),
    actions: t.Optional(
      t.Array(ActionSpecifierSchema, {
        example: ['*'],
        description: 'Actions to perform on a resource',
      }),
    ),
    notActions: t.Optional(
      t.Array(ActionSpecifierSchema, {
        description:
          'Targeted actions are the actions NOT in this list. The <code>actions</code> and <code>notResources</code> fields must be empty to use this field.',
      }),
    ),
    effect: t.UnionEnum(['allow', 'deny'], {
      example: 'allow',
      description: 'Whether this statement should allow or deny actions on the resources.',
      default: undefined,
    }),
    role_name: t.Optional(t.String()),
  },
  {
    example: {
      role_name: 'role_name',
      notActions: [null, null],
      notResources: ['notResources', 'notResources'],
      effect: 'allow',
      resources: ['proj/*:env/*;qa_*:/flag/*'],
      actions: ['*'],
    },
  },
)

export const ViewsAccessAllowedRepSchema = t.Object(
  { action: t.String(), reason: ViewsAccessAllowedReasonSchema },
  {
    example: {
      reason: {
        role_name: 'role_name',
        notActions: [null, null],
        notResources: ['notResources', 'notResources'],
        effect: 'allow',
        resources: ['proj/*:env/*;qa_*:/flag/*'],
        actions: ['*'],
      },
      action: 'action',
    },
  },
)

export const ViewsAccessSchema = t.Object({
  denied: t.Array(ViewsAccessDeniedSchema),
  allowed: t.Array(ViewsAccessAllowedRepSchema),
})

export const ViewsAccessRepSchema = ViewsAccessSchema

export const ViewsMaintainerMemberSchema = t.Object(
  {
    id: t.String(),
    email: t.String(),
    role: t.String(),
    firstName: t.Optional(t.String()),
    lastName: t.Optional(t.String()),
  },
  {
    example: {
      firstName: 'firstName',
      lastName: 'lastName',
      role: 'role',
      id: 'id',
      email: 'email',
    },
  },
)

export const ViewsMaintainerTeamSchema = t.Object(
  { id: t.String(), key: t.String(), name: t.String() },
  { example: { name: 'name', id: 'id', key: 'key' } },
)

export const MaintainerSchema = t.Object(
  {
    id: t.String(),
    kind: t.String(),
    maintainerMember: t.Optional(ViewsMaintainerMemberSchema),
    maintainerTeam: t.Optional(ViewsMaintainerTeamSchema),
  },
  {
    example: {
      kind: 'kind',
      maintainerMember: {
        firstName: 'firstName',
        lastName: 'lastName',
        role: 'role',
        id: 'id',
        email: 'email',
      },
      id: 'id',
      maintainerTeam: { name: 'name', id: 'id', key: 'key' },
    },
  },
)

export const ViewsSelfLinkSchema = t.Object(
  { self: CoreLinkSchema },
  { example: { self: { href: 'href', type: 'type' } } },
)

export const ExpandedDirectlyLinkedFlagSchema = t.Object(
  { key: t.String(), name: t.String(), links: ViewsSelfLinkSchema },
  { example: { name: 'name', links: { self: { href: 'href', type: 'type' } }, key: 'key' } },
)

export const ExpandedDirectlyLinkedFlagsSchema = t.Object(
  {
    items: t.Array(ExpandedDirectlyLinkedFlagSchema),
    totalCount: t.Integer({ maximum: 9007199254740991 }),
  },
  {
    example: {
      totalCount: 2,
      items: [
        { name: 'name', links: { self: { href: 'href', type: 'type' } }, key: 'key' },
        { name: 'name', links: { self: { href: 'href', type: 'type' } }, key: 'key' },
      ],
    },
  },
)

export const FlagsSummarySchema = t.Object(
  {
    count: t.Integer({ maximum: 9007199254740991 }),
    linkedFlags: t.Optional(ExpandedDirectlyLinkedFlagsSchema),
  },
  {
    example: {
      count: 5,
      linkedFlags: {
        totalCount: 2,
        items: [
          { name: 'name', links: { self: { href: 'href', type: 'type' } }, key: 'key' },
          { name: 'name', links: { self: { href: 'href', type: 'type' } }, key: 'key' },
        ],
      },
    },
  },
)

export const ExpandedDirectlyLinkedSegmentSchema = t.Object(
  { key: t.String(), name: t.String(), environmentId: t.String(), links: ViewsSelfLinkSchema },
  {
    example: {
      environmentId: 'environmentId',
      name: 'name',
      links: { self: { href: 'href', type: 'type' } },
      key: 'key',
    },
  },
)

export const ExpandedDirectlyLinkedSegmentsSchema = t.Object(
  {
    items: t.Array(ExpandedDirectlyLinkedSegmentSchema),
    totalCount: t.Integer({ maximum: 9007199254740991 }),
  },
  {
    example: {
      totalCount: 9,
      items: [
        {
          environmentId: 'environmentId',
          name: 'name',
          links: { self: { href: 'href', type: 'type' } },
          key: 'key',
        },
        {
          environmentId: 'environmentId',
          name: 'name',
          links: { self: { href: 'href', type: 'type' } },
          key: 'key',
        },
      ],
    },
  },
)

export const SegmentsSummarySchema = t.Object(
  {
    count: t.Integer({ maximum: 9007199254740991 }),
    linkedSegments: t.Optional(ExpandedDirectlyLinkedSegmentsSchema),
  },
  {
    example: {
      linkedSegments: {
        totalCount: 9,
        items: [
          {
            environmentId: 'environmentId',
            name: 'name',
            links: { self: { href: 'href', type: 'type' } },
            key: 'key',
          },
          {
            environmentId: 'environmentId',
            name: 'name',
            links: { self: { href: 'href', type: 'type' } },
            key: 'key',
          },
        ],
      },
      count: 7,
    },
  },
)

export const MetricsSummarySchema = t.Object(
  { count: t.Integer({ maximum: 9007199254740991 }) },
  { example: { count: 3 } },
)

export const AIConfigsSummarySchema = t.Object(
  { count: t.Integer({ maximum: 9007199254740991 }) },
  { example: { count: 2 } },
)

export const ResourceSummarySchema = t.Object(
  {
    flagCount: t.Integer({ maximum: 9007199254740991 }),
    segmentCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalCount: t.Integer({ maximum: 9007199254740991 }),
  },
  { example: { flagCount: 4, totalCount: 1, segmentCount: 7 } },
)

export const ViewsMemberSummarySchema = t.Object(
  {
    _links: t.Record(t.String(), ViewsLinkSchema, {
      example: {
        self: { href: '/api/v2/members/569f183514f4432160000007', type: 'application/json' },
      },
      description: 'The location and content type of related resources',
    }),
    _id: t.String({ example: '569f183514f4432160000007', description: "The member's ID" }),
    firstName: t.Optional(t.String({ example: 'Ariel', description: "The member's first name" })),
    lastName: t.Optional(t.String({ example: 'Flores', description: "The member's last name" })),
    role: t.String({
      example: 'admin',
      description:
        "The member's base role. If the member has no additional roles, this role will be in effect.",
    }),
    email: t.String({ example: 'ariel@acme.com', description: "The member's email address" }),
  },
  {
    example: {
      firstName: 'Ariel',
      lastName: 'Flores',
      role: 'admin',
      _links: {
        self: { href: '/api/v2/members/569f183514f4432160000007', type: 'application/json' },
      },
      _id: '569f183514f4432160000007',
      email: 'ariel@acme.com',
    },
  },
)

export const ViewsMemberTeamSummaryRepSchema = t.Object(
  {
    customRoleKeys: t.Array(t.String(), {
      example: ['access-to-test-projects'],
      description: 'A list of keys of the custom roles this team has access to',
    }),
    key: t.String({ example: 'team-key-123abc', description: 'The team key' }),
    _links: t.Optional(t.Record(t.String(), ViewsLinkSchema)),
    name: t.String({ example: 'QA Team', description: 'The team name' }),
  },
  {
    example: {
      _links: { key: { href: 'href', type: 'type' } },
      name: 'QA Team',
      customRoleKeys: ['access-to-test-projects'],
      key: 'team-key-123abc',
    },
  },
)

export const ExpandedFlagMaintainerSchema = t.Object(
  {
    key: t.String({
      description: 'The ID of the maintainer member, or the key of the maintainer team',
    }),
    kind: t.UnionEnum(['member', 'team'], {
      description: 'The type of the maintainer',
      default: undefined,
    }),
    _member: t.Optional(ViewsMemberSummarySchema),
    _team: t.Optional(ViewsMemberTeamSummaryRepSchema),
  },
  {
    example: {
      kind: 'member',
      _member: {
        firstName: 'Ariel',
        lastName: 'Flores',
        role: 'admin',
        _links: {
          self: { href: '/api/v2/members/569f183514f4432160000007', type: 'application/json' },
        },
        _id: '569f183514f4432160000007',
        email: 'ariel@acme.com',
      },
      _team: {
        _links: { key: { href: 'href', type: 'type' } },
        name: 'QA Team',
        customRoleKeys: ['access-to-test-projects'],
        key: 'team-key-123abc',
      },
      key: 'key',
    },
  },
)

export const ExpandedFlagSchema = t.Object(
  {
    key: t.String({ description: 'A unique key used to reference the flag' }),
    name: t.String({ description: 'A human-friendly name for the flag' }),
    description: t.Optional(t.String({ description: 'Description of the flag' })),
    creationDate: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Creation date in milliseconds',
      }),
    ),
    _version: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Version of the flag' }),
    ),
    archived: t.Optional(t.Boolean({ description: 'Whether the flag is archived' })),
    tags: t.Optional(t.Array(t.String(), { description: 'Tags for the flag' })),
    temporary: t.Optional(t.Boolean({ description: 'Whether the flag is temporary' })),
    includeInSnippet: t.Optional(t.Boolean({ description: 'Whether to include in snippet' })),
    maintainer: t.Optional(ExpandedFlagMaintainerSchema),
    _links: t.Optional(ParentAndSelfLinksSchema),
  },
  {
    example: {
      archived: true,
      temporary: true,
      includeInSnippet: true,
      _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
      name: 'name',
      description: 'description',
      creationDate: 7,
      _version: 1,
      key: 'key',
      maintainer: {
        kind: 'member',
        _member: {
          firstName: 'Ariel',
          lastName: 'Flores',
          role: 'admin',
          _links: {
            self: { href: '/api/v2/members/569f183514f4432160000007', type: 'application/json' },
          },
          _id: '569f183514f4432160000007',
          email: 'ariel@acme.com',
        },
        _team: {
          _links: { key: { href: 'href', type: 'type' } },
          name: 'QA Team',
          customRoleKeys: ['access-to-test-projects'],
          key: 'team-key-123abc',
        },
        key: 'key',
      },
      tags: ['tags', 'tags'],
    },
    description:
      'Flag representation for Views API - contains only fields actually used by the Views service',
  },
)

export const ExpandedLinkedFlagsSchema = t.Object(
  { items: t.Array(ExpandedFlagSchema), totalCount: t.Integer({ maximum: 9007199254740991 }) },
  {
    example: {
      totalCount: 4,
      items: [
        {
          archived: true,
          temporary: true,
          includeInSnippet: true,
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          name: 'name',
          description: 'description',
          creationDate: 7,
          _version: 1,
          key: 'key',
          maintainer: {
            kind: 'member',
            _member: {
              firstName: 'Ariel',
              lastName: 'Flores',
              role: 'admin',
              _links: {
                self: {
                  href: '/api/v2/members/569f183514f4432160000007',
                  type: 'application/json',
                },
              },
              _id: '569f183514f4432160000007',
              email: 'ariel@acme.com',
            },
            _team: {
              _links: { key: { href: 'href', type: 'type' } },
              name: 'QA Team',
              customRoleKeys: ['access-to-test-projects'],
              key: 'team-key-123abc',
            },
            key: 'key',
          },
          tags: ['tags', 'tags'],
        },
        {
          archived: true,
          temporary: true,
          includeInSnippet: true,
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          name: 'name',
          description: 'description',
          creationDate: 7,
          _version: 1,
          key: 'key',
          maintainer: {
            kind: 'member',
            _member: {
              firstName: 'Ariel',
              lastName: 'Flores',
              role: 'admin',
              _links: {
                self: {
                  href: '/api/v2/members/569f183514f4432160000007',
                  type: 'application/json',
                },
              },
              _id: '569f183514f4432160000007',
              email: 'ariel@acme.com',
            },
            _team: {
              _links: { key: { href: 'href', type: 'type' } },
              name: 'QA Team',
              customRoleKeys: ['access-to-test-projects'],
              key: 'team-key-123abc',
            },
            key: 'key',
          },
          tags: ['tags', 'tags'],
        },
      ],
    },
    description:
      "Details on linked flags for a view - requires passing the 'allFlags' expand field",
  },
)

export const ExpandedSegmentSchema = t.Object(
  {
    key: t.String({ description: 'A unique key used to reference the segment' }),
    name: t.String({ description: 'A human-friendly name for the segment' }),
    environmentId: t.Optional(t.String({ description: 'Environment ID of the segment' })),
    environmentKey: t.Optional(t.String({ description: 'Environment key of the segment' })),
    description: t.Optional(t.String({ description: 'Description of the segment' })),
    creationDate: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Creation date in milliseconds',
      }),
    ),
    lastModifiedDate: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Last modification date in milliseconds',
      }),
    ),
    deleted: t.Optional(t.Boolean({ description: 'Whether the segment is deleted' })),
    tags: t.Optional(t.Array(t.String(), { description: 'Tags for the segment' })),
    unbounded: t.Optional(t.Boolean({ description: 'Whether the segment is unbounded' })),
    version: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Version of the segment' }),
    ),
    generation: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Generation of the segment' }),
    ),
    _links: t.Optional(ParentAndSelfLinksSchema),
  },
  {
    example: {
      generation: 6,
      lastModifiedDate: 9,
      _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
      description: 'description',
      creationDate: 5,
      version: 9,
      environmentKey: 'environmentKey',
      tags: ['tags', 'tags'],
      environmentId: 'environmentId',
      deleted: true,
      name: 'name',
      unbounded: true,
      key: 'key',
    },
    description:
      'Segment representation for Views API - contains only fields actually used by the Views service',
  },
)

export const ExpandedLinkedSegmentsSchema = t.Object(
  { items: t.Array(ExpandedSegmentSchema), totalCount: t.Integer({ maximum: 9007199254740991 }) },
  {
    example: {
      totalCount: 8,
      items: [
        {
          generation: 6,
          lastModifiedDate: 9,
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          description: 'description',
          creationDate: 5,
          version: 9,
          environmentKey: 'environmentKey',
          tags: ['tags', 'tags'],
          environmentId: 'environmentId',
          deleted: true,
          name: 'name',
          unbounded: true,
          key: 'key',
        },
        {
          generation: 6,
          lastModifiedDate: 9,
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          description: 'description',
          creationDate: 5,
          version: 9,
          environmentKey: 'environmentKey',
          tags: ['tags', 'tags'],
          environmentId: 'environmentId',
          deleted: true,
          name: 'name',
          unbounded: true,
          key: 'key',
        },
      ],
    },
    description:
      "Details on linked segments for a view - requires passing the 'allSegments' expand field",
  },
)

export const ExpandedMetricSchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'A unique key used to reference the metric' })),
    name: t.Optional(t.String({ description: 'A human-friendly name for the metric' })),
    creationDate: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Creation date in milliseconds',
      }),
    ),
    lastModified: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Last modification date in milliseconds',
      }),
    ),
    isActive: t.Optional(t.Boolean({ description: 'Whether the metric is active' })),
    eventKey: t.Optional(t.String({ description: 'Event key for the metric' })),
    _id: t.Optional(t.String({ description: 'ID of the metric' })),
    _versionId: t.Optional(t.String({ description: 'Version ID of the metric' })),
    kind: t.Optional(t.String({ description: 'Kind of the Metric' })),
    category: t.Optional(t.String({ description: 'Category of the Metric' })),
    description: t.Optional(t.String({ description: 'Description of the Metric' })),
    isNumeric: t.Optional(t.Boolean()),
    lastSeen: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Last seen date in milliseconds',
      }),
    ),
    _links: t.Optional(ParentAndSelfLinksSchema),
  },
  {
    example: {
      _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
      kind: 'kind',
      description: 'description',
      creationDate: 9,
      isActive: true,
      lastSeen: 3,
      eventKey: 'eventKey',
      _versionId: '_versionId',
      isNumeric: true,
      name: 'name',
      lastModified: 6,
      _id: '_id',
      category: 'category',
      key: 'key',
    },
    description:
      'Metric representation for Views API - contains only fields actually used by the Views service',
  },
)

export const ExpandedLinkedMetricsSchema = t.Object(
  { items: t.Array(ExpandedMetricSchema), totalCount: t.Integer({ maximum: 9007199254740991 }) },
  {
    example: {
      totalCount: 6,
      items: [
        {
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          kind: 'kind',
          description: 'description',
          creationDate: 9,
          isActive: true,
          lastSeen: 3,
          eventKey: 'eventKey',
          _versionId: '_versionId',
          isNumeric: true,
          name: 'name',
          lastModified: 6,
          _id: '_id',
          category: 'category',
          key: 'key',
        },
        {
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          kind: 'kind',
          description: 'description',
          creationDate: 9,
          isActive: true,
          lastSeen: 3,
          eventKey: 'eventKey',
          _versionId: '_versionId',
          isNumeric: true,
          name: 'name',
          lastModified: 6,
          _id: '_id',
          category: 'category',
          key: 'key',
        },
      ],
    },
  },
)

export const ExpandedAIConfigSchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'A unique key used to reference the AI config' })),
    name: t.Optional(t.String({ description: 'A human-friendly name for the AI config' })),
    tags: t.Optional(t.Array(t.String(), { description: 'Tags for the AI config' })),
    description: t.Optional(t.String({ description: 'Description of the AI config' })),
    version: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Version of the AI config' }),
    ),
    createdAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Creation date in milliseconds',
      }),
    ),
    updatedAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Last modification date in milliseconds',
      }),
    ),
    flagKey: t.Optional(
      t.String({ description: 'Key of the flag that this AI config is attached to' }),
    ),
    _links: t.Optional(ParentAndSelfLinksSchema),
  },
  {
    example: {
      createdAt: 2,
      _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
      name: 'name',
      description: 'description',
      version: 1,
      key: 'key',
      flagKey: 'flagKey',
      tags: ['tags', 'tags'],
      updatedAt: 6,
    },
    description:
      'Agent config representation for Views API - contains only fields actually used by the Views service',
  },
)

export const ExpandedLinkedAIConfigsSchema = t.Object(
  { items: t.Array(ExpandedAIConfigSchema), totalCount: t.Integer({ maximum: 9007199254740991 }) },
  {
    example: {
      totalCount: 6,
      items: [
        {
          createdAt: 2,
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          name: 'name',
          description: 'description',
          version: 1,
          key: 'key',
          flagKey: 'flagKey',
          tags: ['tags', 'tags'],
          updatedAt: 6,
        },
        {
          createdAt: 2,
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          name: 'name',
          description: 'description',
          version: 1,
          key: 'key',
          flagKey: 'flagKey',
          tags: ['tags', 'tags'],
          updatedAt: 6,
        },
      ],
    },
  },
)

export const ExpandedLinkedResourcesFlagsSchema = t.Object(
  { items: t.Array(ExpandedFlagSchema), totalCount: t.Integer({ maximum: 9007199254740991 }) },
  {
    example: {
      totalCount: 5,
      items: [
        {
          archived: true,
          temporary: true,
          includeInSnippet: true,
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          name: 'name',
          description: 'description',
          creationDate: 7,
          _version: 1,
          key: 'key',
          maintainer: {
            kind: 'member',
            _member: {
              firstName: 'Ariel',
              lastName: 'Flores',
              role: 'admin',
              _links: {
                self: {
                  href: '/api/v2/members/569f183514f4432160000007',
                  type: 'application/json',
                },
              },
              _id: '569f183514f4432160000007',
              email: 'ariel@acme.com',
            },
            _team: {
              _links: { key: { href: 'href', type: 'type' } },
              name: 'QA Team',
              customRoleKeys: ['access-to-test-projects'],
              key: 'team-key-123abc',
            },
            key: 'key',
          },
          tags: ['tags', 'tags'],
        },
        {
          archived: true,
          temporary: true,
          includeInSnippet: true,
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          name: 'name',
          description: 'description',
          creationDate: 7,
          _version: 1,
          key: 'key',
          maintainer: {
            kind: 'member',
            _member: {
              firstName: 'Ariel',
              lastName: 'Flores',
              role: 'admin',
              _links: {
                self: {
                  href: '/api/v2/members/569f183514f4432160000007',
                  type: 'application/json',
                },
              },
              _id: '569f183514f4432160000007',
              email: 'ariel@acme.com',
            },
            _team: {
              _links: { key: { href: 'href', type: 'type' } },
              name: 'QA Team',
              customRoleKeys: ['access-to-test-projects'],
              key: 'team-key-123abc',
            },
            key: 'key',
          },
          tags: ['tags', 'tags'],
        },
      ],
    },
    title: 'ExpandedLinkedResourcesFlags',
  },
)

export const ExpandedLinkedResourcesSegmentsSchema = t.Object(
  { items: t.Array(ExpandedSegmentSchema), totalCount: t.Integer({ maximum: 9007199254740991 }) },
  {
    example: {
      totalCount: 6,
      items: [
        {
          generation: 6,
          lastModifiedDate: 9,
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          description: 'description',
          creationDate: 5,
          version: 9,
          environmentKey: 'environmentKey',
          tags: ['tags', 'tags'],
          environmentId: 'environmentId',
          deleted: true,
          name: 'name',
          unbounded: true,
          key: 'key',
        },
        {
          generation: 6,
          lastModifiedDate: 9,
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          description: 'description',
          creationDate: 5,
          version: 9,
          environmentKey: 'environmentKey',
          tags: ['tags', 'tags'],
          environmentId: 'environmentId',
          deleted: true,
          name: 'name',
          unbounded: true,
          key: 'key',
        },
      ],
    },
    title: 'ExpandedLinkedResourcesSegments',
  },
)

export const ExpandedLinkedResourcesItemsSchema = t.Object(
  {
    flags: ExpandedLinkedResourcesFlagsSchema,
    segments: t.Optional(ExpandedLinkedResourcesSegmentsSchema),
  },
  {
    example: {
      flags: {
        totalCount: 5,
        items: [
          {
            archived: true,
            temporary: true,
            includeInSnippet: true,
            _links: {
              parent: { href: 'href', type: 'type' },
              self: { href: 'href', type: 'type' },
            },
            name: 'name',
            description: 'description',
            creationDate: 7,
            _version: 1,
            key: 'key',
            maintainer: {
              kind: 'member',
              _member: {
                firstName: 'Ariel',
                lastName: 'Flores',
                role: 'admin',
                _links: {
                  self: {
                    href: '/api/v2/members/569f183514f4432160000007',
                    type: 'application/json',
                  },
                },
                _id: '569f183514f4432160000007',
                email: 'ariel@acme.com',
              },
              _team: {
                _links: { key: { href: 'href', type: 'type' } },
                name: 'QA Team',
                customRoleKeys: ['access-to-test-projects'],
                key: 'team-key-123abc',
              },
              key: 'key',
            },
            tags: ['tags', 'tags'],
          },
          {
            archived: true,
            temporary: true,
            includeInSnippet: true,
            _links: {
              parent: { href: 'href', type: 'type' },
              self: { href: 'href', type: 'type' },
            },
            name: 'name',
            description: 'description',
            creationDate: 7,
            _version: 1,
            key: 'key',
            maintainer: {
              kind: 'member',
              _member: {
                firstName: 'Ariel',
                lastName: 'Flores',
                role: 'admin',
                _links: {
                  self: {
                    href: '/api/v2/members/569f183514f4432160000007',
                    type: 'application/json',
                  },
                },
                _id: '569f183514f4432160000007',
                email: 'ariel@acme.com',
              },
              _team: {
                _links: { key: { href: 'href', type: 'type' } },
                name: 'QA Team',
                customRoleKeys: ['access-to-test-projects'],
                key: 'team-key-123abc',
              },
              key: 'key',
            },
            tags: ['tags', 'tags'],
          },
        ],
      },
      segments: {
        totalCount: 6,
        items: [
          {
            generation: 6,
            lastModifiedDate: 9,
            _links: {
              parent: { href: 'href', type: 'type' },
              self: { href: 'href', type: 'type' },
            },
            description: 'description',
            creationDate: 5,
            version: 9,
            environmentKey: 'environmentKey',
            tags: ['tags', 'tags'],
            environmentId: 'environmentId',
            deleted: true,
            name: 'name',
            unbounded: true,
            key: 'key',
          },
          {
            generation: 6,
            lastModifiedDate: 9,
            _links: {
              parent: { href: 'href', type: 'type' },
              self: { href: 'href', type: 'type' },
            },
            description: 'description',
            creationDate: 5,
            version: 9,
            environmentKey: 'environmentKey',
            tags: ['tags', 'tags'],
            environmentId: 'environmentId',
            deleted: true,
            name: 'name',
            unbounded: true,
            key: 'key',
          },
        ],
      },
    },
    title: 'ExpandedLinkedResourcesItems',
  },
)

export const ExpandedLinkedResourcesSchema = t.Object(
  {
    items: ExpandedLinkedResourcesItemsSchema,
    totalCount: t.Integer({ maximum: 9007199254740991 }),
  },
  {
    example: {
      totalCount: 7,
      items: {
        flags: {
          totalCount: 5,
          items: [
            {
              archived: true,
              temporary: true,
              includeInSnippet: true,
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              name: 'name',
              description: 'description',
              creationDate: 7,
              _version: 1,
              key: 'key',
              maintainer: {
                kind: 'member',
                _member: {
                  firstName: 'Ariel',
                  lastName: 'Flores',
                  role: 'admin',
                  _links: {
                    self: {
                      href: '/api/v2/members/569f183514f4432160000007',
                      type: 'application/json',
                    },
                  },
                  _id: '569f183514f4432160000007',
                  email: 'ariel@acme.com',
                },
                _team: {
                  _links: { key: { href: 'href', type: 'type' } },
                  name: 'QA Team',
                  customRoleKeys: ['access-to-test-projects'],
                  key: 'team-key-123abc',
                },
                key: 'key',
              },
              tags: ['tags', 'tags'],
            },
            {
              archived: true,
              temporary: true,
              includeInSnippet: true,
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              name: 'name',
              description: 'description',
              creationDate: 7,
              _version: 1,
              key: 'key',
              maintainer: {
                kind: 'member',
                _member: {
                  firstName: 'Ariel',
                  lastName: 'Flores',
                  role: 'admin',
                  _links: {
                    self: {
                      href: '/api/v2/members/569f183514f4432160000007',
                      type: 'application/json',
                    },
                  },
                  _id: '569f183514f4432160000007',
                  email: 'ariel@acme.com',
                },
                _team: {
                  _links: { key: { href: 'href', type: 'type' } },
                  name: 'QA Team',
                  customRoleKeys: ['access-to-test-projects'],
                  key: 'team-key-123abc',
                },
                key: 'key',
              },
              tags: ['tags', 'tags'],
            },
          ],
        },
        segments: {
          totalCount: 6,
          items: [
            {
              generation: 6,
              lastModifiedDate: 9,
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              description: 'description',
              creationDate: 5,
              version: 9,
              environmentKey: 'environmentKey',
              tags: ['tags', 'tags'],
              environmentId: 'environmentId',
              deleted: true,
              name: 'name',
              unbounded: true,
              key: 'key',
            },
            {
              generation: 6,
              lastModifiedDate: 9,
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              description: 'description',
              creationDate: 5,
              version: 9,
              environmentKey: 'environmentKey',
              tags: ['tags', 'tags'],
              environmentId: 'environmentId',
              deleted: true,
              name: 'name',
              unbounded: true,
              key: 'key',
            },
          ],
        },
      },
    },
    description:
      "Details on linked resources for a view - requires passing the 'allResources' expand field",
  },
)

export const ViewSchema = t.Object(
  {
    _access: t.Optional(ViewsAccessRepSchema),
    _links: t.Optional(ParentAndSelfLinksSchema),
    id: t.String({ description: 'Unique ID of this view' }),
    accountId: t.String({ description: 'ID of the account that owns this view' }),
    projectId: t.String({ description: 'ID of the project this view belongs to' }),
    projectKey: t.String({ description: 'Key of the project this view belongs to' }),
    key: t.String({ description: 'Unique key for the view within the account/project' }),
    name: t.String({ description: 'Human-readable name for the view' }),
    description: t.String({ description: 'Optional detailed description of the view' }),
    _affectsSdkPayload: t.Boolean({
      description: 'Whether this view is used to filter SDK payloads',
    }),
    generateSdkKeys: t.ReadonlyOptional(
      t.Boolean({
        description: 'Deprecated compatibility field. Mirrors `_affectsSdkPayload` during rollout.',
        readOnly: true,
        deprecated: true,
      }),
    ),
    version: t.Integer({
      maximum: 9007199254740991,
      description: 'Version number for tracking changes',
    }),
    tags: t.Array(t.String(), { description: 'Tags associated with this view' }),
    createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    updatedAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    deletedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    deleted: t.Boolean({ description: 'Whether this view is deleted', default: false }),
    maintainer: t.Optional(MaintainerSchema),
    flagsSummary: t.Optional(FlagsSummarySchema),
    segmentsSummary: t.Optional(SegmentsSummarySchema),
    metricsSummary: t.Optional(MetricsSummarySchema),
    aiConfigsSummary: t.Optional(AIConfigsSummarySchema),
    resourceSummary: t.Optional(ResourceSummarySchema),
    flagsExpanded: t.Optional(ExpandedLinkedFlagsSchema),
    segmentsExpanded: t.Optional(ExpandedLinkedSegmentsSchema),
    metricsExpanded: t.Optional(ExpandedLinkedMetricsSchema),
    aiConfigsExpanded: t.Optional(ExpandedLinkedAIConfigsSchema),
    resourcesExpanded: t.Optional(ExpandedLinkedResourcesSchema),
  },
  {
    example: {
      metricsExpanded: {
        totalCount: 6,
        items: [
          {
            _links: {
              parent: { href: 'href', type: 'type' },
              self: { href: 'href', type: 'type' },
            },
            kind: 'kind',
            description: 'description',
            creationDate: 9,
            isActive: true,
            lastSeen: 3,
            eventKey: 'eventKey',
            _versionId: '_versionId',
            isNumeric: true,
            name: 'name',
            lastModified: 6,
            _id: '_id',
            category: 'category',
            key: 'key',
          },
          {
            _links: {
              parent: { href: 'href', type: 'type' },
              self: { href: 'href', type: 'type' },
            },
            kind: 'kind',
            description: 'description',
            creationDate: 9,
            isActive: true,
            lastSeen: 3,
            eventKey: 'eventKey',
            _versionId: '_versionId',
            isNumeric: true,
            name: 'name',
            lastModified: 6,
            _id: '_id',
            category: 'category',
            key: 'key',
          },
        ],
      },
      _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
      description: 'description',
      maintainer: {
        kind: 'kind',
        maintainerMember: {
          firstName: 'firstName',
          lastName: 'lastName',
          role: 'role',
          id: 'id',
          email: 'email',
        },
        id: 'id',
        maintainerTeam: { name: 'name', id: 'id', key: 'key' },
      },
      metricsSummary: { count: 3 },
      createdAt: 6,
      projectKey: 'projectKey',
      _access: {
        allowed: [
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
        ],
        denied: [
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
          {
            reason: {
              role_name: 'role_name',
              notActions: [null, null],
              notResources: ['notResources', 'notResources'],
              effect: 'allow',
              resources: ['proj/*:env/*;qa_*:/flag/*'],
              actions: ['*'],
            },
            action: 'action',
          },
        ],
      },
      generateSdkKeys: true,
      flagsSummary: {
        count: 5,
        linkedFlags: {
          totalCount: 2,
          items: [
            { name: 'name', links: { self: { href: 'href', type: 'type' } }, key: 'key' },
            { name: 'name', links: { self: { href: 'href', type: 'type' } }, key: 'key' },
          ],
        },
      },
      id: 'id',
      aiConfigsSummary: { count: 2 },
      key: 'key',
      updatedAt: 1,
      resourcesExpanded: {
        totalCount: 7,
        items: {
          flags: {
            totalCount: 5,
            items: [
              {
                archived: true,
                temporary: true,
                includeInSnippet: true,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                name: 'name',
                description: 'description',
                creationDate: 7,
                _version: 1,
                key: 'key',
                maintainer: {
                  kind: 'member',
                  _member: {
                    firstName: 'Ariel',
                    lastName: 'Flores',
                    role: 'admin',
                    _links: {
                      self: {
                        href: '/api/v2/members/569f183514f4432160000007',
                        type: 'application/json',
                      },
                    },
                    _id: '569f183514f4432160000007',
                    email: 'ariel@acme.com',
                  },
                  _team: {
                    _links: { key: { href: 'href', type: 'type' } },
                    name: 'QA Team',
                    customRoleKeys: ['access-to-test-projects'],
                    key: 'team-key-123abc',
                  },
                  key: 'key',
                },
                tags: ['tags', 'tags'],
              },
              {
                archived: true,
                temporary: true,
                includeInSnippet: true,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                name: 'name',
                description: 'description',
                creationDate: 7,
                _version: 1,
                key: 'key',
                maintainer: {
                  kind: 'member',
                  _member: {
                    firstName: 'Ariel',
                    lastName: 'Flores',
                    role: 'admin',
                    _links: {
                      self: {
                        href: '/api/v2/members/569f183514f4432160000007',
                        type: 'application/json',
                      },
                    },
                    _id: '569f183514f4432160000007',
                    email: 'ariel@acme.com',
                  },
                  _team: {
                    _links: { key: { href: 'href', type: 'type' } },
                    name: 'QA Team',
                    customRoleKeys: ['access-to-test-projects'],
                    key: 'team-key-123abc',
                  },
                  key: 'key',
                },
                tags: ['tags', 'tags'],
              },
            ],
          },
          segments: {
            totalCount: 6,
            items: [
              {
                generation: 6,
                lastModifiedDate: 9,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                description: 'description',
                creationDate: 5,
                version: 9,
                environmentKey: 'environmentKey',
                tags: ['tags', 'tags'],
                environmentId: 'environmentId',
                deleted: true,
                name: 'name',
                unbounded: true,
                key: 'key',
              },
              {
                generation: 6,
                lastModifiedDate: 9,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                description: 'description',
                creationDate: 5,
                version: 9,
                environmentKey: 'environmentKey',
                tags: ['tags', 'tags'],
                environmentId: 'environmentId',
                deleted: true,
                name: 'name',
                unbounded: true,
                key: 'key',
              },
            ],
          },
        },
      },
      resourceSummary: { flagCount: 4, totalCount: 1, segmentCount: 7 },
      version: 0,
      tags: ['tags', 'tags'],
      accountId: 'accountId',
      deletedAt: 5,
      deleted: false,
      name: 'name',
      segmentsSummary: {
        linkedSegments: {
          totalCount: 9,
          items: [
            {
              environmentId: 'environmentId',
              name: 'name',
              links: { self: { href: 'href', type: 'type' } },
              key: 'key',
            },
            {
              environmentId: 'environmentId',
              name: 'name',
              links: { self: { href: 'href', type: 'type' } },
              key: 'key',
            },
          ],
        },
        count: 7,
      },
      aiConfigsExpanded: {
        totalCount: 6,
        items: [
          {
            createdAt: 2,
            _links: {
              parent: { href: 'href', type: 'type' },
              self: { href: 'href', type: 'type' },
            },
            name: 'name',
            description: 'description',
            version: 1,
            key: 'key',
            flagKey: 'flagKey',
            tags: ['tags', 'tags'],
            updatedAt: 6,
          },
          {
            createdAt: 2,
            _links: {
              parent: { href: 'href', type: 'type' },
              self: { href: 'href', type: 'type' },
            },
            name: 'name',
            description: 'description',
            version: 1,
            key: 'key',
            flagKey: 'flagKey',
            tags: ['tags', 'tags'],
            updatedAt: 6,
          },
        ],
      },
      segmentsExpanded: {
        totalCount: 8,
        items: [
          {
            generation: 6,
            lastModifiedDate: 9,
            _links: {
              parent: { href: 'href', type: 'type' },
              self: { href: 'href', type: 'type' },
            },
            description: 'description',
            creationDate: 5,
            version: 9,
            environmentKey: 'environmentKey',
            tags: ['tags', 'tags'],
            environmentId: 'environmentId',
            deleted: true,
            name: 'name',
            unbounded: true,
            key: 'key',
          },
          {
            generation: 6,
            lastModifiedDate: 9,
            _links: {
              parent: { href: 'href', type: 'type' },
              self: { href: 'href', type: 'type' },
            },
            description: 'description',
            creationDate: 5,
            version: 9,
            environmentKey: 'environmentKey',
            tags: ['tags', 'tags'],
            environmentId: 'environmentId',
            deleted: true,
            name: 'name',
            unbounded: true,
            key: 'key',
          },
        ],
      },
      _affectsSdkPayload: true,
      projectId: 'projectId',
      flagsExpanded: {
        totalCount: 4,
        items: [
          {
            archived: true,
            temporary: true,
            includeInSnippet: true,
            _links: {
              parent: { href: 'href', type: 'type' },
              self: { href: 'href', type: 'type' },
            },
            name: 'name',
            description: 'description',
            creationDate: 7,
            _version: 1,
            key: 'key',
            maintainer: {
              kind: 'member',
              _member: {
                firstName: 'Ariel',
                lastName: 'Flores',
                role: 'admin',
                _links: {
                  self: {
                    href: '/api/v2/members/569f183514f4432160000007',
                    type: 'application/json',
                  },
                },
                _id: '569f183514f4432160000007',
                email: 'ariel@acme.com',
              },
              _team: {
                _links: { key: { href: 'href', type: 'type' } },
                name: 'QA Team',
                customRoleKeys: ['access-to-test-projects'],
                key: 'team-key-123abc',
              },
              key: 'key',
            },
            tags: ['tags', 'tags'],
          },
          {
            archived: true,
            temporary: true,
            includeInSnippet: true,
            _links: {
              parent: { href: 'href', type: 'type' },
              self: { href: 'href', type: 'type' },
            },
            name: 'name',
            description: 'description',
            creationDate: 7,
            _version: 1,
            key: 'key',
            maintainer: {
              kind: 'member',
              _member: {
                firstName: 'Ariel',
                lastName: 'Flores',
                role: 'admin',
                _links: {
                  self: {
                    href: '/api/v2/members/569f183514f4432160000007',
                    type: 'application/json',
                  },
                },
                _id: '569f183514f4432160000007',
                email: 'ariel@acme.com',
              },
              _team: {
                _links: { key: { href: 'href', type: 'type' } },
                name: 'QA Team',
                customRoleKeys: ['access-to-test-projects'],
                key: 'team-key-123abc',
              },
              key: 'key',
            },
            tags: ['tags', 'tags'],
          },
        ],
      },
    },
  },
)

export const ViewsSchema = t.Object(
  {
    _links: t.Optional(ViewsPaginatedLinksSchema),
    items: t.Array(ViewSchema),
    totalCount: t.Integer({ maximum: 9007199254740991 }),
  },
  {
    example: {
      _links: {
        next: { href: 'href', type: 'type' },
        last: { href: 'href', type: 'type' },
        prev: { href: 'href', type: 'type' },
        self: { href: 'href', type: 'type' },
        first: { href: 'href', type: 'type' },
      },
      totalCount: 0,
      items: [
        {
          metricsExpanded: {
            totalCount: 6,
            items: [
              {
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                kind: 'kind',
                description: 'description',
                creationDate: 9,
                isActive: true,
                lastSeen: 3,
                eventKey: 'eventKey',
                _versionId: '_versionId',
                isNumeric: true,
                name: 'name',
                lastModified: 6,
                _id: '_id',
                category: 'category',
                key: 'key',
              },
              {
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                kind: 'kind',
                description: 'description',
                creationDate: 9,
                isActive: true,
                lastSeen: 3,
                eventKey: 'eventKey',
                _versionId: '_versionId',
                isNumeric: true,
                name: 'name',
                lastModified: 6,
                _id: '_id',
                category: 'category',
                key: 'key',
              },
            ],
          },
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          description: 'description',
          maintainer: {
            kind: 'kind',
            maintainerMember: {
              firstName: 'firstName',
              lastName: 'lastName',
              role: 'role',
              id: 'id',
              email: 'email',
            },
            id: 'id',
            maintainerTeam: { name: 'name', id: 'id', key: 'key' },
          },
          metricsSummary: { count: 3 },
          createdAt: 6,
          projectKey: 'projectKey',
          _access: {
            allowed: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
            denied: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
          },
          generateSdkKeys: true,
          flagsSummary: {
            count: 5,
            linkedFlags: {
              totalCount: 2,
              items: [
                { name: 'name', links: { self: { href: 'href', type: 'type' } }, key: 'key' },
                { name: 'name', links: { self: { href: 'href', type: 'type' } }, key: 'key' },
              ],
            },
          },
          id: 'id',
          aiConfigsSummary: { count: 2 },
          key: 'key',
          updatedAt: 1,
          resourcesExpanded: {
            totalCount: 7,
            items: {
              flags: {
                totalCount: 5,
                items: [
                  {
                    archived: true,
                    temporary: true,
                    includeInSnippet: true,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    name: 'name',
                    description: 'description',
                    creationDate: 7,
                    _version: 1,
                    key: 'key',
                    maintainer: {
                      kind: 'member',
                      _member: {
                        firstName: 'Ariel',
                        lastName: 'Flores',
                        role: 'admin',
                        _links: {
                          self: {
                            href: '/api/v2/members/569f183514f4432160000007',
                            type: 'application/json',
                          },
                        },
                        _id: '569f183514f4432160000007',
                        email: 'ariel@acme.com',
                      },
                      _team: {
                        _links: { key: { href: 'href', type: 'type' } },
                        name: 'QA Team',
                        customRoleKeys: ['access-to-test-projects'],
                        key: 'team-key-123abc',
                      },
                      key: 'key',
                    },
                    tags: ['tags', 'tags'],
                  },
                  {
                    archived: true,
                    temporary: true,
                    includeInSnippet: true,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    name: 'name',
                    description: 'description',
                    creationDate: 7,
                    _version: 1,
                    key: 'key',
                    maintainer: {
                      kind: 'member',
                      _member: {
                        firstName: 'Ariel',
                        lastName: 'Flores',
                        role: 'admin',
                        _links: {
                          self: {
                            href: '/api/v2/members/569f183514f4432160000007',
                            type: 'application/json',
                          },
                        },
                        _id: '569f183514f4432160000007',
                        email: 'ariel@acme.com',
                      },
                      _team: {
                        _links: { key: { href: 'href', type: 'type' } },
                        name: 'QA Team',
                        customRoleKeys: ['access-to-test-projects'],
                        key: 'team-key-123abc',
                      },
                      key: 'key',
                    },
                    tags: ['tags', 'tags'],
                  },
                ],
              },
              segments: {
                totalCount: 6,
                items: [
                  {
                    generation: 6,
                    lastModifiedDate: 9,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    description: 'description',
                    creationDate: 5,
                    version: 9,
                    environmentKey: 'environmentKey',
                    tags: ['tags', 'tags'],
                    environmentId: 'environmentId',
                    deleted: true,
                    name: 'name',
                    unbounded: true,
                    key: 'key',
                  },
                  {
                    generation: 6,
                    lastModifiedDate: 9,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    description: 'description',
                    creationDate: 5,
                    version: 9,
                    environmentKey: 'environmentKey',
                    tags: ['tags', 'tags'],
                    environmentId: 'environmentId',
                    deleted: true,
                    name: 'name',
                    unbounded: true,
                    key: 'key',
                  },
                ],
              },
            },
          },
          resourceSummary: { flagCount: 4, totalCount: 1, segmentCount: 7 },
          version: 0,
          tags: ['tags', 'tags'],
          accountId: 'accountId',
          deletedAt: 5,
          deleted: false,
          name: 'name',
          segmentsSummary: {
            linkedSegments: {
              totalCount: 9,
              items: [
                {
                  environmentId: 'environmentId',
                  name: 'name',
                  links: { self: { href: 'href', type: 'type' } },
                  key: 'key',
                },
                {
                  environmentId: 'environmentId',
                  name: 'name',
                  links: { self: { href: 'href', type: 'type' } },
                  key: 'key',
                },
              ],
            },
            count: 7,
          },
          aiConfigsExpanded: {
            totalCount: 6,
            items: [
              {
                createdAt: 2,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                name: 'name',
                description: 'description',
                version: 1,
                key: 'key',
                flagKey: 'flagKey',
                tags: ['tags', 'tags'],
                updatedAt: 6,
              },
              {
                createdAt: 2,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                name: 'name',
                description: 'description',
                version: 1,
                key: 'key',
                flagKey: 'flagKey',
                tags: ['tags', 'tags'],
                updatedAt: 6,
              },
            ],
          },
          segmentsExpanded: {
            totalCount: 8,
            items: [
              {
                generation: 6,
                lastModifiedDate: 9,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                description: 'description',
                creationDate: 5,
                version: 9,
                environmentKey: 'environmentKey',
                tags: ['tags', 'tags'],
                environmentId: 'environmentId',
                deleted: true,
                name: 'name',
                unbounded: true,
                key: 'key',
              },
              {
                generation: 6,
                lastModifiedDate: 9,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                description: 'description',
                creationDate: 5,
                version: 9,
                environmentKey: 'environmentKey',
                tags: ['tags', 'tags'],
                environmentId: 'environmentId',
                deleted: true,
                name: 'name',
                unbounded: true,
                key: 'key',
              },
            ],
          },
          _affectsSdkPayload: true,
          projectId: 'projectId',
          flagsExpanded: {
            totalCount: 4,
            items: [
              {
                archived: true,
                temporary: true,
                includeInSnippet: true,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                name: 'name',
                description: 'description',
                creationDate: 7,
                _version: 1,
                key: 'key',
                maintainer: {
                  kind: 'member',
                  _member: {
                    firstName: 'Ariel',
                    lastName: 'Flores',
                    role: 'admin',
                    _links: {
                      self: {
                        href: '/api/v2/members/569f183514f4432160000007',
                        type: 'application/json',
                      },
                    },
                    _id: '569f183514f4432160000007',
                    email: 'ariel@acme.com',
                  },
                  _team: {
                    _links: { key: { href: 'href', type: 'type' } },
                    name: 'QA Team',
                    customRoleKeys: ['access-to-test-projects'],
                    key: 'team-key-123abc',
                  },
                  key: 'key',
                },
                tags: ['tags', 'tags'],
              },
              {
                archived: true,
                temporary: true,
                includeInSnippet: true,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                name: 'name',
                description: 'description',
                creationDate: 7,
                _version: 1,
                key: 'key',
                maintainer: {
                  kind: 'member',
                  _member: {
                    firstName: 'Ariel',
                    lastName: 'Flores',
                    role: 'admin',
                    _links: {
                      self: {
                        href: '/api/v2/members/569f183514f4432160000007',
                        type: 'application/json',
                      },
                    },
                    _id: '569f183514f4432160000007',
                    email: 'ariel@acme.com',
                  },
                  _team: {
                    _links: { key: { href: 'href', type: 'type' } },
                    name: 'QA Team',
                    customRoleKeys: ['access-to-test-projects'],
                    key: 'team-key-123abc',
                  },
                  key: 'key',
                },
                tags: ['tags', 'tags'],
              },
            ],
          },
        },
        {
          metricsExpanded: {
            totalCount: 6,
            items: [
              {
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                kind: 'kind',
                description: 'description',
                creationDate: 9,
                isActive: true,
                lastSeen: 3,
                eventKey: 'eventKey',
                _versionId: '_versionId',
                isNumeric: true,
                name: 'name',
                lastModified: 6,
                _id: '_id',
                category: 'category',
                key: 'key',
              },
              {
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                kind: 'kind',
                description: 'description',
                creationDate: 9,
                isActive: true,
                lastSeen: 3,
                eventKey: 'eventKey',
                _versionId: '_versionId',
                isNumeric: true,
                name: 'name',
                lastModified: 6,
                _id: '_id',
                category: 'category',
                key: 'key',
              },
            ],
          },
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          description: 'description',
          maintainer: {
            kind: 'kind',
            maintainerMember: {
              firstName: 'firstName',
              lastName: 'lastName',
              role: 'role',
              id: 'id',
              email: 'email',
            },
            id: 'id',
            maintainerTeam: { name: 'name', id: 'id', key: 'key' },
          },
          metricsSummary: { count: 3 },
          createdAt: 6,
          projectKey: 'projectKey',
          _access: {
            allowed: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
            denied: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
          },
          generateSdkKeys: true,
          flagsSummary: {
            count: 5,
            linkedFlags: {
              totalCount: 2,
              items: [
                { name: 'name', links: { self: { href: 'href', type: 'type' } }, key: 'key' },
                { name: 'name', links: { self: { href: 'href', type: 'type' } }, key: 'key' },
              ],
            },
          },
          id: 'id',
          aiConfigsSummary: { count: 2 },
          key: 'key',
          updatedAt: 1,
          resourcesExpanded: {
            totalCount: 7,
            items: {
              flags: {
                totalCount: 5,
                items: [
                  {
                    archived: true,
                    temporary: true,
                    includeInSnippet: true,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    name: 'name',
                    description: 'description',
                    creationDate: 7,
                    _version: 1,
                    key: 'key',
                    maintainer: {
                      kind: 'member',
                      _member: {
                        firstName: 'Ariel',
                        lastName: 'Flores',
                        role: 'admin',
                        _links: {
                          self: {
                            href: '/api/v2/members/569f183514f4432160000007',
                            type: 'application/json',
                          },
                        },
                        _id: '569f183514f4432160000007',
                        email: 'ariel@acme.com',
                      },
                      _team: {
                        _links: { key: { href: 'href', type: 'type' } },
                        name: 'QA Team',
                        customRoleKeys: ['access-to-test-projects'],
                        key: 'team-key-123abc',
                      },
                      key: 'key',
                    },
                    tags: ['tags', 'tags'],
                  },
                  {
                    archived: true,
                    temporary: true,
                    includeInSnippet: true,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    name: 'name',
                    description: 'description',
                    creationDate: 7,
                    _version: 1,
                    key: 'key',
                    maintainer: {
                      kind: 'member',
                      _member: {
                        firstName: 'Ariel',
                        lastName: 'Flores',
                        role: 'admin',
                        _links: {
                          self: {
                            href: '/api/v2/members/569f183514f4432160000007',
                            type: 'application/json',
                          },
                        },
                        _id: '569f183514f4432160000007',
                        email: 'ariel@acme.com',
                      },
                      _team: {
                        _links: { key: { href: 'href', type: 'type' } },
                        name: 'QA Team',
                        customRoleKeys: ['access-to-test-projects'],
                        key: 'team-key-123abc',
                      },
                      key: 'key',
                    },
                    tags: ['tags', 'tags'],
                  },
                ],
              },
              segments: {
                totalCount: 6,
                items: [
                  {
                    generation: 6,
                    lastModifiedDate: 9,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    description: 'description',
                    creationDate: 5,
                    version: 9,
                    environmentKey: 'environmentKey',
                    tags: ['tags', 'tags'],
                    environmentId: 'environmentId',
                    deleted: true,
                    name: 'name',
                    unbounded: true,
                    key: 'key',
                  },
                  {
                    generation: 6,
                    lastModifiedDate: 9,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    description: 'description',
                    creationDate: 5,
                    version: 9,
                    environmentKey: 'environmentKey',
                    tags: ['tags', 'tags'],
                    environmentId: 'environmentId',
                    deleted: true,
                    name: 'name',
                    unbounded: true,
                    key: 'key',
                  },
                ],
              },
            },
          },
          resourceSummary: { flagCount: 4, totalCount: 1, segmentCount: 7 },
          version: 0,
          tags: ['tags', 'tags'],
          accountId: 'accountId',
          deletedAt: 5,
          deleted: false,
          name: 'name',
          segmentsSummary: {
            linkedSegments: {
              totalCount: 9,
              items: [
                {
                  environmentId: 'environmentId',
                  name: 'name',
                  links: { self: { href: 'href', type: 'type' } },
                  key: 'key',
                },
                {
                  environmentId: 'environmentId',
                  name: 'name',
                  links: { self: { href: 'href', type: 'type' } },
                  key: 'key',
                },
              ],
            },
            count: 7,
          },
          aiConfigsExpanded: {
            totalCount: 6,
            items: [
              {
                createdAt: 2,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                name: 'name',
                description: 'description',
                version: 1,
                key: 'key',
                flagKey: 'flagKey',
                tags: ['tags', 'tags'],
                updatedAt: 6,
              },
              {
                createdAt: 2,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                name: 'name',
                description: 'description',
                version: 1,
                key: 'key',
                flagKey: 'flagKey',
                tags: ['tags', 'tags'],
                updatedAt: 6,
              },
            ],
          },
          segmentsExpanded: {
            totalCount: 8,
            items: [
              {
                generation: 6,
                lastModifiedDate: 9,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                description: 'description',
                creationDate: 5,
                version: 9,
                environmentKey: 'environmentKey',
                tags: ['tags', 'tags'],
                environmentId: 'environmentId',
                deleted: true,
                name: 'name',
                unbounded: true,
                key: 'key',
              },
              {
                generation: 6,
                lastModifiedDate: 9,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                description: 'description',
                creationDate: 5,
                version: 9,
                environmentKey: 'environmentKey',
                tags: ['tags', 'tags'],
                environmentId: 'environmentId',
                deleted: true,
                name: 'name',
                unbounded: true,
                key: 'key',
              },
            ],
          },
          _affectsSdkPayload: true,
          projectId: 'projectId',
          flagsExpanded: {
            totalCount: 4,
            items: [
              {
                archived: true,
                temporary: true,
                includeInSnippet: true,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                name: 'name',
                description: 'description',
                creationDate: 7,
                _version: 1,
                key: 'key',
                maintainer: {
                  kind: 'member',
                  _member: {
                    firstName: 'Ariel',
                    lastName: 'Flores',
                    role: 'admin',
                    _links: {
                      self: {
                        href: '/api/v2/members/569f183514f4432160000007',
                        type: 'application/json',
                      },
                    },
                    _id: '569f183514f4432160000007',
                    email: 'ariel@acme.com',
                  },
                  _team: {
                    _links: { key: { href: 'href', type: 'type' } },
                    name: 'QA Team',
                    customRoleKeys: ['access-to-test-projects'],
                    key: 'team-key-123abc',
                  },
                  key: 'key',
                },
                tags: ['tags', 'tags'],
              },
              {
                archived: true,
                temporary: true,
                includeInSnippet: true,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                name: 'name',
                description: 'description',
                creationDate: 7,
                _version: 1,
                key: 'key',
                maintainer: {
                  kind: 'member',
                  _member: {
                    firstName: 'Ariel',
                    lastName: 'Flores',
                    role: 'admin',
                    _links: {
                      self: {
                        href: '/api/v2/members/569f183514f4432160000007',
                        type: 'application/json',
                      },
                    },
                    _id: '569f183514f4432160000007',
                    email: 'ariel@acme.com',
                  },
                  _team: {
                    _links: { key: { href: 'href', type: 'type' } },
                    name: 'QA Team',
                    customRoleKeys: ['access-to-test-projects'],
                    key: 'team-key-123abc',
                  },
                  key: 'key',
                },
                tags: ['tags', 'tags'],
              },
            ],
          },
        },
      ],
    },
  },
)

export const ViewPostSchema = t.Object(
  {
    key: t.String({
      description:
        'Unique key for the view within the account/project. The key is converted to lowercase when the view is created, so use the lowercase form to reference the view afterward.',
    }),
    name: t.String({ description: 'Human-readable name for the view' }),
    description: t.Optional(
      t.String({ description: 'Optional detailed description of the view', default: '' }),
    ),
    maintainerId: t.Optional(
      t.String({
        description:
          'Member ID of the maintainer for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
      }),
    ),
    maintainerTeamKey: t.Optional(
      t.String({
        description:
          'Key of the maintainer team for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
      }),
    ),
    tags: t.Optional(t.Array(t.String(), { description: 'Tags associated with this view' })),
  },
  {
    example: {
      maintainerId: 'maintainerId',
      name: 'name',
      maintainerTeamKey: 'maintainerTeamKey',
      description: '',
      key: 'key',
      tags: ['tags', 'tags'],
    },
  },
)

export const ViewPatchSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Human-readable name for the view' })),
    description: t.Optional(t.String({ description: 'Optional detailed description of the view' })),
    maintainerId: t.Optional(
      t.String({
        description:
          'Member ID of the maintainer for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
      }),
    ),
    maintainerTeamKey: t.Optional(
      t.String({
        description:
          'Key of the maintainer team for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
      }),
    ),
    tags: t.Optional(t.Array(t.String(), { description: 'Tags associated with this view' })),
  },
  {
    example: {
      maintainerId: 'maintainerId',
      name: 'name',
      maintainerTeamKey: 'maintainerTeamKey',
      description: 'description',
      tags: ['tags', 'tags'],
    },
  },
)

export const ViewLinkedResourceDetailsSchema = t.Object(
  {
    view: t.Optional(ViewSchema),
    flag: t.Optional(ExpandedFlagSchema),
    segment: t.Optional(ExpandedSegmentSchema),
    aiConfig: t.Optional(ExpandedAIConfigSchema),
    metric: t.Optional(ExpandedMetricSchema),
  },
  {
    example: {
      view: {
        metricsExpanded: {
          totalCount: 6,
          items: [
            {
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              kind: 'kind',
              description: 'description',
              creationDate: 9,
              isActive: true,
              lastSeen: 3,
              eventKey: 'eventKey',
              _versionId: '_versionId',
              isNumeric: true,
              name: 'name',
              lastModified: 6,
              _id: '_id',
              category: 'category',
              key: 'key',
            },
            {
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              kind: 'kind',
              description: 'description',
              creationDate: 9,
              isActive: true,
              lastSeen: 3,
              eventKey: 'eventKey',
              _versionId: '_versionId',
              isNumeric: true,
              name: 'name',
              lastModified: 6,
              _id: '_id',
              category: 'category',
              key: 'key',
            },
          ],
        },
        _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
        description: 'description',
        maintainer: {
          kind: 'kind',
          maintainerMember: {
            firstName: 'firstName',
            lastName: 'lastName',
            role: 'role',
            id: 'id',
            email: 'email',
          },
          id: 'id',
          maintainerTeam: { name: 'name', id: 'id', key: 'key' },
        },
        metricsSummary: { count: 3 },
        createdAt: 6,
        projectKey: 'projectKey',
        _access: {
          allowed: [
            {
              reason: {
                role_name: 'role_name',
                notActions: [null, null],
                notResources: ['notResources', 'notResources'],
                effect: 'allow',
                resources: ['proj/*:env/*;qa_*:/flag/*'],
                actions: ['*'],
              },
              action: 'action',
            },
            {
              reason: {
                role_name: 'role_name',
                notActions: [null, null],
                notResources: ['notResources', 'notResources'],
                effect: 'allow',
                resources: ['proj/*:env/*;qa_*:/flag/*'],
                actions: ['*'],
              },
              action: 'action',
            },
          ],
          denied: [
            {
              reason: {
                role_name: 'role_name',
                notActions: [null, null],
                notResources: ['notResources', 'notResources'],
                effect: 'allow',
                resources: ['proj/*:env/*;qa_*:/flag/*'],
                actions: ['*'],
              },
              action: 'action',
            },
            {
              reason: {
                role_name: 'role_name',
                notActions: [null, null],
                notResources: ['notResources', 'notResources'],
                effect: 'allow',
                resources: ['proj/*:env/*;qa_*:/flag/*'],
                actions: ['*'],
              },
              action: 'action',
            },
          ],
        },
        generateSdkKeys: true,
        flagsSummary: {
          count: 5,
          linkedFlags: {
            totalCount: 2,
            items: [
              { name: 'name', links: { self: { href: 'href', type: 'type' } }, key: 'key' },
              { name: 'name', links: { self: { href: 'href', type: 'type' } }, key: 'key' },
            ],
          },
        },
        id: 'id',
        aiConfigsSummary: { count: 2 },
        key: 'key',
        updatedAt: 1,
        resourcesExpanded: {
          totalCount: 7,
          items: {
            flags: {
              totalCount: 5,
              items: [
                {
                  archived: true,
                  temporary: true,
                  includeInSnippet: true,
                  _links: {
                    parent: { href: 'href', type: 'type' },
                    self: { href: 'href', type: 'type' },
                  },
                  name: 'name',
                  description: 'description',
                  creationDate: 7,
                  _version: 1,
                  key: 'key',
                  maintainer: {
                    kind: 'member',
                    _member: {
                      firstName: 'Ariel',
                      lastName: 'Flores',
                      role: 'admin',
                      _links: {
                        self: {
                          href: '/api/v2/members/569f183514f4432160000007',
                          type: 'application/json',
                        },
                      },
                      _id: '569f183514f4432160000007',
                      email: 'ariel@acme.com',
                    },
                    _team: {
                      _links: { key: { href: 'href', type: 'type' } },
                      name: 'QA Team',
                      customRoleKeys: ['access-to-test-projects'],
                      key: 'team-key-123abc',
                    },
                    key: 'key',
                  },
                  tags: ['tags', 'tags'],
                },
                {
                  archived: true,
                  temporary: true,
                  includeInSnippet: true,
                  _links: {
                    parent: { href: 'href', type: 'type' },
                    self: { href: 'href', type: 'type' },
                  },
                  name: 'name',
                  description: 'description',
                  creationDate: 7,
                  _version: 1,
                  key: 'key',
                  maintainer: {
                    kind: 'member',
                    _member: {
                      firstName: 'Ariel',
                      lastName: 'Flores',
                      role: 'admin',
                      _links: {
                        self: {
                          href: '/api/v2/members/569f183514f4432160000007',
                          type: 'application/json',
                        },
                      },
                      _id: '569f183514f4432160000007',
                      email: 'ariel@acme.com',
                    },
                    _team: {
                      _links: { key: { href: 'href', type: 'type' } },
                      name: 'QA Team',
                      customRoleKeys: ['access-to-test-projects'],
                      key: 'team-key-123abc',
                    },
                    key: 'key',
                  },
                  tags: ['tags', 'tags'],
                },
              ],
            },
            segments: {
              totalCount: 6,
              items: [
                {
                  generation: 6,
                  lastModifiedDate: 9,
                  _links: {
                    parent: { href: 'href', type: 'type' },
                    self: { href: 'href', type: 'type' },
                  },
                  description: 'description',
                  creationDate: 5,
                  version: 9,
                  environmentKey: 'environmentKey',
                  tags: ['tags', 'tags'],
                  environmentId: 'environmentId',
                  deleted: true,
                  name: 'name',
                  unbounded: true,
                  key: 'key',
                },
                {
                  generation: 6,
                  lastModifiedDate: 9,
                  _links: {
                    parent: { href: 'href', type: 'type' },
                    self: { href: 'href', type: 'type' },
                  },
                  description: 'description',
                  creationDate: 5,
                  version: 9,
                  environmentKey: 'environmentKey',
                  tags: ['tags', 'tags'],
                  environmentId: 'environmentId',
                  deleted: true,
                  name: 'name',
                  unbounded: true,
                  key: 'key',
                },
              ],
            },
          },
        },
        resourceSummary: { flagCount: 4, totalCount: 1, segmentCount: 7 },
        version: 0,
        tags: ['tags', 'tags'],
        accountId: 'accountId',
        deletedAt: 5,
        deleted: false,
        name: 'name',
        segmentsSummary: {
          linkedSegments: {
            totalCount: 9,
            items: [
              {
                environmentId: 'environmentId',
                name: 'name',
                links: { self: { href: 'href', type: 'type' } },
                key: 'key',
              },
              {
                environmentId: 'environmentId',
                name: 'name',
                links: { self: { href: 'href', type: 'type' } },
                key: 'key',
              },
            ],
          },
          count: 7,
        },
        aiConfigsExpanded: {
          totalCount: 6,
          items: [
            {
              createdAt: 2,
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              name: 'name',
              description: 'description',
              version: 1,
              key: 'key',
              flagKey: 'flagKey',
              tags: ['tags', 'tags'],
              updatedAt: 6,
            },
            {
              createdAt: 2,
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              name: 'name',
              description: 'description',
              version: 1,
              key: 'key',
              flagKey: 'flagKey',
              tags: ['tags', 'tags'],
              updatedAt: 6,
            },
          ],
        },
        segmentsExpanded: {
          totalCount: 8,
          items: [
            {
              generation: 6,
              lastModifiedDate: 9,
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              description: 'description',
              creationDate: 5,
              version: 9,
              environmentKey: 'environmentKey',
              tags: ['tags', 'tags'],
              environmentId: 'environmentId',
              deleted: true,
              name: 'name',
              unbounded: true,
              key: 'key',
            },
            {
              generation: 6,
              lastModifiedDate: 9,
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              description: 'description',
              creationDate: 5,
              version: 9,
              environmentKey: 'environmentKey',
              tags: ['tags', 'tags'],
              environmentId: 'environmentId',
              deleted: true,
              name: 'name',
              unbounded: true,
              key: 'key',
            },
          ],
        },
        _affectsSdkPayload: true,
        projectId: 'projectId',
        flagsExpanded: {
          totalCount: 4,
          items: [
            {
              archived: true,
              temporary: true,
              includeInSnippet: true,
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              name: 'name',
              description: 'description',
              creationDate: 7,
              _version: 1,
              key: 'key',
              maintainer: {
                kind: 'member',
                _member: {
                  firstName: 'Ariel',
                  lastName: 'Flores',
                  role: 'admin',
                  _links: {
                    self: {
                      href: '/api/v2/members/569f183514f4432160000007',
                      type: 'application/json',
                    },
                  },
                  _id: '569f183514f4432160000007',
                  email: 'ariel@acme.com',
                },
                _team: {
                  _links: { key: { href: 'href', type: 'type' } },
                  name: 'QA Team',
                  customRoleKeys: ['access-to-test-projects'],
                  key: 'team-key-123abc',
                },
                key: 'key',
              },
              tags: ['tags', 'tags'],
            },
            {
              archived: true,
              temporary: true,
              includeInSnippet: true,
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              name: 'name',
              description: 'description',
              creationDate: 7,
              _version: 1,
              key: 'key',
              maintainer: {
                kind: 'member',
                _member: {
                  firstName: 'Ariel',
                  lastName: 'Flores',
                  role: 'admin',
                  _links: {
                    self: {
                      href: '/api/v2/members/569f183514f4432160000007',
                      type: 'application/json',
                    },
                  },
                  _id: '569f183514f4432160000007',
                  email: 'ariel@acme.com',
                },
                _team: {
                  _links: { key: { href: 'href', type: 'type' } },
                  name: 'QA Team',
                  customRoleKeys: ['access-to-test-projects'],
                  key: 'team-key-123abc',
                },
                key: 'key',
              },
              tags: ['tags', 'tags'],
            },
          ],
        },
      },
      flag: {
        archived: true,
        temporary: true,
        includeInSnippet: true,
        _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
        name: 'name',
        description: 'description',
        creationDate: 7,
        _version: 1,
        key: 'key',
        maintainer: {
          kind: 'member',
          _member: {
            firstName: 'Ariel',
            lastName: 'Flores',
            role: 'admin',
            _links: {
              self: { href: '/api/v2/members/569f183514f4432160000007', type: 'application/json' },
            },
            _id: '569f183514f4432160000007',
            email: 'ariel@acme.com',
          },
          _team: {
            _links: { key: { href: 'href', type: 'type' } },
            name: 'QA Team',
            customRoleKeys: ['access-to-test-projects'],
            key: 'team-key-123abc',
          },
          key: 'key',
        },
        tags: ['tags', 'tags'],
      },
      metric: {
        _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
        kind: 'kind',
        description: 'description',
        creationDate: 9,
        isActive: true,
        lastSeen: 3,
        eventKey: 'eventKey',
        _versionId: '_versionId',
        isNumeric: true,
        name: 'name',
        lastModified: 6,
        _id: '_id',
        category: 'category',
        key: 'key',
      },
      segment: {
        generation: 6,
        lastModifiedDate: 9,
        _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
        description: 'description',
        creationDate: 5,
        version: 9,
        environmentKey: 'environmentKey',
        tags: ['tags', 'tags'],
        environmentId: 'environmentId',
        deleted: true,
        name: 'name',
        unbounded: true,
        key: 'key',
      },
      aiConfig: {
        createdAt: 2,
        _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
        name: 'name',
        description: 'description',
        version: 1,
        key: 'key',
        flagKey: 'flagKey',
        tags: ['tags', 'tags'],
        updatedAt: 6,
      },
    },
    title: 'ViewLinkedResourceDetails',
  },
)

export const ViewLinkedResourceSchema = t.Object(
  {
    _links: ParentAndSelfLinksSchema,
    resourceKey: t.String({ description: 'Key of the resource (flag or segment)' }),
    environmentId: t.Optional(
      t.String({ description: 'Environment ID of the resource (only present for segments)' }),
    ),
    environmentKey: t.Optional(
      t.String({ description: 'Environment Key of the resource (only present for segments)' }),
    ),
    resourceType: t.UnionEnum(['flag', 'segment', 'aiConfig'], { default: undefined }),
    linkedAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    resourceDetails: t.Optional(ViewLinkedResourceDetailsSchema),
  },
  {
    example: {
      environmentId: 'environmentId',
      resourceKey: 'resourceKey',
      _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
      resourceDetails: {
        view: {
          metricsExpanded: {
            totalCount: 6,
            items: [
              {
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                kind: 'kind',
                description: 'description',
                creationDate: 9,
                isActive: true,
                lastSeen: 3,
                eventKey: 'eventKey',
                _versionId: '_versionId',
                isNumeric: true,
                name: 'name',
                lastModified: 6,
                _id: '_id',
                category: 'category',
                key: 'key',
              },
              {
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                kind: 'kind',
                description: 'description',
                creationDate: 9,
                isActive: true,
                lastSeen: 3,
                eventKey: 'eventKey',
                _versionId: '_versionId',
                isNumeric: true,
                name: 'name',
                lastModified: 6,
                _id: '_id',
                category: 'category',
                key: 'key',
              },
            ],
          },
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          description: 'description',
          maintainer: {
            kind: 'kind',
            maintainerMember: {
              firstName: 'firstName',
              lastName: 'lastName',
              role: 'role',
              id: 'id',
              email: 'email',
            },
            id: 'id',
            maintainerTeam: { name: 'name', id: 'id', key: 'key' },
          },
          metricsSummary: { count: 3 },
          createdAt: 6,
          projectKey: 'projectKey',
          _access: {
            allowed: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
            denied: [
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
              {
                reason: {
                  role_name: 'role_name',
                  notActions: [null, null],
                  notResources: ['notResources', 'notResources'],
                  effect: 'allow',
                  resources: ['proj/*:env/*;qa_*:/flag/*'],
                  actions: ['*'],
                },
                action: 'action',
              },
            ],
          },
          generateSdkKeys: true,
          flagsSummary: {
            count: 5,
            linkedFlags: {
              totalCount: 2,
              items: [
                { name: 'name', links: { self: { href: 'href', type: 'type' } }, key: 'key' },
                { name: 'name', links: { self: { href: 'href', type: 'type' } }, key: 'key' },
              ],
            },
          },
          id: 'id',
          aiConfigsSummary: { count: 2 },
          key: 'key',
          updatedAt: 1,
          resourcesExpanded: {
            totalCount: 7,
            items: {
              flags: {
                totalCount: 5,
                items: [
                  {
                    archived: true,
                    temporary: true,
                    includeInSnippet: true,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    name: 'name',
                    description: 'description',
                    creationDate: 7,
                    _version: 1,
                    key: 'key',
                    maintainer: {
                      kind: 'member',
                      _member: {
                        firstName: 'Ariel',
                        lastName: 'Flores',
                        role: 'admin',
                        _links: {
                          self: {
                            href: '/api/v2/members/569f183514f4432160000007',
                            type: 'application/json',
                          },
                        },
                        _id: '569f183514f4432160000007',
                        email: 'ariel@acme.com',
                      },
                      _team: {
                        _links: { key: { href: 'href', type: 'type' } },
                        name: 'QA Team',
                        customRoleKeys: ['access-to-test-projects'],
                        key: 'team-key-123abc',
                      },
                      key: 'key',
                    },
                    tags: ['tags', 'tags'],
                  },
                  {
                    archived: true,
                    temporary: true,
                    includeInSnippet: true,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    name: 'name',
                    description: 'description',
                    creationDate: 7,
                    _version: 1,
                    key: 'key',
                    maintainer: {
                      kind: 'member',
                      _member: {
                        firstName: 'Ariel',
                        lastName: 'Flores',
                        role: 'admin',
                        _links: {
                          self: {
                            href: '/api/v2/members/569f183514f4432160000007',
                            type: 'application/json',
                          },
                        },
                        _id: '569f183514f4432160000007',
                        email: 'ariel@acme.com',
                      },
                      _team: {
                        _links: { key: { href: 'href', type: 'type' } },
                        name: 'QA Team',
                        customRoleKeys: ['access-to-test-projects'],
                        key: 'team-key-123abc',
                      },
                      key: 'key',
                    },
                    tags: ['tags', 'tags'],
                  },
                ],
              },
              segments: {
                totalCount: 6,
                items: [
                  {
                    generation: 6,
                    lastModifiedDate: 9,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    description: 'description',
                    creationDate: 5,
                    version: 9,
                    environmentKey: 'environmentKey',
                    tags: ['tags', 'tags'],
                    environmentId: 'environmentId',
                    deleted: true,
                    name: 'name',
                    unbounded: true,
                    key: 'key',
                  },
                  {
                    generation: 6,
                    lastModifiedDate: 9,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    description: 'description',
                    creationDate: 5,
                    version: 9,
                    environmentKey: 'environmentKey',
                    tags: ['tags', 'tags'],
                    environmentId: 'environmentId',
                    deleted: true,
                    name: 'name',
                    unbounded: true,
                    key: 'key',
                  },
                ],
              },
            },
          },
          resourceSummary: { flagCount: 4, totalCount: 1, segmentCount: 7 },
          version: 0,
          tags: ['tags', 'tags'],
          accountId: 'accountId',
          deletedAt: 5,
          deleted: false,
          name: 'name',
          segmentsSummary: {
            linkedSegments: {
              totalCount: 9,
              items: [
                {
                  environmentId: 'environmentId',
                  name: 'name',
                  links: { self: { href: 'href', type: 'type' } },
                  key: 'key',
                },
                {
                  environmentId: 'environmentId',
                  name: 'name',
                  links: { self: { href: 'href', type: 'type' } },
                  key: 'key',
                },
              ],
            },
            count: 7,
          },
          aiConfigsExpanded: {
            totalCount: 6,
            items: [
              {
                createdAt: 2,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                name: 'name',
                description: 'description',
                version: 1,
                key: 'key',
                flagKey: 'flagKey',
                tags: ['tags', 'tags'],
                updatedAt: 6,
              },
              {
                createdAt: 2,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                name: 'name',
                description: 'description',
                version: 1,
                key: 'key',
                flagKey: 'flagKey',
                tags: ['tags', 'tags'],
                updatedAt: 6,
              },
            ],
          },
          segmentsExpanded: {
            totalCount: 8,
            items: [
              {
                generation: 6,
                lastModifiedDate: 9,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                description: 'description',
                creationDate: 5,
                version: 9,
                environmentKey: 'environmentKey',
                tags: ['tags', 'tags'],
                environmentId: 'environmentId',
                deleted: true,
                name: 'name',
                unbounded: true,
                key: 'key',
              },
              {
                generation: 6,
                lastModifiedDate: 9,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                description: 'description',
                creationDate: 5,
                version: 9,
                environmentKey: 'environmentKey',
                tags: ['tags', 'tags'],
                environmentId: 'environmentId',
                deleted: true,
                name: 'name',
                unbounded: true,
                key: 'key',
              },
            ],
          },
          _affectsSdkPayload: true,
          projectId: 'projectId',
          flagsExpanded: {
            totalCount: 4,
            items: [
              {
                archived: true,
                temporary: true,
                includeInSnippet: true,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                name: 'name',
                description: 'description',
                creationDate: 7,
                _version: 1,
                key: 'key',
                maintainer: {
                  kind: 'member',
                  _member: {
                    firstName: 'Ariel',
                    lastName: 'Flores',
                    role: 'admin',
                    _links: {
                      self: {
                        href: '/api/v2/members/569f183514f4432160000007',
                        type: 'application/json',
                      },
                    },
                    _id: '569f183514f4432160000007',
                    email: 'ariel@acme.com',
                  },
                  _team: {
                    _links: { key: { href: 'href', type: 'type' } },
                    name: 'QA Team',
                    customRoleKeys: ['access-to-test-projects'],
                    key: 'team-key-123abc',
                  },
                  key: 'key',
                },
                tags: ['tags', 'tags'],
              },
              {
                archived: true,
                temporary: true,
                includeInSnippet: true,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                name: 'name',
                description: 'description',
                creationDate: 7,
                _version: 1,
                key: 'key',
                maintainer: {
                  kind: 'member',
                  _member: {
                    firstName: 'Ariel',
                    lastName: 'Flores',
                    role: 'admin',
                    _links: {
                      self: {
                        href: '/api/v2/members/569f183514f4432160000007',
                        type: 'application/json',
                      },
                    },
                    _id: '569f183514f4432160000007',
                    email: 'ariel@acme.com',
                  },
                  _team: {
                    _links: { key: { href: 'href', type: 'type' } },
                    name: 'QA Team',
                    customRoleKeys: ['access-to-test-projects'],
                    key: 'team-key-123abc',
                  },
                  key: 'key',
                },
                tags: ['tags', 'tags'],
              },
            ],
          },
        },
        flag: {
          archived: true,
          temporary: true,
          includeInSnippet: true,
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          name: 'name',
          description: 'description',
          creationDate: 7,
          _version: 1,
          key: 'key',
          maintainer: {
            kind: 'member',
            _member: {
              firstName: 'Ariel',
              lastName: 'Flores',
              role: 'admin',
              _links: {
                self: {
                  href: '/api/v2/members/569f183514f4432160000007',
                  type: 'application/json',
                },
              },
              _id: '569f183514f4432160000007',
              email: 'ariel@acme.com',
            },
            _team: {
              _links: { key: { href: 'href', type: 'type' } },
              name: 'QA Team',
              customRoleKeys: ['access-to-test-projects'],
              key: 'team-key-123abc',
            },
            key: 'key',
          },
          tags: ['tags', 'tags'],
        },
        metric: {
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          kind: 'kind',
          description: 'description',
          creationDate: 9,
          isActive: true,
          lastSeen: 3,
          eventKey: 'eventKey',
          _versionId: '_versionId',
          isNumeric: true,
          name: 'name',
          lastModified: 6,
          _id: '_id',
          category: 'category',
          key: 'key',
        },
        segment: {
          generation: 6,
          lastModifiedDate: 9,
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          description: 'description',
          creationDate: 5,
          version: 9,
          environmentKey: 'environmentKey',
          tags: ['tags', 'tags'],
          environmentId: 'environmentId',
          deleted: true,
          name: 'name',
          unbounded: true,
          key: 'key',
        },
        aiConfig: {
          createdAt: 2,
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          name: 'name',
          description: 'description',
          version: 1,
          key: 'key',
          flagKey: 'flagKey',
          tags: ['tags', 'tags'],
          updatedAt: 6,
        },
      },
      linkedAt: 1,
      environmentKey: 'environmentKey',
      resourceType: 'flag',
    },
  },
)

export const ViewLinkedResourcesSchema = t.Object(
  {
    _links: t.Optional(ViewsPaginatedLinksSchema),
    items: t.Array(ViewLinkedResourceSchema),
    totalCount: t.Integer({ maximum: 9007199254740991 }),
  },
  {
    example: {
      _links: {
        next: { href: 'href', type: 'type' },
        last: { href: 'href', type: 'type' },
        prev: { href: 'href', type: 'type' },
        self: { href: 'href', type: 'type' },
        first: { href: 'href', type: 'type' },
      },
      totalCount: 5,
      items: [
        {
          environmentId: 'environmentId',
          resourceKey: 'resourceKey',
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          resourceDetails: {
            view: {
              metricsExpanded: {
                totalCount: 6,
                items: [
                  {
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    kind: 'kind',
                    description: 'description',
                    creationDate: 9,
                    isActive: true,
                    lastSeen: 3,
                    eventKey: 'eventKey',
                    _versionId: '_versionId',
                    isNumeric: true,
                    name: 'name',
                    lastModified: 6,
                    _id: '_id',
                    category: 'category',
                    key: 'key',
                  },
                  {
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    kind: 'kind',
                    description: 'description',
                    creationDate: 9,
                    isActive: true,
                    lastSeen: 3,
                    eventKey: 'eventKey',
                    _versionId: '_versionId',
                    isNumeric: true,
                    name: 'name',
                    lastModified: 6,
                    _id: '_id',
                    category: 'category',
                    key: 'key',
                  },
                ],
              },
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              description: 'description',
              maintainer: {
                kind: 'kind',
                maintainerMember: {
                  firstName: 'firstName',
                  lastName: 'lastName',
                  role: 'role',
                  id: 'id',
                  email: 'email',
                },
                id: 'id',
                maintainerTeam: { name: 'name', id: 'id', key: 'key' },
              },
              metricsSummary: { count: 3 },
              createdAt: 6,
              projectKey: 'projectKey',
              _access: {
                allowed: [
                  {
                    reason: {
                      role_name: 'role_name',
                      notActions: [null, null],
                      notResources: ['notResources', 'notResources'],
                      effect: 'allow',
                      resources: ['proj/*:env/*;qa_*:/flag/*'],
                      actions: ['*'],
                    },
                    action: 'action',
                  },
                  {
                    reason: {
                      role_name: 'role_name',
                      notActions: [null, null],
                      notResources: ['notResources', 'notResources'],
                      effect: 'allow',
                      resources: ['proj/*:env/*;qa_*:/flag/*'],
                      actions: ['*'],
                    },
                    action: 'action',
                  },
                ],
                denied: [
                  {
                    reason: {
                      role_name: 'role_name',
                      notActions: [null, null],
                      notResources: ['notResources', 'notResources'],
                      effect: 'allow',
                      resources: ['proj/*:env/*;qa_*:/flag/*'],
                      actions: ['*'],
                    },
                    action: 'action',
                  },
                  {
                    reason: {
                      role_name: 'role_name',
                      notActions: [null, null],
                      notResources: ['notResources', 'notResources'],
                      effect: 'allow',
                      resources: ['proj/*:env/*;qa_*:/flag/*'],
                      actions: ['*'],
                    },
                    action: 'action',
                  },
                ],
              },
              generateSdkKeys: true,
              flagsSummary: {
                count: 5,
                linkedFlags: {
                  totalCount: 2,
                  items: [
                    { name: 'name', links: { self: { href: 'href', type: 'type' } }, key: 'key' },
                    { name: 'name', links: { self: { href: 'href', type: 'type' } }, key: 'key' },
                  ],
                },
              },
              id: 'id',
              aiConfigsSummary: { count: 2 },
              key: 'key',
              updatedAt: 1,
              resourcesExpanded: {
                totalCount: 7,
                items: {
                  flags: {
                    totalCount: 5,
                    items: [
                      {
                        archived: true,
                        temporary: true,
                        includeInSnippet: true,
                        _links: {
                          parent: { href: 'href', type: 'type' },
                          self: { href: 'href', type: 'type' },
                        },
                        name: 'name',
                        description: 'description',
                        creationDate: 7,
                        _version: 1,
                        key: 'key',
                        maintainer: {
                          kind: 'member',
                          _member: {
                            firstName: 'Ariel',
                            lastName: 'Flores',
                            role: 'admin',
                            _links: {
                              self: {
                                href: '/api/v2/members/569f183514f4432160000007',
                                type: 'application/json',
                              },
                            },
                            _id: '569f183514f4432160000007',
                            email: 'ariel@acme.com',
                          },
                          _team: {
                            _links: { key: { href: 'href', type: 'type' } },
                            name: 'QA Team',
                            customRoleKeys: ['access-to-test-projects'],
                            key: 'team-key-123abc',
                          },
                          key: 'key',
                        },
                        tags: ['tags', 'tags'],
                      },
                      {
                        archived: true,
                        temporary: true,
                        includeInSnippet: true,
                        _links: {
                          parent: { href: 'href', type: 'type' },
                          self: { href: 'href', type: 'type' },
                        },
                        name: 'name',
                        description: 'description',
                        creationDate: 7,
                        _version: 1,
                        key: 'key',
                        maintainer: {
                          kind: 'member',
                          _member: {
                            firstName: 'Ariel',
                            lastName: 'Flores',
                            role: 'admin',
                            _links: {
                              self: {
                                href: '/api/v2/members/569f183514f4432160000007',
                                type: 'application/json',
                              },
                            },
                            _id: '569f183514f4432160000007',
                            email: 'ariel@acme.com',
                          },
                          _team: {
                            _links: { key: { href: 'href', type: 'type' } },
                            name: 'QA Team',
                            customRoleKeys: ['access-to-test-projects'],
                            key: 'team-key-123abc',
                          },
                          key: 'key',
                        },
                        tags: ['tags', 'tags'],
                      },
                    ],
                  },
                  segments: {
                    totalCount: 6,
                    items: [
                      {
                        generation: 6,
                        lastModifiedDate: 9,
                        _links: {
                          parent: { href: 'href', type: 'type' },
                          self: { href: 'href', type: 'type' },
                        },
                        description: 'description',
                        creationDate: 5,
                        version: 9,
                        environmentKey: 'environmentKey',
                        tags: ['tags', 'tags'],
                        environmentId: 'environmentId',
                        deleted: true,
                        name: 'name',
                        unbounded: true,
                        key: 'key',
                      },
                      {
                        generation: 6,
                        lastModifiedDate: 9,
                        _links: {
                          parent: { href: 'href', type: 'type' },
                          self: { href: 'href', type: 'type' },
                        },
                        description: 'description',
                        creationDate: 5,
                        version: 9,
                        environmentKey: 'environmentKey',
                        tags: ['tags', 'tags'],
                        environmentId: 'environmentId',
                        deleted: true,
                        name: 'name',
                        unbounded: true,
                        key: 'key',
                      },
                    ],
                  },
                },
              },
              resourceSummary: { flagCount: 4, totalCount: 1, segmentCount: 7 },
              version: 0,
              tags: ['tags', 'tags'],
              accountId: 'accountId',
              deletedAt: 5,
              deleted: false,
              name: 'name',
              segmentsSummary: {
                linkedSegments: {
                  totalCount: 9,
                  items: [
                    {
                      environmentId: 'environmentId',
                      name: 'name',
                      links: { self: { href: 'href', type: 'type' } },
                      key: 'key',
                    },
                    {
                      environmentId: 'environmentId',
                      name: 'name',
                      links: { self: { href: 'href', type: 'type' } },
                      key: 'key',
                    },
                  ],
                },
                count: 7,
              },
              aiConfigsExpanded: {
                totalCount: 6,
                items: [
                  {
                    createdAt: 2,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    name: 'name',
                    description: 'description',
                    version: 1,
                    key: 'key',
                    flagKey: 'flagKey',
                    tags: ['tags', 'tags'],
                    updatedAt: 6,
                  },
                  {
                    createdAt: 2,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    name: 'name',
                    description: 'description',
                    version: 1,
                    key: 'key',
                    flagKey: 'flagKey',
                    tags: ['tags', 'tags'],
                    updatedAt: 6,
                  },
                ],
              },
              segmentsExpanded: {
                totalCount: 8,
                items: [
                  {
                    generation: 6,
                    lastModifiedDate: 9,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    description: 'description',
                    creationDate: 5,
                    version: 9,
                    environmentKey: 'environmentKey',
                    tags: ['tags', 'tags'],
                    environmentId: 'environmentId',
                    deleted: true,
                    name: 'name',
                    unbounded: true,
                    key: 'key',
                  },
                  {
                    generation: 6,
                    lastModifiedDate: 9,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    description: 'description',
                    creationDate: 5,
                    version: 9,
                    environmentKey: 'environmentKey',
                    tags: ['tags', 'tags'],
                    environmentId: 'environmentId',
                    deleted: true,
                    name: 'name',
                    unbounded: true,
                    key: 'key',
                  },
                ],
              },
              _affectsSdkPayload: true,
              projectId: 'projectId',
              flagsExpanded: {
                totalCount: 4,
                items: [
                  {
                    archived: true,
                    temporary: true,
                    includeInSnippet: true,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    name: 'name',
                    description: 'description',
                    creationDate: 7,
                    _version: 1,
                    key: 'key',
                    maintainer: {
                      kind: 'member',
                      _member: {
                        firstName: 'Ariel',
                        lastName: 'Flores',
                        role: 'admin',
                        _links: {
                          self: {
                            href: '/api/v2/members/569f183514f4432160000007',
                            type: 'application/json',
                          },
                        },
                        _id: '569f183514f4432160000007',
                        email: 'ariel@acme.com',
                      },
                      _team: {
                        _links: { key: { href: 'href', type: 'type' } },
                        name: 'QA Team',
                        customRoleKeys: ['access-to-test-projects'],
                        key: 'team-key-123abc',
                      },
                      key: 'key',
                    },
                    tags: ['tags', 'tags'],
                  },
                  {
                    archived: true,
                    temporary: true,
                    includeInSnippet: true,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    name: 'name',
                    description: 'description',
                    creationDate: 7,
                    _version: 1,
                    key: 'key',
                    maintainer: {
                      kind: 'member',
                      _member: {
                        firstName: 'Ariel',
                        lastName: 'Flores',
                        role: 'admin',
                        _links: {
                          self: {
                            href: '/api/v2/members/569f183514f4432160000007',
                            type: 'application/json',
                          },
                        },
                        _id: '569f183514f4432160000007',
                        email: 'ariel@acme.com',
                      },
                      _team: {
                        _links: { key: { href: 'href', type: 'type' } },
                        name: 'QA Team',
                        customRoleKeys: ['access-to-test-projects'],
                        key: 'team-key-123abc',
                      },
                      key: 'key',
                    },
                    tags: ['tags', 'tags'],
                  },
                ],
              },
            },
            flag: {
              archived: true,
              temporary: true,
              includeInSnippet: true,
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              name: 'name',
              description: 'description',
              creationDate: 7,
              _version: 1,
              key: 'key',
              maintainer: {
                kind: 'member',
                _member: {
                  firstName: 'Ariel',
                  lastName: 'Flores',
                  role: 'admin',
                  _links: {
                    self: {
                      href: '/api/v2/members/569f183514f4432160000007',
                      type: 'application/json',
                    },
                  },
                  _id: '569f183514f4432160000007',
                  email: 'ariel@acme.com',
                },
                _team: {
                  _links: { key: { href: 'href', type: 'type' } },
                  name: 'QA Team',
                  customRoleKeys: ['access-to-test-projects'],
                  key: 'team-key-123abc',
                },
                key: 'key',
              },
              tags: ['tags', 'tags'],
            },
            metric: {
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              kind: 'kind',
              description: 'description',
              creationDate: 9,
              isActive: true,
              lastSeen: 3,
              eventKey: 'eventKey',
              _versionId: '_versionId',
              isNumeric: true,
              name: 'name',
              lastModified: 6,
              _id: '_id',
              category: 'category',
              key: 'key',
            },
            segment: {
              generation: 6,
              lastModifiedDate: 9,
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              description: 'description',
              creationDate: 5,
              version: 9,
              environmentKey: 'environmentKey',
              tags: ['tags', 'tags'],
              environmentId: 'environmentId',
              deleted: true,
              name: 'name',
              unbounded: true,
              key: 'key',
            },
            aiConfig: {
              createdAt: 2,
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              name: 'name',
              description: 'description',
              version: 1,
              key: 'key',
              flagKey: 'flagKey',
              tags: ['tags', 'tags'],
              updatedAt: 6,
            },
          },
          linkedAt: 1,
          environmentKey: 'environmentKey',
          resourceType: 'flag',
        },
        {
          environmentId: 'environmentId',
          resourceKey: 'resourceKey',
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          resourceDetails: {
            view: {
              metricsExpanded: {
                totalCount: 6,
                items: [
                  {
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    kind: 'kind',
                    description: 'description',
                    creationDate: 9,
                    isActive: true,
                    lastSeen: 3,
                    eventKey: 'eventKey',
                    _versionId: '_versionId',
                    isNumeric: true,
                    name: 'name',
                    lastModified: 6,
                    _id: '_id',
                    category: 'category',
                    key: 'key',
                  },
                  {
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    kind: 'kind',
                    description: 'description',
                    creationDate: 9,
                    isActive: true,
                    lastSeen: 3,
                    eventKey: 'eventKey',
                    _versionId: '_versionId',
                    isNumeric: true,
                    name: 'name',
                    lastModified: 6,
                    _id: '_id',
                    category: 'category',
                    key: 'key',
                  },
                ],
              },
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              description: 'description',
              maintainer: {
                kind: 'kind',
                maintainerMember: {
                  firstName: 'firstName',
                  lastName: 'lastName',
                  role: 'role',
                  id: 'id',
                  email: 'email',
                },
                id: 'id',
                maintainerTeam: { name: 'name', id: 'id', key: 'key' },
              },
              metricsSummary: { count: 3 },
              createdAt: 6,
              projectKey: 'projectKey',
              _access: {
                allowed: [
                  {
                    reason: {
                      role_name: 'role_name',
                      notActions: [null, null],
                      notResources: ['notResources', 'notResources'],
                      effect: 'allow',
                      resources: ['proj/*:env/*;qa_*:/flag/*'],
                      actions: ['*'],
                    },
                    action: 'action',
                  },
                  {
                    reason: {
                      role_name: 'role_name',
                      notActions: [null, null],
                      notResources: ['notResources', 'notResources'],
                      effect: 'allow',
                      resources: ['proj/*:env/*;qa_*:/flag/*'],
                      actions: ['*'],
                    },
                    action: 'action',
                  },
                ],
                denied: [
                  {
                    reason: {
                      role_name: 'role_name',
                      notActions: [null, null],
                      notResources: ['notResources', 'notResources'],
                      effect: 'allow',
                      resources: ['proj/*:env/*;qa_*:/flag/*'],
                      actions: ['*'],
                    },
                    action: 'action',
                  },
                  {
                    reason: {
                      role_name: 'role_name',
                      notActions: [null, null],
                      notResources: ['notResources', 'notResources'],
                      effect: 'allow',
                      resources: ['proj/*:env/*;qa_*:/flag/*'],
                      actions: ['*'],
                    },
                    action: 'action',
                  },
                ],
              },
              generateSdkKeys: true,
              flagsSummary: {
                count: 5,
                linkedFlags: {
                  totalCount: 2,
                  items: [
                    { name: 'name', links: { self: { href: 'href', type: 'type' } }, key: 'key' },
                    { name: 'name', links: { self: { href: 'href', type: 'type' } }, key: 'key' },
                  ],
                },
              },
              id: 'id',
              aiConfigsSummary: { count: 2 },
              key: 'key',
              updatedAt: 1,
              resourcesExpanded: {
                totalCount: 7,
                items: {
                  flags: {
                    totalCount: 5,
                    items: [
                      {
                        archived: true,
                        temporary: true,
                        includeInSnippet: true,
                        _links: {
                          parent: { href: 'href', type: 'type' },
                          self: { href: 'href', type: 'type' },
                        },
                        name: 'name',
                        description: 'description',
                        creationDate: 7,
                        _version: 1,
                        key: 'key',
                        maintainer: {
                          kind: 'member',
                          _member: {
                            firstName: 'Ariel',
                            lastName: 'Flores',
                            role: 'admin',
                            _links: {
                              self: {
                                href: '/api/v2/members/569f183514f4432160000007',
                                type: 'application/json',
                              },
                            },
                            _id: '569f183514f4432160000007',
                            email: 'ariel@acme.com',
                          },
                          _team: {
                            _links: { key: { href: 'href', type: 'type' } },
                            name: 'QA Team',
                            customRoleKeys: ['access-to-test-projects'],
                            key: 'team-key-123abc',
                          },
                          key: 'key',
                        },
                        tags: ['tags', 'tags'],
                      },
                      {
                        archived: true,
                        temporary: true,
                        includeInSnippet: true,
                        _links: {
                          parent: { href: 'href', type: 'type' },
                          self: { href: 'href', type: 'type' },
                        },
                        name: 'name',
                        description: 'description',
                        creationDate: 7,
                        _version: 1,
                        key: 'key',
                        maintainer: {
                          kind: 'member',
                          _member: {
                            firstName: 'Ariel',
                            lastName: 'Flores',
                            role: 'admin',
                            _links: {
                              self: {
                                href: '/api/v2/members/569f183514f4432160000007',
                                type: 'application/json',
                              },
                            },
                            _id: '569f183514f4432160000007',
                            email: 'ariel@acme.com',
                          },
                          _team: {
                            _links: { key: { href: 'href', type: 'type' } },
                            name: 'QA Team',
                            customRoleKeys: ['access-to-test-projects'],
                            key: 'team-key-123abc',
                          },
                          key: 'key',
                        },
                        tags: ['tags', 'tags'],
                      },
                    ],
                  },
                  segments: {
                    totalCount: 6,
                    items: [
                      {
                        generation: 6,
                        lastModifiedDate: 9,
                        _links: {
                          parent: { href: 'href', type: 'type' },
                          self: { href: 'href', type: 'type' },
                        },
                        description: 'description',
                        creationDate: 5,
                        version: 9,
                        environmentKey: 'environmentKey',
                        tags: ['tags', 'tags'],
                        environmentId: 'environmentId',
                        deleted: true,
                        name: 'name',
                        unbounded: true,
                        key: 'key',
                      },
                      {
                        generation: 6,
                        lastModifiedDate: 9,
                        _links: {
                          parent: { href: 'href', type: 'type' },
                          self: { href: 'href', type: 'type' },
                        },
                        description: 'description',
                        creationDate: 5,
                        version: 9,
                        environmentKey: 'environmentKey',
                        tags: ['tags', 'tags'],
                        environmentId: 'environmentId',
                        deleted: true,
                        name: 'name',
                        unbounded: true,
                        key: 'key',
                      },
                    ],
                  },
                },
              },
              resourceSummary: { flagCount: 4, totalCount: 1, segmentCount: 7 },
              version: 0,
              tags: ['tags', 'tags'],
              accountId: 'accountId',
              deletedAt: 5,
              deleted: false,
              name: 'name',
              segmentsSummary: {
                linkedSegments: {
                  totalCount: 9,
                  items: [
                    {
                      environmentId: 'environmentId',
                      name: 'name',
                      links: { self: { href: 'href', type: 'type' } },
                      key: 'key',
                    },
                    {
                      environmentId: 'environmentId',
                      name: 'name',
                      links: { self: { href: 'href', type: 'type' } },
                      key: 'key',
                    },
                  ],
                },
                count: 7,
              },
              aiConfigsExpanded: {
                totalCount: 6,
                items: [
                  {
                    createdAt: 2,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    name: 'name',
                    description: 'description',
                    version: 1,
                    key: 'key',
                    flagKey: 'flagKey',
                    tags: ['tags', 'tags'],
                    updatedAt: 6,
                  },
                  {
                    createdAt: 2,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    name: 'name',
                    description: 'description',
                    version: 1,
                    key: 'key',
                    flagKey: 'flagKey',
                    tags: ['tags', 'tags'],
                    updatedAt: 6,
                  },
                ],
              },
              segmentsExpanded: {
                totalCount: 8,
                items: [
                  {
                    generation: 6,
                    lastModifiedDate: 9,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    description: 'description',
                    creationDate: 5,
                    version: 9,
                    environmentKey: 'environmentKey',
                    tags: ['tags', 'tags'],
                    environmentId: 'environmentId',
                    deleted: true,
                    name: 'name',
                    unbounded: true,
                    key: 'key',
                  },
                  {
                    generation: 6,
                    lastModifiedDate: 9,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    description: 'description',
                    creationDate: 5,
                    version: 9,
                    environmentKey: 'environmentKey',
                    tags: ['tags', 'tags'],
                    environmentId: 'environmentId',
                    deleted: true,
                    name: 'name',
                    unbounded: true,
                    key: 'key',
                  },
                ],
              },
              _affectsSdkPayload: true,
              projectId: 'projectId',
              flagsExpanded: {
                totalCount: 4,
                items: [
                  {
                    archived: true,
                    temporary: true,
                    includeInSnippet: true,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    name: 'name',
                    description: 'description',
                    creationDate: 7,
                    _version: 1,
                    key: 'key',
                    maintainer: {
                      kind: 'member',
                      _member: {
                        firstName: 'Ariel',
                        lastName: 'Flores',
                        role: 'admin',
                        _links: {
                          self: {
                            href: '/api/v2/members/569f183514f4432160000007',
                            type: 'application/json',
                          },
                        },
                        _id: '569f183514f4432160000007',
                        email: 'ariel@acme.com',
                      },
                      _team: {
                        _links: { key: { href: 'href', type: 'type' } },
                        name: 'QA Team',
                        customRoleKeys: ['access-to-test-projects'],
                        key: 'team-key-123abc',
                      },
                      key: 'key',
                    },
                    tags: ['tags', 'tags'],
                  },
                  {
                    archived: true,
                    temporary: true,
                    includeInSnippet: true,
                    _links: {
                      parent: { href: 'href', type: 'type' },
                      self: { href: 'href', type: 'type' },
                    },
                    name: 'name',
                    description: 'description',
                    creationDate: 7,
                    _version: 1,
                    key: 'key',
                    maintainer: {
                      kind: 'member',
                      _member: {
                        firstName: 'Ariel',
                        lastName: 'Flores',
                        role: 'admin',
                        _links: {
                          self: {
                            href: '/api/v2/members/569f183514f4432160000007',
                            type: 'application/json',
                          },
                        },
                        _id: '569f183514f4432160000007',
                        email: 'ariel@acme.com',
                      },
                      _team: {
                        _links: { key: { href: 'href', type: 'type' } },
                        name: 'QA Team',
                        customRoleKeys: ['access-to-test-projects'],
                        key: 'team-key-123abc',
                      },
                      key: 'key',
                    },
                    tags: ['tags', 'tags'],
                  },
                ],
              },
            },
            flag: {
              archived: true,
              temporary: true,
              includeInSnippet: true,
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              name: 'name',
              description: 'description',
              creationDate: 7,
              _version: 1,
              key: 'key',
              maintainer: {
                kind: 'member',
                _member: {
                  firstName: 'Ariel',
                  lastName: 'Flores',
                  role: 'admin',
                  _links: {
                    self: {
                      href: '/api/v2/members/569f183514f4432160000007',
                      type: 'application/json',
                    },
                  },
                  _id: '569f183514f4432160000007',
                  email: 'ariel@acme.com',
                },
                _team: {
                  _links: { key: { href: 'href', type: 'type' } },
                  name: 'QA Team',
                  customRoleKeys: ['access-to-test-projects'],
                  key: 'team-key-123abc',
                },
                key: 'key',
              },
              tags: ['tags', 'tags'],
            },
            metric: {
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              kind: 'kind',
              description: 'description',
              creationDate: 9,
              isActive: true,
              lastSeen: 3,
              eventKey: 'eventKey',
              _versionId: '_versionId',
              isNumeric: true,
              name: 'name',
              lastModified: 6,
              _id: '_id',
              category: 'category',
              key: 'key',
            },
            segment: {
              generation: 6,
              lastModifiedDate: 9,
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              description: 'description',
              creationDate: 5,
              version: 9,
              environmentKey: 'environmentKey',
              tags: ['tags', 'tags'],
              environmentId: 'environmentId',
              deleted: true,
              name: 'name',
              unbounded: true,
              key: 'key',
            },
            aiConfig: {
              createdAt: 2,
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              name: 'name',
              description: 'description',
              version: 1,
              key: 'key',
              flagKey: 'flagKey',
              tags: ['tags', 'tags'],
              updatedAt: 6,
            },
          },
          linkedAt: 1,
          environmentKey: 'environmentKey',
          resourceType: 'flag',
        },
      ],
    },
  },
)

export const ViewLinkRequestKeysSchema = t.Object(
  {
    keys: t.Array(t.String(), {
      example: ['flag-1', 'flag-2'],
      description: 'Keys of the resources (flags, segments) to link/unlink',
    }),
    filter: t.Optional(
      t.String({
        example: 'maintainerId:507f1f77bcf86cd799439011,tags:backend+beta',
        description:
          'Optional filter string to determine which resources should be linked. Resources only need to match either the filter or explicitly-listed keys to be linked (union).\nUses the same syntax as list endpoints: flags use comma-separated field:value filters, segments use queryfilter syntax.\n\nSupported filters by resource type:\n- flags: query, tags, maintainerId, maintainerTeamKey, type, status, state, staleState, sdkAvailability, targeting, hasExperiment, hasDataExport, evaluated, creationDate, contextKindTargeted, contextKindsEvaluated, filterEnv, segmentTargeted, codeReferences.min, codeReferences.max, excludeSettings, releasePipeline, applicationEvaluated, purpose, guardedRollout, view, key, name, archived, followerId\n- segments (queryfilter): query, tags, keys, excludedKeys, unbounded, external, view, type\nSome filters are only available when the corresponding feature is enabled on your account.\n',
      }),
    ),
    comment: t.Optional(
      t.String({ description: 'Optional comment for the link/unlink operation', default: '' }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      filter: 'maintainerId:507f1f77bcf86cd799439011,tags:backend+beta',
      keys: ['flag-1', 'flag-2'],
      comment: '',
    },
    title: 'ViewLinkRequestKeys',
  },
)

export const ViewLinkRequestSegmentIdentifierSchema = t.Object(
  { environmentId: t.String(), segmentKey: t.String() },
  { title: 'ViewLinkRequestSegmentIdentifier' },
)

export const ViewLinkRequestSegmentIdentifiersSchema = t.Object(
  {
    segmentIdentifiers: t.Array(ViewLinkRequestSegmentIdentifierSchema, {
      description: 'Identifiers of the segments to link/unlink (environmentId and segmentKey)',
    }),
    filter: t.Optional(
      t.String({
        example: 'tags anyOf ["backend"]',
        description:
          'Optional filter string to determine which resources should be linked. Resources only need to match either the filter or explicitly-listed keys to be linked (union).\nUses the same queryfilter syntax as the segments list endpoint.\n\nSupported filters for segments: query, tags, keys, excludedKeys, unbounded, external, view, type\n',
      }),
    ),
    environmentId: t.Optional(
      t.String({
        description:
          'Required when using filter for segment resources. Specifies which environment to query for segments matching the filter.\nIgnored when only using explicit segmentIdentifiers (since each identifier contains its own environmentId).\n',
      }),
    ),
    comment: t.Optional(
      t.String({ description: 'Optional comment for the link/unlink operation', default: '' }),
    ),
  },
  { additionalProperties: false, title: 'ViewLinkRequestSegmentIdentifiers' },
)

export const ViewLinkRequestFilterSchema = t.Object(
  {
    filter: t.String({
      example: 'maintainerId:507f1f77bcf86cd799439011,tags:backend+beta',
      description:
        'Filter string to match resources for linking. Uses the same syntax as list endpoints: flags use comma-separated field:value filters, segments use queryfilter syntax.\n\nSupported filters by resource type:\n- flags: query, tags, maintainerId, maintainerTeamKey, type, status, state, staleState, sdkAvailability, targeting, hasExperiment, hasDataExport, evaluated, creationDate, contextKindTargeted, contextKindsEvaluated, filterEnv, segmentTargeted, codeReferences.min, codeReferences.max, excludeSettings, releasePipeline, applicationEvaluated, purpose, guardedRollout, view, key, name, archived, followerId\n- segments (queryfilter): query, tags, keys, excludedKeys, unbounded, external, view, type\nSome filters are only available when the corresponding feature is enabled on your account.\n',
    }),
    environmentId: t.Optional(
      t.String({
        description:
          'Required when using filter for segment resources. Specifies which environment to query for segments matching the filter.\nIgnored for flag resources (flags are global across environments).\n',
      }),
    ),
    comment: t.Optional(
      t.String({ description: 'Optional comment for the link/unlink operation', default: '' }),
    ),
  },
  { additionalProperties: false, title: 'ViewLinkRequestFilter' },
)

export const ViewLinkRequestSchema = t.Union([
  ViewLinkRequestKeysSchema,
  ViewLinkRequestSegmentIdentifiersSchema,
  ViewLinkRequestFilterSchema,
])

export const FailedResourceLinkSchema = t.Object(
  {
    resourceKey: t.String({ description: 'The key of the resource that failed to link.' }),
    environmentId: t.Optional(
      t.String({ description: 'Environment ID of the resource (only present for segments)' }),
    ),
    resourceType: t.UnionEnum(['flag', 'segment', 'aiConfig'], {
      description: 'The type of the resource that failed to link.',
      default: undefined,
    }),
    errorMessage: t.String({ description: 'The reason why linking this resource failed.' }),
  },
  {
    example: {
      environmentId: 'environmentId',
      resourceKey: 'resourceKey',
      errorMessage: 'errorMessage',
      resourceType: 'flag',
    },
  },
)

export const LinkResourceSuccessResponseSchema = t.Object(
  {
    successCount: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of resources successfully linked.',
    }),
    failureCount: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of resources that failed to link.',
    }),
    linkedResources: t.Optional(ViewLinkedResourcesSchema),
    failedResources: t.Optional(
      t.Array(FailedResourceLinkSchema, {
        description: 'Details of resources that failed to link.',
      }),
    ),
  },
  {
    example: {
      linkedResources: {
        _links: {
          next: { href: 'href', type: 'type' },
          last: { href: 'href', type: 'type' },
          prev: { href: 'href', type: 'type' },
          self: { href: 'href', type: 'type' },
          first: { href: 'href', type: 'type' },
        },
        totalCount: 5,
        items: [
          {
            environmentId: 'environmentId',
            resourceKey: 'resourceKey',
            _links: {
              parent: { href: 'href', type: 'type' },
              self: { href: 'href', type: 'type' },
            },
            resourceDetails: {
              view: {
                metricsExpanded: {
                  totalCount: 6,
                  items: [
                    {
                      _links: {
                        parent: { href: 'href', type: 'type' },
                        self: { href: 'href', type: 'type' },
                      },
                      kind: 'kind',
                      description: 'description',
                      creationDate: 9,
                      isActive: true,
                      lastSeen: 3,
                      eventKey: 'eventKey',
                      _versionId: '_versionId',
                      isNumeric: true,
                      name: 'name',
                      lastModified: 6,
                      _id: '_id',
                      category: 'category',
                      key: 'key',
                    },
                    {
                      _links: {
                        parent: { href: 'href', type: 'type' },
                        self: { href: 'href', type: 'type' },
                      },
                      kind: 'kind',
                      description: 'description',
                      creationDate: 9,
                      isActive: true,
                      lastSeen: 3,
                      eventKey: 'eventKey',
                      _versionId: '_versionId',
                      isNumeric: true,
                      name: 'name',
                      lastModified: 6,
                      _id: '_id',
                      category: 'category',
                      key: 'key',
                    },
                  ],
                },
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                description: 'description',
                maintainer: {
                  kind: 'kind',
                  maintainerMember: {
                    firstName: 'firstName',
                    lastName: 'lastName',
                    role: 'role',
                    id: 'id',
                    email: 'email',
                  },
                  id: 'id',
                  maintainerTeam: { name: 'name', id: 'id', key: 'key' },
                },
                metricsSummary: { count: 3 },
                createdAt: 6,
                projectKey: 'projectKey',
                _access: {
                  allowed: [
                    {
                      reason: {
                        role_name: 'role_name',
                        notActions: [null, null],
                        notResources: ['notResources', 'notResources'],
                        effect: 'allow',
                        resources: ['proj/*:env/*;qa_*:/flag/*'],
                        actions: ['*'],
                      },
                      action: 'action',
                    },
                    {
                      reason: {
                        role_name: 'role_name',
                        notActions: [null, null],
                        notResources: ['notResources', 'notResources'],
                        effect: 'allow',
                        resources: ['proj/*:env/*;qa_*:/flag/*'],
                        actions: ['*'],
                      },
                      action: 'action',
                    },
                  ],
                  denied: [
                    {
                      reason: {
                        role_name: 'role_name',
                        notActions: [null, null],
                        notResources: ['notResources', 'notResources'],
                        effect: 'allow',
                        resources: ['proj/*:env/*;qa_*:/flag/*'],
                        actions: ['*'],
                      },
                      action: 'action',
                    },
                    {
                      reason: {
                        role_name: 'role_name',
                        notActions: [null, null],
                        notResources: ['notResources', 'notResources'],
                        effect: 'allow',
                        resources: ['proj/*:env/*;qa_*:/flag/*'],
                        actions: ['*'],
                      },
                      action: 'action',
                    },
                  ],
                },
                generateSdkKeys: true,
                flagsSummary: {
                  count: 5,
                  linkedFlags: {
                    totalCount: 2,
                    items: [
                      { name: 'name', links: { self: { href: 'href', type: 'type' } }, key: 'key' },
                      { name: 'name', links: { self: { href: 'href', type: 'type' } }, key: 'key' },
                    ],
                  },
                },
                id: 'id',
                aiConfigsSummary: { count: 2 },
                key: 'key',
                updatedAt: 1,
                resourcesExpanded: {
                  totalCount: 7,
                  items: {
                    flags: {
                      totalCount: 5,
                      items: [
                        {
                          archived: true,
                          temporary: true,
                          includeInSnippet: true,
                          _links: {
                            parent: { href: 'href', type: 'type' },
                            self: { href: 'href', type: 'type' },
                          },
                          name: 'name',
                          description: 'description',
                          creationDate: 7,
                          _version: 1,
                          key: 'key',
                          maintainer: {
                            kind: 'member',
                            _member: {
                              firstName: 'Ariel',
                              lastName: 'Flores',
                              role: 'admin',
                              _links: {
                                self: {
                                  href: '/api/v2/members/569f183514f4432160000007',
                                  type: 'application/json',
                                },
                              },
                              _id: '569f183514f4432160000007',
                              email: 'ariel@acme.com',
                            },
                            _team: {
                              _links: { key: { href: 'href', type: 'type' } },
                              name: 'QA Team',
                              customRoleKeys: ['access-to-test-projects'],
                              key: 'team-key-123abc',
                            },
                            key: 'key',
                          },
                          tags: ['tags', 'tags'],
                        },
                        {
                          archived: true,
                          temporary: true,
                          includeInSnippet: true,
                          _links: {
                            parent: { href: 'href', type: 'type' },
                            self: { href: 'href', type: 'type' },
                          },
                          name: 'name',
                          description: 'description',
                          creationDate: 7,
                          _version: 1,
                          key: 'key',
                          maintainer: {
                            kind: 'member',
                            _member: {
                              firstName: 'Ariel',
                              lastName: 'Flores',
                              role: 'admin',
                              _links: {
                                self: {
                                  href: '/api/v2/members/569f183514f4432160000007',
                                  type: 'application/json',
                                },
                              },
                              _id: '569f183514f4432160000007',
                              email: 'ariel@acme.com',
                            },
                            _team: {
                              _links: { key: { href: 'href', type: 'type' } },
                              name: 'QA Team',
                              customRoleKeys: ['access-to-test-projects'],
                              key: 'team-key-123abc',
                            },
                            key: 'key',
                          },
                          tags: ['tags', 'tags'],
                        },
                      ],
                    },
                    segments: {
                      totalCount: 6,
                      items: [
                        {
                          generation: 6,
                          lastModifiedDate: 9,
                          _links: {
                            parent: { href: 'href', type: 'type' },
                            self: { href: 'href', type: 'type' },
                          },
                          description: 'description',
                          creationDate: 5,
                          version: 9,
                          environmentKey: 'environmentKey',
                          tags: ['tags', 'tags'],
                          environmentId: 'environmentId',
                          deleted: true,
                          name: 'name',
                          unbounded: true,
                          key: 'key',
                        },
                        {
                          generation: 6,
                          lastModifiedDate: 9,
                          _links: {
                            parent: { href: 'href', type: 'type' },
                            self: { href: 'href', type: 'type' },
                          },
                          description: 'description',
                          creationDate: 5,
                          version: 9,
                          environmentKey: 'environmentKey',
                          tags: ['tags', 'tags'],
                          environmentId: 'environmentId',
                          deleted: true,
                          name: 'name',
                          unbounded: true,
                          key: 'key',
                        },
                      ],
                    },
                  },
                },
                resourceSummary: { flagCount: 4, totalCount: 1, segmentCount: 7 },
                version: 0,
                tags: ['tags', 'tags'],
                accountId: 'accountId',
                deletedAt: 5,
                deleted: false,
                name: 'name',
                segmentsSummary: {
                  linkedSegments: {
                    totalCount: 9,
                    items: [
                      {
                        environmentId: 'environmentId',
                        name: 'name',
                        links: { self: { href: 'href', type: 'type' } },
                        key: 'key',
                      },
                      {
                        environmentId: 'environmentId',
                        name: 'name',
                        links: { self: { href: 'href', type: 'type' } },
                        key: 'key',
                      },
                    ],
                  },
                  count: 7,
                },
                aiConfigsExpanded: {
                  totalCount: 6,
                  items: [
                    {
                      createdAt: 2,
                      _links: {
                        parent: { href: 'href', type: 'type' },
                        self: { href: 'href', type: 'type' },
                      },
                      name: 'name',
                      description: 'description',
                      version: 1,
                      key: 'key',
                      flagKey: 'flagKey',
                      tags: ['tags', 'tags'],
                      updatedAt: 6,
                    },
                    {
                      createdAt: 2,
                      _links: {
                        parent: { href: 'href', type: 'type' },
                        self: { href: 'href', type: 'type' },
                      },
                      name: 'name',
                      description: 'description',
                      version: 1,
                      key: 'key',
                      flagKey: 'flagKey',
                      tags: ['tags', 'tags'],
                      updatedAt: 6,
                    },
                  ],
                },
                segmentsExpanded: {
                  totalCount: 8,
                  items: [
                    {
                      generation: 6,
                      lastModifiedDate: 9,
                      _links: {
                        parent: { href: 'href', type: 'type' },
                        self: { href: 'href', type: 'type' },
                      },
                      description: 'description',
                      creationDate: 5,
                      version: 9,
                      environmentKey: 'environmentKey',
                      tags: ['tags', 'tags'],
                      environmentId: 'environmentId',
                      deleted: true,
                      name: 'name',
                      unbounded: true,
                      key: 'key',
                    },
                    {
                      generation: 6,
                      lastModifiedDate: 9,
                      _links: {
                        parent: { href: 'href', type: 'type' },
                        self: { href: 'href', type: 'type' },
                      },
                      description: 'description',
                      creationDate: 5,
                      version: 9,
                      environmentKey: 'environmentKey',
                      tags: ['tags', 'tags'],
                      environmentId: 'environmentId',
                      deleted: true,
                      name: 'name',
                      unbounded: true,
                      key: 'key',
                    },
                  ],
                },
                _affectsSdkPayload: true,
                projectId: 'projectId',
                flagsExpanded: {
                  totalCount: 4,
                  items: [
                    {
                      archived: true,
                      temporary: true,
                      includeInSnippet: true,
                      _links: {
                        parent: { href: 'href', type: 'type' },
                        self: { href: 'href', type: 'type' },
                      },
                      name: 'name',
                      description: 'description',
                      creationDate: 7,
                      _version: 1,
                      key: 'key',
                      maintainer: {
                        kind: 'member',
                        _member: {
                          firstName: 'Ariel',
                          lastName: 'Flores',
                          role: 'admin',
                          _links: {
                            self: {
                              href: '/api/v2/members/569f183514f4432160000007',
                              type: 'application/json',
                            },
                          },
                          _id: '569f183514f4432160000007',
                          email: 'ariel@acme.com',
                        },
                        _team: {
                          _links: { key: { href: 'href', type: 'type' } },
                          name: 'QA Team',
                          customRoleKeys: ['access-to-test-projects'],
                          key: 'team-key-123abc',
                        },
                        key: 'key',
                      },
                      tags: ['tags', 'tags'],
                    },
                    {
                      archived: true,
                      temporary: true,
                      includeInSnippet: true,
                      _links: {
                        parent: { href: 'href', type: 'type' },
                        self: { href: 'href', type: 'type' },
                      },
                      name: 'name',
                      description: 'description',
                      creationDate: 7,
                      _version: 1,
                      key: 'key',
                      maintainer: {
                        kind: 'member',
                        _member: {
                          firstName: 'Ariel',
                          lastName: 'Flores',
                          role: 'admin',
                          _links: {
                            self: {
                              href: '/api/v2/members/569f183514f4432160000007',
                              type: 'application/json',
                            },
                          },
                          _id: '569f183514f4432160000007',
                          email: 'ariel@acme.com',
                        },
                        _team: {
                          _links: { key: { href: 'href', type: 'type' } },
                          name: 'QA Team',
                          customRoleKeys: ['access-to-test-projects'],
                          key: 'team-key-123abc',
                        },
                        key: 'key',
                      },
                      tags: ['tags', 'tags'],
                    },
                  ],
                },
              },
              flag: {
                archived: true,
                temporary: true,
                includeInSnippet: true,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                name: 'name',
                description: 'description',
                creationDate: 7,
                _version: 1,
                key: 'key',
                maintainer: {
                  kind: 'member',
                  _member: {
                    firstName: 'Ariel',
                    lastName: 'Flores',
                    role: 'admin',
                    _links: {
                      self: {
                        href: '/api/v2/members/569f183514f4432160000007',
                        type: 'application/json',
                      },
                    },
                    _id: '569f183514f4432160000007',
                    email: 'ariel@acme.com',
                  },
                  _team: {
                    _links: { key: { href: 'href', type: 'type' } },
                    name: 'QA Team',
                    customRoleKeys: ['access-to-test-projects'],
                    key: 'team-key-123abc',
                  },
                  key: 'key',
                },
                tags: ['tags', 'tags'],
              },
              metric: {
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                kind: 'kind',
                description: 'description',
                creationDate: 9,
                isActive: true,
                lastSeen: 3,
                eventKey: 'eventKey',
                _versionId: '_versionId',
                isNumeric: true,
                name: 'name',
                lastModified: 6,
                _id: '_id',
                category: 'category',
                key: 'key',
              },
              segment: {
                generation: 6,
                lastModifiedDate: 9,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                description: 'description',
                creationDate: 5,
                version: 9,
                environmentKey: 'environmentKey',
                tags: ['tags', 'tags'],
                environmentId: 'environmentId',
                deleted: true,
                name: 'name',
                unbounded: true,
                key: 'key',
              },
              aiConfig: {
                createdAt: 2,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                name: 'name',
                description: 'description',
                version: 1,
                key: 'key',
                flagKey: 'flagKey',
                tags: ['tags', 'tags'],
                updatedAt: 6,
              },
            },
            linkedAt: 1,
            environmentKey: 'environmentKey',
            resourceType: 'flag',
          },
          {
            environmentId: 'environmentId',
            resourceKey: 'resourceKey',
            _links: {
              parent: { href: 'href', type: 'type' },
              self: { href: 'href', type: 'type' },
            },
            resourceDetails: {
              view: {
                metricsExpanded: {
                  totalCount: 6,
                  items: [
                    {
                      _links: {
                        parent: { href: 'href', type: 'type' },
                        self: { href: 'href', type: 'type' },
                      },
                      kind: 'kind',
                      description: 'description',
                      creationDate: 9,
                      isActive: true,
                      lastSeen: 3,
                      eventKey: 'eventKey',
                      _versionId: '_versionId',
                      isNumeric: true,
                      name: 'name',
                      lastModified: 6,
                      _id: '_id',
                      category: 'category',
                      key: 'key',
                    },
                    {
                      _links: {
                        parent: { href: 'href', type: 'type' },
                        self: { href: 'href', type: 'type' },
                      },
                      kind: 'kind',
                      description: 'description',
                      creationDate: 9,
                      isActive: true,
                      lastSeen: 3,
                      eventKey: 'eventKey',
                      _versionId: '_versionId',
                      isNumeric: true,
                      name: 'name',
                      lastModified: 6,
                      _id: '_id',
                      category: 'category',
                      key: 'key',
                    },
                  ],
                },
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                description: 'description',
                maintainer: {
                  kind: 'kind',
                  maintainerMember: {
                    firstName: 'firstName',
                    lastName: 'lastName',
                    role: 'role',
                    id: 'id',
                    email: 'email',
                  },
                  id: 'id',
                  maintainerTeam: { name: 'name', id: 'id', key: 'key' },
                },
                metricsSummary: { count: 3 },
                createdAt: 6,
                projectKey: 'projectKey',
                _access: {
                  allowed: [
                    {
                      reason: {
                        role_name: 'role_name',
                        notActions: [null, null],
                        notResources: ['notResources', 'notResources'],
                        effect: 'allow',
                        resources: ['proj/*:env/*;qa_*:/flag/*'],
                        actions: ['*'],
                      },
                      action: 'action',
                    },
                    {
                      reason: {
                        role_name: 'role_name',
                        notActions: [null, null],
                        notResources: ['notResources', 'notResources'],
                        effect: 'allow',
                        resources: ['proj/*:env/*;qa_*:/flag/*'],
                        actions: ['*'],
                      },
                      action: 'action',
                    },
                  ],
                  denied: [
                    {
                      reason: {
                        role_name: 'role_name',
                        notActions: [null, null],
                        notResources: ['notResources', 'notResources'],
                        effect: 'allow',
                        resources: ['proj/*:env/*;qa_*:/flag/*'],
                        actions: ['*'],
                      },
                      action: 'action',
                    },
                    {
                      reason: {
                        role_name: 'role_name',
                        notActions: [null, null],
                        notResources: ['notResources', 'notResources'],
                        effect: 'allow',
                        resources: ['proj/*:env/*;qa_*:/flag/*'],
                        actions: ['*'],
                      },
                      action: 'action',
                    },
                  ],
                },
                generateSdkKeys: true,
                flagsSummary: {
                  count: 5,
                  linkedFlags: {
                    totalCount: 2,
                    items: [
                      { name: 'name', links: { self: { href: 'href', type: 'type' } }, key: 'key' },
                      { name: 'name', links: { self: { href: 'href', type: 'type' } }, key: 'key' },
                    ],
                  },
                },
                id: 'id',
                aiConfigsSummary: { count: 2 },
                key: 'key',
                updatedAt: 1,
                resourcesExpanded: {
                  totalCount: 7,
                  items: {
                    flags: {
                      totalCount: 5,
                      items: [
                        {
                          archived: true,
                          temporary: true,
                          includeInSnippet: true,
                          _links: {
                            parent: { href: 'href', type: 'type' },
                            self: { href: 'href', type: 'type' },
                          },
                          name: 'name',
                          description: 'description',
                          creationDate: 7,
                          _version: 1,
                          key: 'key',
                          maintainer: {
                            kind: 'member',
                            _member: {
                              firstName: 'Ariel',
                              lastName: 'Flores',
                              role: 'admin',
                              _links: {
                                self: {
                                  href: '/api/v2/members/569f183514f4432160000007',
                                  type: 'application/json',
                                },
                              },
                              _id: '569f183514f4432160000007',
                              email: 'ariel@acme.com',
                            },
                            _team: {
                              _links: { key: { href: 'href', type: 'type' } },
                              name: 'QA Team',
                              customRoleKeys: ['access-to-test-projects'],
                              key: 'team-key-123abc',
                            },
                            key: 'key',
                          },
                          tags: ['tags', 'tags'],
                        },
                        {
                          archived: true,
                          temporary: true,
                          includeInSnippet: true,
                          _links: {
                            parent: { href: 'href', type: 'type' },
                            self: { href: 'href', type: 'type' },
                          },
                          name: 'name',
                          description: 'description',
                          creationDate: 7,
                          _version: 1,
                          key: 'key',
                          maintainer: {
                            kind: 'member',
                            _member: {
                              firstName: 'Ariel',
                              lastName: 'Flores',
                              role: 'admin',
                              _links: {
                                self: {
                                  href: '/api/v2/members/569f183514f4432160000007',
                                  type: 'application/json',
                                },
                              },
                              _id: '569f183514f4432160000007',
                              email: 'ariel@acme.com',
                            },
                            _team: {
                              _links: { key: { href: 'href', type: 'type' } },
                              name: 'QA Team',
                              customRoleKeys: ['access-to-test-projects'],
                              key: 'team-key-123abc',
                            },
                            key: 'key',
                          },
                          tags: ['tags', 'tags'],
                        },
                      ],
                    },
                    segments: {
                      totalCount: 6,
                      items: [
                        {
                          generation: 6,
                          lastModifiedDate: 9,
                          _links: {
                            parent: { href: 'href', type: 'type' },
                            self: { href: 'href', type: 'type' },
                          },
                          description: 'description',
                          creationDate: 5,
                          version: 9,
                          environmentKey: 'environmentKey',
                          tags: ['tags', 'tags'],
                          environmentId: 'environmentId',
                          deleted: true,
                          name: 'name',
                          unbounded: true,
                          key: 'key',
                        },
                        {
                          generation: 6,
                          lastModifiedDate: 9,
                          _links: {
                            parent: { href: 'href', type: 'type' },
                            self: { href: 'href', type: 'type' },
                          },
                          description: 'description',
                          creationDate: 5,
                          version: 9,
                          environmentKey: 'environmentKey',
                          tags: ['tags', 'tags'],
                          environmentId: 'environmentId',
                          deleted: true,
                          name: 'name',
                          unbounded: true,
                          key: 'key',
                        },
                      ],
                    },
                  },
                },
                resourceSummary: { flagCount: 4, totalCount: 1, segmentCount: 7 },
                version: 0,
                tags: ['tags', 'tags'],
                accountId: 'accountId',
                deletedAt: 5,
                deleted: false,
                name: 'name',
                segmentsSummary: {
                  linkedSegments: {
                    totalCount: 9,
                    items: [
                      {
                        environmentId: 'environmentId',
                        name: 'name',
                        links: { self: { href: 'href', type: 'type' } },
                        key: 'key',
                      },
                      {
                        environmentId: 'environmentId',
                        name: 'name',
                        links: { self: { href: 'href', type: 'type' } },
                        key: 'key',
                      },
                    ],
                  },
                  count: 7,
                },
                aiConfigsExpanded: {
                  totalCount: 6,
                  items: [
                    {
                      createdAt: 2,
                      _links: {
                        parent: { href: 'href', type: 'type' },
                        self: { href: 'href', type: 'type' },
                      },
                      name: 'name',
                      description: 'description',
                      version: 1,
                      key: 'key',
                      flagKey: 'flagKey',
                      tags: ['tags', 'tags'],
                      updatedAt: 6,
                    },
                    {
                      createdAt: 2,
                      _links: {
                        parent: { href: 'href', type: 'type' },
                        self: { href: 'href', type: 'type' },
                      },
                      name: 'name',
                      description: 'description',
                      version: 1,
                      key: 'key',
                      flagKey: 'flagKey',
                      tags: ['tags', 'tags'],
                      updatedAt: 6,
                    },
                  ],
                },
                segmentsExpanded: {
                  totalCount: 8,
                  items: [
                    {
                      generation: 6,
                      lastModifiedDate: 9,
                      _links: {
                        parent: { href: 'href', type: 'type' },
                        self: { href: 'href', type: 'type' },
                      },
                      description: 'description',
                      creationDate: 5,
                      version: 9,
                      environmentKey: 'environmentKey',
                      tags: ['tags', 'tags'],
                      environmentId: 'environmentId',
                      deleted: true,
                      name: 'name',
                      unbounded: true,
                      key: 'key',
                    },
                    {
                      generation: 6,
                      lastModifiedDate: 9,
                      _links: {
                        parent: { href: 'href', type: 'type' },
                        self: { href: 'href', type: 'type' },
                      },
                      description: 'description',
                      creationDate: 5,
                      version: 9,
                      environmentKey: 'environmentKey',
                      tags: ['tags', 'tags'],
                      environmentId: 'environmentId',
                      deleted: true,
                      name: 'name',
                      unbounded: true,
                      key: 'key',
                    },
                  ],
                },
                _affectsSdkPayload: true,
                projectId: 'projectId',
                flagsExpanded: {
                  totalCount: 4,
                  items: [
                    {
                      archived: true,
                      temporary: true,
                      includeInSnippet: true,
                      _links: {
                        parent: { href: 'href', type: 'type' },
                        self: { href: 'href', type: 'type' },
                      },
                      name: 'name',
                      description: 'description',
                      creationDate: 7,
                      _version: 1,
                      key: 'key',
                      maintainer: {
                        kind: 'member',
                        _member: {
                          firstName: 'Ariel',
                          lastName: 'Flores',
                          role: 'admin',
                          _links: {
                            self: {
                              href: '/api/v2/members/569f183514f4432160000007',
                              type: 'application/json',
                            },
                          },
                          _id: '569f183514f4432160000007',
                          email: 'ariel@acme.com',
                        },
                        _team: {
                          _links: { key: { href: 'href', type: 'type' } },
                          name: 'QA Team',
                          customRoleKeys: ['access-to-test-projects'],
                          key: 'team-key-123abc',
                        },
                        key: 'key',
                      },
                      tags: ['tags', 'tags'],
                    },
                    {
                      archived: true,
                      temporary: true,
                      includeInSnippet: true,
                      _links: {
                        parent: { href: 'href', type: 'type' },
                        self: { href: 'href', type: 'type' },
                      },
                      name: 'name',
                      description: 'description',
                      creationDate: 7,
                      _version: 1,
                      key: 'key',
                      maintainer: {
                        kind: 'member',
                        _member: {
                          firstName: 'Ariel',
                          lastName: 'Flores',
                          role: 'admin',
                          _links: {
                            self: {
                              href: '/api/v2/members/569f183514f4432160000007',
                              type: 'application/json',
                            },
                          },
                          _id: '569f183514f4432160000007',
                          email: 'ariel@acme.com',
                        },
                        _team: {
                          _links: { key: { href: 'href', type: 'type' } },
                          name: 'QA Team',
                          customRoleKeys: ['access-to-test-projects'],
                          key: 'team-key-123abc',
                        },
                        key: 'key',
                      },
                      tags: ['tags', 'tags'],
                    },
                  ],
                },
              },
              flag: {
                archived: true,
                temporary: true,
                includeInSnippet: true,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                name: 'name',
                description: 'description',
                creationDate: 7,
                _version: 1,
                key: 'key',
                maintainer: {
                  kind: 'member',
                  _member: {
                    firstName: 'Ariel',
                    lastName: 'Flores',
                    role: 'admin',
                    _links: {
                      self: {
                        href: '/api/v2/members/569f183514f4432160000007',
                        type: 'application/json',
                      },
                    },
                    _id: '569f183514f4432160000007',
                    email: 'ariel@acme.com',
                  },
                  _team: {
                    _links: { key: { href: 'href', type: 'type' } },
                    name: 'QA Team',
                    customRoleKeys: ['access-to-test-projects'],
                    key: 'team-key-123abc',
                  },
                  key: 'key',
                },
                tags: ['tags', 'tags'],
              },
              metric: {
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                kind: 'kind',
                description: 'description',
                creationDate: 9,
                isActive: true,
                lastSeen: 3,
                eventKey: 'eventKey',
                _versionId: '_versionId',
                isNumeric: true,
                name: 'name',
                lastModified: 6,
                _id: '_id',
                category: 'category',
                key: 'key',
              },
              segment: {
                generation: 6,
                lastModifiedDate: 9,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                description: 'description',
                creationDate: 5,
                version: 9,
                environmentKey: 'environmentKey',
                tags: ['tags', 'tags'],
                environmentId: 'environmentId',
                deleted: true,
                name: 'name',
                unbounded: true,
                key: 'key',
              },
              aiConfig: {
                createdAt: 2,
                _links: {
                  parent: { href: 'href', type: 'type' },
                  self: { href: 'href', type: 'type' },
                },
                name: 'name',
                description: 'description',
                version: 1,
                key: 'key',
                flagKey: 'flagKey',
                tags: ['tags', 'tags'],
                updatedAt: 6,
              },
            },
            linkedAt: 1,
            environmentKey: 'environmentKey',
            resourceType: 'flag',
          },
        ],
      },
      failedResources: [
        {
          environmentId: 'environmentId',
          resourceKey: 'resourceKey',
          errorMessage: 'errorMessage',
          resourceType: 'flag',
        },
        {
          environmentId: 'environmentId',
          resourceKey: 'resourceKey',
          errorMessage: 'errorMessage',
          resourceType: 'flag',
        },
      ],
      successCount: 0,
      failureCount: 6,
    },
  },
)

export const UnlinkResourceSuccessResponseSchema = t.Object(
  {
    successCount: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of resources successfully unlinked.',
    }),
    failureCount: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of resources that failed to unlink.',
    }),
    failedResources: t.Optional(
      t.Array(FailedResourceLinkSchema, {
        description: 'Details of resources that failed to unlink.',
      }),
    ),
  },
  {
    example: {
      failedResources: [
        {
          environmentId: 'environmentId',
          resourceKey: 'resourceKey',
          errorMessage: 'errorMessage',
          resourceType: 'flag',
        },
        {
          environmentId: 'environmentId',
          resourceKey: 'resourceKey',
          errorMessage: 'errorMessage',
          resourceType: 'flag',
        },
      ],
      successCount: 0,
      failureCount: 6,
    },
  },
)

export const ReleaseTypeSchema = t.UnionEnum(['progressive', 'guarded'], {
  description: 'Whether the release uses metric monitoring.',
  default: undefined,
})

export const ReleaseStatusSchema = t.UnionEnum(
  ['pending', 'in_progress', 'waiting', 'completed', 'reverted'],
  {
    description:
      'High-level status of an environment release or release phase.\n- `pending`: The release or phase has not started.\n- `in_progress`: The release or phase is progressing without requiring action.\n- `waiting`: The release is partially rolled out, but is paused and waiting for action from the user.\n- `completed`: The release or phase reached the target variation.\n- `reverted`: The release or phase returned to the original variation.\n',
    default: undefined,
  },
)

export const ReleaseStatusReasonSchema = t.UnionEnum(
  [
    'waiting_regression_detected',
    'waiting_phase_ended',
    'completed_automatic',
    'completed_manual',
    'reverted_regression_detected',
    'reverted_manual',
    'reverted_discarded',
    'reverted_insufficient_data',
  ],
  {
    description:
      'Additional detail for a `waiting`, `completed`, or `reverted` status.\nThe field may be absent for a `waiting` status when there is no\nspecific reason.\n`waiting_phase_ended` appears only on the release, never on a phase.\nIt means a phase of a multi-phase release with `advancementMode`\n`manual` ended and the release must be advanced to the next phase.\n`reverted_discarded` means the phase ended without a regression or a\nmember rolling it back. A running phase is discarded when the flag\nchanges underneath it, for example when the flag is turned off,\narchived, or deleted. A pending phase is discarded when the release\nends before it starts, either because an earlier phase reverted or\nbecause the release was stopped with a resolution that removes pending\nphases. A release reports `reverted_discarded` only when the last phase\nthat started was discarded.\n',
    default: undefined,
  },
)

export const CleanupBehaviorSchema = t.UnionEnum(
  ['remove_rules_and_update_default_rule', 'leave_rules_in_place'],
  {
    description:
      "What happens to the release rules when the final phase completes,\neither on its own or because a stop rolls it forward while it's\nrunning:\n\n- `remove_rules_and_update_default_rule`: The release rules are\n  removed and the default rule serves the target variation.\n- `leave_rules_in_place`: The release rules stay and serve the\n  target variation.\n\nIn every other case, including a revert, it has no effect: release\nrules left on the flag keep serving the variation the release ended\non, ahead of rules added later without `beforeRuleId`.\n",
    default: undefined,
  },
)

export const ReleaseHealthCheckKindSchema = t.UnionEnum(
  [
    'flag_evaluations_any',
    'flag_evaluations_with_context',
    'metric_events_any',
    'metric_events_with_context',
  ],
  {
    description:
      'A release health check:\n- `flag_evaluations_any`: The flag has recently been evaluated.\n- `flag_evaluations_with_context`: The flag has recently been\n  evaluated for contexts of the `randomizationUnit` kind.\n- `metric_events_any`: Guarded releases only. The metric has\n  received events.\n- `metric_events_with_context`: Guarded releases only. The metric\n  has received events for contexts of the `randomizationUnit` kind.\n',
    default: undefined,
  },
)

export const ReleaseHealthCheckFailureSchema = t.Object(
  {
    kind: ReleaseHealthCheckKindSchema,
    metricKey: t.Optional(
      t.String({ description: 'The metric key associated with a metric event check.' }),
    ),
    message: t.String({ description: 'A description of the failed health check.' }),
  },
  { example: { metricKey: 'metricKey', kind: 'flag_evaluations_any', message: 'message' } },
)

export const StartEnvironmentReleaseBadRequestSchema = t.Object(
  {
    code: t.String(),
    message: t.String(),
    failingChecks: t.Optional(
      t.Array(ReleaseHealthCheckFailureSchema, {
        description: 'Present when `code` is `health_checks_failed`.',
      }),
    ),
  },
  {
    example: {
      failingChecks: [
        { metricKey: 'metricKey', kind: 'flag_evaluations_any', message: 'message' },
        { metricKey: 'metricKey', kind: 'flag_evaluations_any', message: 'message' },
      ],
      code: 'code',
      message: 'message',
    },
  },
)

export const ReleaseStepSchema = t.Object(
  {
    stepIndex: t.Readonly(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Zero-based index of this step.',
        readOnly: true,
      }),
    ),
    allocation: t.Integer({
      minimum: 1,
      maximum: 100000,
      description:
        'Thousandths of a percent. `100000` is 100%, and `10000` is 10%.\nGuarded releases cannot exceed `50000`, preserving a control\ngroup.\n',
    }),
    durationMillis: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    startedAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Start of the step in Unix milliseconds.',
        readOnly: true,
      }),
    ),
    endedAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'End of the step in Unix milliseconds.',
        readOnly: true,
      }),
    ),
  },
  {
    example: { allocation: 14658, stepIndex: 0, endedAt: 2, startedAt: 5, durationMillis: 1 },
    description: "One step in a phase's rollout schedule.",
  },
)

export const ReleaseMetricStatusSchema = t.UnionEnum(['ok', 'regressed', 'regression_dismissed'], {
  default: undefined,
})

export const EnvironmentReleasePhaseSchema = t.Object(
  {
    id: t.String({ format: 'uuid' }),
    phaseIndex: t.Readonly(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Zero-based index of this phase.',
        readOnly: true,
      }),
    ),
    ruleId: t.Union([
      t.String({
        description:
          'ID of the flag rule for this phase. New public-API releases always\nhave a rule ID. `null` is retained only when reading a historical\nrelease that ran on the default rule.\n',
      }),
      t.Null(),
    ]),
    description: t.ReadonlyOptional(
      t.String({
        description:
          'The description of the flag rule when this release was created.\nOmitted for default-rule phases.\n',
        readOnly: true,
      }),
    ),
    status: ReleaseStatusSchema,
    statusReason: t.Optional(ReleaseStatusReasonSchema),
    steps: t.Array(ReleaseStepSchema),
    currentStepIndex: t.ReadonlyOptional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Zero-based index of the step the phase is on. Omitted until the\nfirst step starts. Once the phase completes or reverts, it stays at\nthe last step that started, unlike `currentPhaseIndex`, which\nbecomes `null` when the release reaches a terminal status.\n',
        readOnly: true,
      }),
    ),
    startedAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Start of the phase in Unix milliseconds.',
        readOnly: true,
      }),
    ),
    endedAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'End of the phase in Unix milliseconds.',
        readOnly: true,
      }),
    ),
    metricStatuses: t.Readonly(
      t.Record(t.String(), ReleaseMetricStatusSchema, {
        description:
          "Per-phase metric status keyed by metric key. Empty for progressive\nreleases. Metric definitions and monitoring preferences live once\nin the parent release's `metrics` array.\n",
        readOnly: true,
      }),
    ),
  },
  {
    example: {
      metricStatuses: { key: 'ok' },
      statusReason: null,
      endedAt: 3,
      phaseIndex: 0,
      description: 'description',
      currentStepIndex: 0,
      startedAt: 9,
      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      ruleId: 'ruleId',
      steps: [
        { allocation: 14658, stepIndex: 0, endedAt: 2, startedAt: 5, durationMillis: 1 },
        { allocation: 14658, stepIndex: 0, endedAt: 2, startedAt: 5, durationMillis: 1 },
      ],
      status: null,
    },
    description: 'One ordered phase of an environment release.',
  },
)

export const EnvironmentReleasesAccessDeniedSchema = t.Object({
  action: t.String(),
  reason: AccessDeniedReasonSchema,
})

export const EnvironmentReleasesAccessAllowedRepSchema = t.Object({
  action: t.String(),
  reason: AccessAllowedReasonSchema,
})

export const EnvironmentReleasesAccessSchema = t.Object({
  denied: t.Array(EnvironmentReleasesAccessDeniedSchema),
  allowed: t.Array(EnvironmentReleasesAccessAllowedRepSchema),
})

export const EnvironmentReleasesModificationSchema = t.Object({
  date: t.Optional(t.Date({ example: '2021-08-05T19:46:31.148Z' })),
})

export const EnvironmentReleasesMemberSummarySchema = t.Object({
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      self: { href: '/api/v2/members/569f183514f4432160000007', type: 'application/json' },
    },
    description: 'The location and content type of related resources',
  }),
  _id: t.String({ example: '569f183514f4432160000007', description: "The member's ID" }),
  firstName: t.Optional(t.String({ example: 'Ariel', description: "The member's first name" })),
  lastName: t.Optional(t.String({ example: 'Flores', description: "The member's last name" })),
  role: t.String({
    example: 'admin',
    description:
      "The member's base role. If the member has no additional roles, this role will be in effect.",
  }),
  email: t.String({ example: 'ariel@acme.com', description: "The member's email address" }),
})

export const EnvironmentReleasesFilterSchema = t.Object({
  type: t.UnionEnum(['group', 'contextAttribute', 'eventProperty'], {
    example: 'contextAttribute',
    description: 'Filter type. One of [contextAttribute, eventProperty, group]',
    default: undefined,
  }),
  attribute: t.Optional(
    t.String({
      example: 'country',
      description:
        'If not a group node, the context attribute name or event property name to filter on',
    }),
  ),
  op: t.String(),
  values: t.Array(t.Unknown(), {
    example: ['JP'],
    description: 'The context attribute / event property values or group member nodes',
  }),
  contextKind: t.Optional(
    t.String({ example: 'user', description: 'For context attribute filters, the context kind.' }),
  ),
  negate: t.Boolean({
    example: false,
    description: "If set, then take the inverse of the operator. 'in' becomes 'not in'.",
  }),
})

export const EnvironmentReleasesMetricDenominatorRepSchema = t.Object({
  eventName: t.Optional(
    t.String({ description: 'The warehouse event column for the denominator' }),
  ),
  isNumeric: t.Optional(
    t.Boolean({ description: 'Whether the denominator aggregates a numeric value' }),
  ),
  unitAggregationType: t.Optional(
    t.String({ description: 'How individual unit values are aggregated for the denominator' }),
  ),
  unitAggregationField: t.Optional(
    t.String({
      description:
        'The column to count distinct values of; required when unitAggregationType is count_distinct',
    }),
  ),
  valueColumn: t.Optional(
    t.String({ description: 'For a numeric denominator, the column holding the numeric value' }),
  ),
  dataSource: t.Optional(MetricDataSourceRefRepSchema),
  filters: t.Optional(EnvironmentReleasesFilterSchema),
  windowStartOffset: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Start of the measurement window in milliseconds',
    }),
  ),
  windowEndOffset: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'End of the measurement window in milliseconds',
    }),
  ),
  winsorLowerPercentile: t.Optional(
    t.Number({ description: 'Lower winsorization percentile in the open interval (0, 100)' }),
  ),
  winsorUpperPercentile: t.Optional(
    t.Number({ description: 'Upper winsorization percentile in the open interval (0, 100)' }),
  ),
  winsorIncludeImputed: t.Optional(
    t.Boolean({
      description: 'When true, the percentile bound calculation includes imputed zeros',
    }),
  ),
})

export const EnvironmentReleasesMetricListingRepSchema = t.Object({
  experimentCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The number of experiments using this metric',
    }),
  ),
  metricGroupCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The number of metric groups using this metric',
    }),
  ),
  guardedRolloutCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The number of guarded rollouts using this metric',
    }),
  ),
  releasePolicyCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The number of release policies using this metric',
    }),
  ),
  environmentReleasePlanCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The number of environment release plans using this metric',
    }),
  ),
  activeExperimentCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'The number of active experiments using this metric',
    }),
  ),
  activeGuardedRolloutCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The number of active guarded rollouts using this metric',
    }),
  ),
  _id: t.String({ example: '5902deadbeef667524a01290', description: 'The ID of this metric' }),
  _versionId: t.String({
    example: 'version-id-123abc',
    description: 'The version ID of the metric',
  }),
  _version: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'Version of the metric' }),
  ),
  key: t.String({
    example: 'metric-key-123abc',
    description: 'A unique key to reference the metric',
  }),
  name: t.String({ example: 'My metric', description: 'A human-friendly name for the metric' }),
  kind: t.UnionEnum(['pageview', 'click', 'custom', 'trace'], {
    example: 'custom',
    description: 'The kind of event the metric tracks',
    default: undefined,
  }),
  _attachedFlagCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The number of feature flags currently attached to this metric',
    }),
  ),
  _links: t.Record(t.String(), LinkSchema, {
    example: {
      parent: { href: '/api/v2/metrics/my-project', type: 'application/json' },
      self: { href: '/api/v2/metrics/my-project/my-metric', type: 'application/json' },
    },
    description: 'The location and content type of related resources',
  }),
  _site: t.Optional(LinkSchema),
  _access: t.Optional(EnvironmentReleasesAccessSchema),
  tags: t.Array(t.String(), { example: [], description: 'Tags for the metric' }),
  _creationDate: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  lastModified: t.Optional(EnvironmentReleasesModificationSchema),
  maintainerId: t.Optional(
    t.String({
      example: '569fdeadbeef1644facecafe',
      description: 'The ID of the member who maintains this metric',
    }),
  ),
  _maintainer: t.Optional(EnvironmentReleasesMemberSummarySchema),
  description: t.Optional(t.String({ description: 'Description of the metric' })),
  category: t.Optional(
    t.String({ example: 'Error monitoring', description: 'The category of the metric' }),
  ),
  isNumeric: t.Optional(
    t.Boolean({
      example: true,
      description:
        'For custom and trace metrics, whether to track numeric changes in value against a baseline (<code>true</code>) or to track a conversion when an end user takes an action (<code>false</code>).',
    }),
  ),
  successCriteria: t.Optional(
    t.UnionEnum(['HigherThanBaseline', 'LowerThanBaseline'], {
      description: 'For custom and trace metrics, the success criteria',
      default: undefined,
    }),
  ),
  unit: t.Optional(
    t.String({ description: 'For numeric custom and trace metrics, the unit of measure' }),
  ),
  eventKey: t.Optional(
    t.String({
      example: 'Order placed',
      description: 'For custom metrics, the event key to use in your code',
    }),
  ),
  randomizationUnits: t.Optional(
    t.Array(t.String(), {
      example: ['user'],
      description: 'Deprecated, use <code>analysisUnits</code> instead.',
      deprecated: true,
    }),
  ),
  analysisUnits: t.Optional(
    t.Array(t.String(), {
      example: ['user'],
      description: 'An array of analysis units allowed for this metric.',
    }),
  ),
  filters: t.Optional(EnvironmentReleasesFilterSchema),
  unitAggregationType: t.Optional(
    t.UnionEnum(['average', 'sum', 'count_distinct'], {
      example: 'average',
      description: 'The method by which multiple unit event values are aggregated',
      default: undefined,
    }),
  ),
  analysisType: t.Optional(
    t.UnionEnum(['mean', 'percentile'], {
      example: 'mean',
      description: 'The method for analyzing metric events',
      default: undefined,
    }),
  ),
  percentileValue: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 95,
      description:
        'The percentile for the analysis method. An integer denoting the target percentile between 0 and 100. Required when <code>analysisType</code> is <code>percentile</code>.',
    }),
  ),
  eventDefault: t.Optional(MetricEventDefaultRepSchema),
  dataSource: MetricDataSourceRefRepSchema,
  lastSeen: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  archived: t.Optional(t.Boolean({ description: 'Whether the metric version is archived' })),
  archivedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  selector: t.Optional(t.String({ description: 'For click metrics, the CSS selectors' })),
  urls: t.Optional(t.Array(UrlMatcherSchema)),
  windowStartOffset: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        "Not yet implemented - The start of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
    }),
  ),
  windowEndOffset: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        "Not yet implemented - The end of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
    }),
  ),
  winsorLowerPercentile: t.Optional(
    t.Number({
      example: 1,
      description:
        'Lower winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, defines a two-sided clamp range. Otherwise lower-only winsorization.',
    }),
  ),
  winsorUpperPercentile: t.Optional(
    t.Number({
      example: 99.5,
      description:
        'Upper winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, must be greater than winsorLowerPercentile.',
    }),
  ),
  winsorIncludeImputed: t.Optional(
    t.Boolean({
      example: false,
      description:
        "When true, the percentile bound calculation includes imputed zeros. Only meaningful when at least one bound is set and the metric includes units that didn't send events.",
    }),
  ),
  traceQuery: t.Optional(
    t.String({
      example: 'service.name = "checkout"',
      description: 'For trace metrics, the trace query to use for the metric.',
    }),
  ),
  traceValueLocation: t.Optional(
    t.String({
      example: 'duration',
      description: 'For trace metrics, the location in the trace to use for numeric values.',
    }),
  ),
  unitAggregationField: t.Optional(
    t.String({ description: 'For count_distinct metrics, the column to count distinct values of' }),
  ),
  denominator: t.Optional(EnvironmentReleasesMetricDenominatorRepSchema),
})

export const ReleaseMetricSchema = t.Object(
  {
    metricKey: t.String(),
    metricVersionId: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    autoRollback: t.Boolean({
      description: 'Whether a regression automatically reverts the release.',
    }),
    analysisUnit: t.ReadonlyOptional(
      t.String({
        description:
          "Key of the context kind this metric is analyzed on. It is the release's\nrandomization unit unless the metric uses a decoupled unit of analysis.\nOmitted on releases started before analysis units were recorded. Those\nmetrics are analyzed on the randomization unit.\n",
        readOnly: true,
      }),
    ),
    definition: t.ReadonlyOptional(EnvironmentReleasesMetricListingRepSchema),
  },
  {
    example: {
      metricKey: 'metricKey',
      definition: '',
      autoRollback: true,
      analysisUnit: 'analysisUnit',
      metricVersionId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
    },
    description: 'A metric shared by every phase of a guarded release.',
  },
)

export const EnvironmentReleaseAdvancementModeSchema = t.UnionEnum(['manual', 'automatic'], {
  description:
    "Whether a multi-phase release advances to the next phase automatically\nonce the current phase's steps complete, or waits for an explicit\nadvance. Has no effect on a single-phase release.\n",
  default: undefined,
})

export const EnvironmentReleaseLinkSchema = t.Object(
  { href: t.String(), type: t.String() },
  { example: { href: 'href', type: 'type' } },
)

export const EnvironmentReleaseSchema = t.Object(
  {
    id: t.String({ format: 'uuid' }),
    status: ReleaseStatusSchema,
    statusReason: t.Optional(ReleaseStatusReasonSchema),
    projectKey: t.String(),
    environmentKey: t.String(),
    flagKey: t.String(),
    originalVariationId: t.String({
      format: 'uuid',
      description: 'ID of the variation the release started from.',
    }),
    originalVariationValue: t.Unknown(),
    targetVariationId: t.String({
      format: 'uuid',
      description: 'ID of the variation being released.',
    }),
    targetVariationValue: t.Unknown(),
    randomizationUnit: t.String({
      description: 'Key of the context kind the release randomizes on.',
    }),
    cleanupBehavior: CleanupBehaviorSchema,
    kind: ReleaseTypeSchema,
    metrics: t.Array(ReleaseMetricSchema),
    phases: t.Array(EnvironmentReleasePhaseSchema, { minItems: 1 }),
    currentPhaseIndex: t.Union([
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Zero-based index of the active phase. Null before the first phase, between phases, and after the release reaches a terminal status.',
      }),
      t.Null(),
    ]),
    advancementMode: EnvironmentReleaseAdvancementModeSchema,
    createdAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Creation time in Unix milliseconds.',
    }),
    startedAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Start of the first phase in Unix milliseconds. Absent until a phase has started.',
        readOnly: true,
      }),
    ),
    endedAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'End of the last started phase in Unix milliseconds. Present only after the release reaches a terminal status of `completed` or `reverted`.',
        readOnly: true,
      }),
    ),
    _links: t.Optional(t.Record(t.String(), EnvironmentReleaseLinkSchema)),
  },
  {
    example: {
      originalVariationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      _links: { key: { href: 'href', type: 'type' } },
      kind: 'progressive',
      startedAt: 7,
      originalVariationValue: '',
      cleanupBehavior: 'remove_rules_and_update_default_rule',
      environmentKey: 'environmentKey',
      targetVariationValue: '',
      createdAt: 4,
      projectKey: 'projectKey',
      statusReason: 'waiting_regression_detected',
      advancementMode: 'manual',
      endedAt: 1,
      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      targetVariationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      metrics: [
        {
          metricKey: 'metricKey',
          definition: '',
          autoRollback: true,
          analysisUnit: 'analysisUnit',
          metricVersionId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        },
        {
          metricKey: 'metricKey',
          definition: '',
          autoRollback: true,
          analysisUnit: 'analysisUnit',
          metricVersionId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        },
      ],
      randomizationUnit: 'randomizationUnit',
      currentPhaseIndex: 0,
      flagKey: 'flagKey',
      phases: [
        {
          metricStatuses: { key: 'ok' },
          statusReason: null,
          endedAt: 3,
          phaseIndex: 0,
          description: 'description',
          currentStepIndex: 0,
          startedAt: 9,
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          ruleId: 'ruleId',
          steps: [
            { allocation: 14658, stepIndex: 0, endedAt: 2, startedAt: 5, durationMillis: 1 },
            { allocation: 14658, stepIndex: 0, endedAt: 2, startedAt: 5, durationMillis: 1 },
          ],
          status: null,
        },
        {
          metricStatuses: { key: 'ok' },
          statusReason: null,
          endedAt: 3,
          phaseIndex: 0,
          description: 'description',
          currentStepIndex: 0,
          startedAt: 9,
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          ruleId: 'ruleId',
          steps: [
            { allocation: 14658, stepIndex: 0, endedAt: 2, startedAt: 5, durationMillis: 1 },
            { allocation: 14658, stepIndex: 0, endedAt: 2, startedAt: 5, durationMillis: 1 },
          ],
          status: null,
        },
      ],
      status: 'pending',
    },
    description:
      'A flag release in one environment, made up of one or more ordered\nphases. The top-level status is derived from the phases: it reflects\nthe active phase, reports `waiting` between successfully completed\nphases, and reports the terminal outcome of the release.\n',
  },
)

export const EnvironmentReleaseClauseSchema = t.Object(
  {
    contextKind: t.Optional(
      t.String({ description: 'Context kind the clause applies to. Omit for `segmentMatch`.' }),
    ),
    attribute: t.String(),
    op: t.String({
      description:
        'One of `in`, `endsWith`, `startsWith`, `matches`, `contains`,\n`lessThan`, `lessThanOrEqual`, `greaterThan`, `greaterThanOrEqual`,\n`before`, `after`, `segmentMatch`, `semVerEqual`, `semVerLessThan`,\n`semVerGreaterThan`.\n',
    }),
    values: t.Array(t.Unknown(), {
      description:
        'JSON primitives only (strings, numbers, booleans); objects, arrays, and null are rejected.',
    }),
    negate: t.Optional(t.Boolean({ default: false })),
  },
  { description: 'One targeting clause of a rule created for the release.' },
)

export const EnvironmentReleaseStepInputSchema = t.Object(
  {
    allocation: t.Integer({
      minimum: 1,
      maximum: 100000,
      description:
        "Thousandths of a percent. `100000` is 100%, and `10000` is 10%.\nGuarded releases cannot exceed `50000`, preserving a control\ngroup. Each step's allocation must be greater than the previous\nstep's.\n\nIn a progressive release, an allocation of N% serves the target\nvariation to N% of the phase's contexts and the original\nvariation to the rest. In a guarded release, it serves the\ntarget variation to N%, the original variation to another N% as\nthe measured control group, and the original variation to the\nrest without measuring them.\n",
    }),
    durationMillis: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  },
  {
    example: { allocation: 8009, durationMillis: 1 },
    description: "One step of a phase's rollout schedule.",
  },
)

export const EnvironmentReleaseMetricInputSchema = t.Object(
  {
    metricKey: t.String(),
    autoRollback: t.Optional(
      t.Boolean({
        description:
          'Whether a regression on this metric automatically reverts the\nrelease. When `false`, a detected regression pauses the release\ninstead: it reports `waiting` with reason\n`waiting_regression_detected` and does not advance until the\nregression is dismissed or the release is stopped.\n',
        default: false,
      }),
    ),
    analysisUnit: t.Optional(
      t.String({
        description:
          "Key of the context kind to analyze this metric on. Omit it to analyze\non the randomization unit. A value must differ from the randomization\nunit and be one of the metric's units. Percentile metrics, ratio\nmetrics, and metrics in a group cannot set it. The value cannot be\nchanged after the release starts.\n",
      }),
    ),
  },
  {
    example: { metricKey: 'metricKey', autoRollback: false, analysisUnit: 'analysisUnit' },
    description: 'A metric to monitor across every phase of a guarded release.',
  },
)

export const EnvironmentReleaseExistingRulePhaseInputSchema = t.Object(
  {
    ruleId: t.String({
      description:
        'Existing rule to release on. The rule must already include the\n`kind` clause for `randomizationUnit` described in\n`startEnvironmentRelease`.\n',
    }),
    steps: t.Array(EnvironmentReleaseStepInputSchema, { minItems: 1 }),
  },
  {
    additionalProperties: false,
    example: {
      ruleId: 'ruleId',
      steps: [
        { allocation: 8009, durationMillis: 1 },
        { allocation: 8009, durationMillis: 1 },
      ],
    },
    description:
      'A phase that releases on an existing rule. Allowed only on a single-phase release.',
  },
)

export const EnvironmentReleaseNewRulePhaseInputSchema = t.Object(
  {
    clauses: t.Array(EnvironmentReleaseClauseSchema, {
      minItems: 1,
      description:
        'Clauses for a new rule. Must include the `kind` clause for\n`randomizationUnit` described in `startEnvironmentRelease`. A\nnew rule that exactly duplicates an existing rule on the flag\nreturns `400` with\n`new rule is exact duplicate of an existing rule at index <n>`.\n',
    }),
    description: t.Optional(
      t.String({
        description:
          'Description for a new rule. Must differ from the description of\nevery other rule on the flag, including rules an earlier release\nleft in place, or the request returns `400` with\n`duplicate rule description not allowed`.\n',
      }),
    ),
    steps: t.Array(EnvironmentReleaseStepInputSchema, { minItems: 1 }),
  },
  { additionalProperties: false, description: 'A phase that creates a new rule.' },
)

export const EnvironmentReleasePhaseInputSchema = t.Union(
  [EnvironmentReleaseExistingRulePhaseInputSchema, EnvironmentReleaseNewRulePhaseInputSchema],
  {
    description: 'One phase of a release. Each phase creates a flag rule unless it sets `ruleId`.',
  },
)

export const StartEnvironmentReleaseRequestSchema = t.Object(
  {
    beforeRuleId: t.Optional(
      t.String({
        description:
          'Insert the newly created rule or phase rules before this rule. If\nomitted, append them to the end of the rule list.\n',
      }),
    ),
    originalVariationId: t.String({
      format: 'uuid',
      description:
        'ID of the variation the release starts from. The release\ngradually moves traffic from it to the target variation, and\nmoves traffic back to it if the release reverts.\n',
    }),
    targetVariationId: t.String({
      format: 'uuid',
      description:
        'ID of the variation being released. The release gradually moves\ntraffic to it from the original variation, and moves traffic back\nto the original variation if the release reverts.\n',
    }),
    releasePlanKey: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Key of an environment release plan in this environment. The plan\nsupplies `randomizationUnit`, `phases`, `metrics`, `advancementMode`,\nand `cleanupBehavior`, so omit them. Omit this field to configure\nthe release inline.\n',
      }),
    ),
    randomizationUnit: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Key of an existing, non-archived context kind in the project that\nthe release randomizes on, such as `user`. Each phase\'s rule must\ninclude the clause `{"contextKind": "<unit>", "attribute": "kind",\n"op": "in", "values": ["<unit>"]}`. Required unless `releasePlanKey`\nis set.\n',
      }),
    ),
    advancementMode: t.Optional(EnvironmentReleaseAdvancementModeSchema),
    phases: t.Optional(
      t.Array(EnvironmentReleasePhaseInputSchema, {
        minItems: 1,
        description: 'Ordered phases of the release. Required unless `releasePlanKey` is set.',
      }),
    ),
    metrics: t.Optional(
      t.Array(EnvironmentReleaseMetricInputSchema, {
        description:
          "Metrics shared by every phase. Omit or pass an empty array for a\nprogressive release. Metric groups cannot be listed inline; a\nrelease plan's metric groups expand into their member metrics at\nstart. Omit when `releasePlanKey` is set.\n",
      }),
    ),
    bypassHealthChecks: t.Optional(
      t.Array(ReleaseHealthCheckKindSchema, {
        uniqueItems: true,
        example: [
          'flag_evaluations_any',
          'flag_evaluations_with_context',
          'metric_events_any',
          'metric_events_with_context',
        ],
        description:
          'Health check kinds that do not block this request. LaunchDarkly\nstill runs and enforces every health check kind not listed here.\n',
      }),
    ),
    cleanupBehavior: t.Optional(CleanupBehaviorSchema),
    comment: t.Optional(
      t.String({ description: "Optional comment written to the flag's audit-log entry." }),
    ),
  },
  {
    example: {
      beforeRuleId: 'beforeRuleId',
      originalVariationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      advancementMode: '',
      bypassHealthChecks: [
        'flag_evaluations_any',
        'flag_evaluations_with_context',
        'metric_events_any',
        'metric_events_with_context',
      ],
      comment: 'comment',
      targetVariationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      metrics: [
        { metricKey: 'metricKey', autoRollback: false, analysisUnit: 'analysisUnit' },
        { metricKey: 'metricKey', autoRollback: false, analysisUnit: 'analysisUnit' },
      ],
      randomizationUnit: 'randomizationUnit',
      releasePlanKey: 'releasePlanKey',
      cleanupBehavior: '',
      phases: [
        {
          ruleId: 'ruleId',
          steps: [
            { allocation: 8009, durationMillis: 1 },
            { allocation: 8009, durationMillis: 1 },
          ],
        },
        {
          ruleId: 'ruleId',
          steps: [
            { allocation: 8009, durationMillis: 1 },
            { allocation: 8009, durationMillis: 1 },
          ],
        },
      ],
    },
  },
)

export const EnvironmentReleaseResolutionSchema = t.UnionEnum(
  [
    'roll_forward_all_phases',
    'roll_forward_current_phase_and_remove_pending_phases',
    'roll_back_all_phases_and_remove_pending_phases',
    'roll_back_current_phase_and_remove_pending_phases',
  ],
  {
    description:
      'How to resolve each phase of the release when you stop it:\n\n- `roll_forward_all_phases`: All phases serve the target variation.\n  Pending phases stay on the flag and are enabled.\n- `roll_forward_current_phase_and_remove_pending_phases`: Current and\n  completed phases serve the target variation. Pending phases are\n  removed.\n- `roll_back_all_phases_and_remove_pending_phases`: Current and\n  completed phases serve the original variation. Pending phases are\n  removed.\n- `roll_back_current_phase_and_remove_pending_phases`: The current\n  phase serves the original variation, and completed phases keep\n  serving the target variation. Pending phases are removed.\n\nFor a single-phase release there are no completed or pending phases,\nso the two roll-forward values are equivalent, as are the two roll-back\nvalues.\n\nThe `current_phase` values return `400` if the release is between\nphases. Use an `all_phases` value instead. A terminal release returns\n`200` unchanged for every resolution.\n',
    default: undefined,
  },
)

export const StopEnvironmentReleaseRequestSchema = t.Object(
  {
    resolution: EnvironmentReleaseResolutionSchema,
    comment: t.Optional(
      t.String({ description: "Optional comment written to the flag's audit-log entry." }),
    ),
  },
  { example: { comment: 'comment', resolution: 'roll_forward_all_phases' } },
)

export const EnvironmentReleaseCollectionSchema = t.Object(
  {
    items: t.Array(EnvironmentReleaseSchema, { description: 'The releases on this page.' }),
    totalCount: t.Integer({
      maximum: 9007199254740991,
      description:
        'The total number of releases that match the request, before `limit` and `offset` are applied.',
    }),
    _links: t.Optional(
      t.Record(t.String(), EnvironmentReleaseLinkSchema, {
        description:
          'Links to this page (`self`), the flag (`parent`), and, where they apply, the `first`, `prev`, `next`, and `last` pages.',
      }),
    ),
  },
  {
    example: {
      _links: { key: { href: 'href', type: 'type' } },
      totalCount: 1,
      items: [
        {
          originalVariationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          _links: { key: { href: 'href', type: 'type' } },
          kind: 'progressive',
          startedAt: 7,
          originalVariationValue: '',
          cleanupBehavior: 'remove_rules_and_update_default_rule',
          environmentKey: 'environmentKey',
          targetVariationValue: '',
          createdAt: 4,
          projectKey: 'projectKey',
          statusReason: 'waiting_regression_detected',
          advancementMode: 'manual',
          endedAt: 1,
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          targetVariationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          metrics: [
            {
              metricKey: 'metricKey',
              definition: '',
              autoRollback: true,
              analysisUnit: 'analysisUnit',
              metricVersionId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            {
              metricKey: 'metricKey',
              definition: '',
              autoRollback: true,
              analysisUnit: 'analysisUnit',
              metricVersionId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
          ],
          randomizationUnit: 'randomizationUnit',
          currentPhaseIndex: 0,
          flagKey: 'flagKey',
          phases: [
            {
              metricStatuses: { key: 'ok' },
              statusReason: null,
              endedAt: 3,
              phaseIndex: 0,
              description: 'description',
              currentStepIndex: 0,
              startedAt: 9,
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              ruleId: 'ruleId',
              steps: [
                { allocation: 14658, stepIndex: 0, endedAt: 2, startedAt: 5, durationMillis: 1 },
                { allocation: 14658, stepIndex: 0, endedAt: 2, startedAt: 5, durationMillis: 1 },
              ],
              status: null,
            },
            {
              metricStatuses: { key: 'ok' },
              statusReason: null,
              endedAt: 3,
              phaseIndex: 0,
              description: 'description',
              currentStepIndex: 0,
              startedAt: 9,
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              ruleId: 'ruleId',
              steps: [
                { allocation: 14658, stepIndex: 0, endedAt: 2, startedAt: 5, durationMillis: 1 },
                { allocation: 14658, stepIndex: 0, endedAt: 2, startedAt: 5, durationMillis: 1 },
              ],
              status: null,
            },
          ],
          status: 'pending',
        },
        {
          originalVariationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          _links: { key: { href: 'href', type: 'type' } },
          kind: 'progressive',
          startedAt: 7,
          originalVariationValue: '',
          cleanupBehavior: 'remove_rules_and_update_default_rule',
          environmentKey: 'environmentKey',
          targetVariationValue: '',
          createdAt: 4,
          projectKey: 'projectKey',
          statusReason: 'waiting_regression_detected',
          advancementMode: 'manual',
          endedAt: 1,
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          targetVariationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          metrics: [
            {
              metricKey: 'metricKey',
              definition: '',
              autoRollback: true,
              analysisUnit: 'analysisUnit',
              metricVersionId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            {
              metricKey: 'metricKey',
              definition: '',
              autoRollback: true,
              analysisUnit: 'analysisUnit',
              metricVersionId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
          ],
          randomizationUnit: 'randomizationUnit',
          currentPhaseIndex: 0,
          flagKey: 'flagKey',
          phases: [
            {
              metricStatuses: { key: 'ok' },
              statusReason: null,
              endedAt: 3,
              phaseIndex: 0,
              description: 'description',
              currentStepIndex: 0,
              startedAt: 9,
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              ruleId: 'ruleId',
              steps: [
                { allocation: 14658, stepIndex: 0, endedAt: 2, startedAt: 5, durationMillis: 1 },
                { allocation: 14658, stepIndex: 0, endedAt: 2, startedAt: 5, durationMillis: 1 },
              ],
              status: null,
            },
            {
              metricStatuses: { key: 'ok' },
              statusReason: null,
              endedAt: 3,
              phaseIndex: 0,
              description: 'description',
              currentStepIndex: 0,
              startedAt: 9,
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              ruleId: 'ruleId',
              steps: [
                { allocation: 14658, stepIndex: 0, endedAt: 2, startedAt: 5, durationMillis: 1 },
                { allocation: 14658, stepIndex: 0, endedAt: 2, startedAt: 5, durationMillis: 1 },
              ],
              status: null,
            },
          ],
          status: 'pending',
        },
      ],
    },
    description: 'One page of environment releases for one flag in one environment, newest first.',
  },
)

export const EnvironmentReleasePlanStepSchema = t.Object(
  {
    _id: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        description: "The step's server-generated identifier",
        readOnly: true,
      }),
    ),
    allocation: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 100000,
      example: 50000,
      description: 'Traffic allocation in per-100k units (100000 = 100%)',
    }),
    durationMillis: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      example: 3600000,
      description: 'How long this step holds before the next one starts',
    }),
  },
  {
    example: {
      allocation: 50000,
      durationMillis: 3600000,
      _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
    },
  },
)

export const EnvironmentReleasePlanClauseSchema = t.Object(
  {
    _id: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        description: "The clause's server-generated identifier",
        readOnly: true,
      }),
    ),
    contextKind: t.Optional(
      t.String({ description: 'Context kind this clause applies to', default: 'user' }),
    ),
    attribute: t.String({
      example: 'email',
      description: 'Context attribute to match on (may be empty for segmentMatch)',
    }),
    op: t.UnionEnum(
      [
        'in',
        'endsWith',
        'startsWith',
        'matches',
        'contains',
        'lessThan',
        'lessThanOrEqual',
        'greaterThan',
        'greaterThanOrEqual',
        'before',
        'after',
        'semVerEqual',
        'semVerLessThan',
        'semVerGreaterThan',
        'segmentMatch',
      ],
      { example: 'endsWith', description: 'Clause operator', default: undefined },
    ),
    values: t.Array(t.Unknown(), {
      description:
        'Values to match against (strings, numbers, or booleans). Each string value can be at most 1,024 bytes when UTF-8 encoded, so a value with multibyte characters can be rejected even if it has fewer than 1,024 characters.',
    }),
    negate: t.Optional(t.Boolean({ description: 'Whether to negate the clause', default: false })),
  },
  {
    example: {
      op: 'endsWith',
      negate: false,
      values: ['', ''],
      contextKind: 'user',
      _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      attribute: 'email',
    },
  },
)

export const EnvironmentReleasePlanPhaseSchema = t.Object(
  {
    _id: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        description: "The phase's server-generated identifier",
        readOnly: true,
      }),
    ),
    description: t.Optional(t.String({ description: 'Human-readable description of this phase' })),
    steps: t.Array(EnvironmentReleasePlanStepSchema, {
      minItems: 1,
      description: 'Ordered allocation increments within this phase',
    }),
    clauses: t.Optional(
      t.Array(EnvironmentReleasePlanClauseSchema, {
        description:
          'Targeting clauses scoping this phase\'s audience. Each phase\'s clauses must include the randomization unit clause {"contextKind": "<randomizationUnit>", "attribute": "kind", "op": "in", "values": ["<randomizationUnit>"]}, so the release only reaches contexts with that context kind. To release to every context of the randomization unit, provide exactly that clause.',
      }),
    ),
  },
  {
    example: {
      clauses: [
        {
          op: 'endsWith',
          negate: false,
          values: ['', ''],
          contextKind: 'user',
          _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          attribute: 'email',
        },
        {
          op: 'endsWith',
          negate: false,
          values: ['', ''],
          contextKind: 'user',
          _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          attribute: 'email',
        },
      ],
      description: 'description',
      _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      steps: [
        { allocation: 50000, durationMillis: 3600000, _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' },
        { allocation: 50000, durationMillis: 3600000, _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' },
      ],
    },
  },
)

export const EnvironmentReleasePlanMetricSchema = t.Object(
  {
    isGroup: t.Boolean({
      description:
        'true if this key identifies a metric group, false if it identifies a single metric',
    }),
    autoRollback: t.Optional(
      t.Boolean({
        description:
          'Whether to automatically roll back the release if this metric/group regresses',
        default: false,
      }),
    ),
  },
  { example: { autoRollback: false, isGroup: true } },
)

export const EnvironmentReleasePlanProgressiveReleaseSchema = t.Object(
  {
    randomizationUnit: t.String({
      example: 'user',
      description: 'Context kind used to bucket contexts for allocation',
    }),
    advancementMode: t.Optional(
      t.UnionEnum(['manual', 'automatic'], {
        description:
          "Whether a release started from this plan advances to the next phase automatically once the current phase's steps complete, or waits for a user/API action",
        default: 'manual',
      }),
    ),
    cleanupBehavior: t.Optional(
      t.UnionEnum(['remove_rules_and_update_default_rule', 'leave_rules_in_place'], {
        description:
          "What happens to the flag's rules once a release started from this plan completes. Defaults to `remove_rules_and_update_default_rule`, which removes the release's targeting rules and updates the flag's default rule to serve the target variation; `leave_rules_in_place` leaves the targeting rules untouched.",
        default: 'remove_rules_and_update_default_rule',
      }),
    ),
    phases: t.Array(EnvironmentReleasePlanPhaseSchema, {
      minItems: 1,
      description: 'Ordered list of phases this release plan configures',
    }),
    metrics: t.Optional(
      t.Record(t.String(), EnvironmentReleasePlanMetricSchema, {
        description: 'Metrics/metric groups to monitor during rollout, keyed by metric/group key',
      }),
    ),
  },
  {
    example: {
      advancementMode: 'manual',
      metrics: { key: { autoRollback: false, isGroup: true } },
      randomizationUnit: 'user',
      cleanupBehavior: 'remove_rules_and_update_default_rule',
      phases: [
        {
          clauses: [
            {
              op: 'endsWith',
              negate: false,
              values: ['', ''],
              contextKind: 'user',
              _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              attribute: 'email',
            },
            {
              op: 'endsWith',
              negate: false,
              values: ['', ''],
              contextKind: 'user',
              _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              attribute: 'email',
            },
          ],
          description: 'description',
          _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          steps: [
            {
              allocation: 50000,
              durationMillis: 3600000,
              _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            {
              allocation: 50000,
              durationMillis: 3600000,
              _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
          ],
        },
        {
          clauses: [
            {
              op: 'endsWith',
              negate: false,
              values: ['', ''],
              contextKind: 'user',
              _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              attribute: 'email',
            },
            {
              op: 'endsWith',
              negate: false,
              values: ['', ''],
              contextKind: 'user',
              _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              attribute: 'email',
            },
          ],
          description: 'description',
          _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          steps: [
            {
              allocation: 50000,
              durationMillis: 3600000,
              _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            {
              allocation: 50000,
              durationMillis: 3600000,
              _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
          ],
        },
      ],
    },
  },
)

export const PostEnvironmentReleasePlanRequestSchema = t.Object(
  {
    name: t.String({
      maxLength: 256,
      example: 'Checkout flow rollout',
      description: 'Human-readable name for this release plan',
    }),
    key: t.String({
      pattern: '^[a-zA-Z0-9][._\\-a-zA-Z0-9]*$',
      minLength: 1,
      maxLength: 256,
      example: 'checkout-flow-rollout',
      description:
        "Unique key identifying this release plan within the project. Immutable once created. Unique only among active (non-deleted) plans — a soft-deleted plan's key can be reused by a new plan.",
    }),
    description: t.Optional(
      t.String({
        example: 'Standard rollout for checkout changes',
        description: "Human-readable description of this release plan's purpose",
      }),
    ),
    releaseMethod: t.Optional(
      t.Literal('progressive_release', {
        description: 'Discriminates which nested config object is required',
        default: 'progressive_release',
      }),
    ),
    progressiveRelease: EnvironmentReleasePlanProgressiveReleaseSchema,
  },
  {
    example: {
      releaseMethod: 'progressive_release',
      progressiveRelease: {
        advancementMode: 'manual',
        metrics: { key: { autoRollback: false, isGroup: true } },
        randomizationUnit: 'user',
        cleanupBehavior: 'remove_rules_and_update_default_rule',
        phases: [
          {
            clauses: [
              {
                op: 'endsWith',
                negate: false,
                values: ['', ''],
                contextKind: 'user',
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                attribute: 'email',
              },
              {
                op: 'endsWith',
                negate: false,
                values: ['', ''],
                contextKind: 'user',
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                attribute: 'email',
              },
            ],
            description: 'description',
            _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            steps: [
              {
                allocation: 50000,
                durationMillis: 3600000,
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              {
                allocation: 50000,
                durationMillis: 3600000,
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
            ],
          },
          {
            clauses: [
              {
                op: 'endsWith',
                negate: false,
                values: ['', ''],
                contextKind: 'user',
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                attribute: 'email',
              },
              {
                op: 'endsWith',
                negate: false,
                values: ['', ''],
                contextKind: 'user',
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                attribute: 'email',
              },
            ],
            description: 'description',
            _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            steps: [
              {
                allocation: 50000,
                durationMillis: 3600000,
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              {
                allocation: 50000,
                durationMillis: 3600000,
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
            ],
          },
        ],
      },
      name: 'Checkout flow rollout',
      description: 'Standard rollout for checkout changes',
      key: 'checkout-flow-rollout',
    },
  },
)

export const PutEnvironmentReleasePlanRequestSchema = t.Object(
  {
    name: t.String({
      maxLength: 256,
      example: 'Checkout flow rollout',
      description: 'Human-readable name for this release plan',
    }),
    version: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 3,
        description:
          "Optional. The plan version this request was based on, from a previous read. Plans start at version 1. When present it must match the plan's current version — on mismatch the request is rejected with 409 and no changes are applied, so a stale copy can't silently overwrite a concurrent edit. When omitted, the plan's version is not checked.",
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'Standard rollout for checkout changes',
        description: "Human-readable description of this release plan's purpose",
      }),
    ),
    releaseMethod: t.Optional(
      t.Literal('progressive_release', {
        description: 'Discriminates which nested config object is required',
        default: 'progressive_release',
      }),
    ),
    progressiveRelease: EnvironmentReleasePlanProgressiveReleaseSchema,
  },
  {
    example: {
      releaseMethod: 'progressive_release',
      progressiveRelease: {
        advancementMode: 'manual',
        metrics: { key: { autoRollback: false, isGroup: true } },
        randomizationUnit: 'user',
        cleanupBehavior: 'remove_rules_and_update_default_rule',
        phases: [
          {
            clauses: [
              {
                op: 'endsWith',
                negate: false,
                values: ['', ''],
                contextKind: 'user',
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                attribute: 'email',
              },
              {
                op: 'endsWith',
                negate: false,
                values: ['', ''],
                contextKind: 'user',
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                attribute: 'email',
              },
            ],
            description: 'description',
            _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            steps: [
              {
                allocation: 50000,
                durationMillis: 3600000,
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              {
                allocation: 50000,
                durationMillis: 3600000,
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
            ],
          },
          {
            clauses: [
              {
                op: 'endsWith',
                negate: false,
                values: ['', ''],
                contextKind: 'user',
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                attribute: 'email',
              },
              {
                op: 'endsWith',
                negate: false,
                values: ['', ''],
                contextKind: 'user',
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                attribute: 'email',
              },
            ],
            description: 'description',
            _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            steps: [
              {
                allocation: 50000,
                durationMillis: 3600000,
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              {
                allocation: 50000,
                durationMillis: 3600000,
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
            ],
          },
        ],
      },
      name: 'Checkout flow rollout',
      description: 'Standard rollout for checkout changes',
      version: 3,
    },
  },
)

export const EnvironmentReleasePlanProgressiveReleaseRepSchema = t.Object(
  {
    randomizationUnit: t.Optional(
      t.String({
        example: 'user',
        description:
          'Context kind used to bucket contexts for allocation. Required when you create or update a plan.',
      }),
    ),
    advancementMode: t.Optional(
      t.UnionEnum(['manual', 'automatic'], {
        description:
          "Whether a release started from this plan advances to the next phase automatically once the current phase's steps complete, or waits for a user/API action",
        default: undefined,
      }),
    ),
    cleanupBehavior: t.Optional(
      t.UnionEnum(['remove_rules_and_update_default_rule', 'leave_rules_in_place'], {
        description:
          "What happens to the flag's rules once a release started from this plan completes. `remove_rules_and_update_default_rule` removes the release's targeting rules and updates the flag's default rule to serve the target variation; `leave_rules_in_place` leaves the targeting rules untouched.",
        default: undefined,
      }),
    ),
    phases: t.Array(EnvironmentReleasePlanPhaseSchema, {
      minItems: 1,
      description: 'Ordered list of phases this release plan configures',
    }),
    metrics: t.Optional(
      t.Record(t.String(), EnvironmentReleasePlanMetricSchema, {
        description: 'Metrics/metric groups to monitor during rollout, keyed by metric/group key',
      }),
    ),
  },
  {
    example: {
      advancementMode: 'manual',
      metrics: { key: { autoRollback: false, isGroup: true } },
      randomizationUnit: 'user',
      cleanupBehavior: 'remove_rules_and_update_default_rule',
      phases: [
        {
          clauses: [
            {
              op: 'endsWith',
              negate: false,
              values: ['', ''],
              contextKind: 'user',
              _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              attribute: 'email',
            },
            {
              op: 'endsWith',
              negate: false,
              values: ['', ''],
              contextKind: 'user',
              _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              attribute: 'email',
            },
          ],
          description: 'description',
          _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          steps: [
            {
              allocation: 50000,
              durationMillis: 3600000,
              _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            {
              allocation: 50000,
              durationMillis: 3600000,
              _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
          ],
        },
        {
          clauses: [
            {
              op: 'endsWith',
              negate: false,
              values: ['', ''],
              contextKind: 'user',
              _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              attribute: 'email',
            },
            {
              op: 'endsWith',
              negate: false,
              values: ['', ''],
              contextKind: 'user',
              _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              attribute: 'email',
            },
          ],
          description: 'description',
          _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          steps: [
            {
              allocation: 50000,
              durationMillis: 3600000,
              _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            {
              allocation: 50000,
              durationMillis: 3600000,
              _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
          ],
        },
      ],
    },
  },
)

export const EnvironmentReleasePlanSchema = t.Object(
  {
    _id: t.String({ format: 'uuid', description: "The release plan's unique identifier" }),
    key: t.String({
      pattern: '^[a-zA-Z0-9][._\\-a-zA-Z0-9]*$',
      minLength: 1,
      maxLength: 256,
      description: 'Unique key identifying this release plan within the project',
    }),
    name: t.String({ maxLength: 256, description: 'Human-readable name for this release plan' }),
    description: t.Optional(
      t.String({ description: "Human-readable description of this release plan's purpose" }),
    ),
    environmentKey: t.String({ description: 'The environment this release plan is scoped to' }),
    releaseMethod: t.Literal('progressive_release', {
      description: 'Discriminates which nested config object is present',
    }),
    version: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: "The release plan's version, starting at 1 and incremented on every update",
    }),
    createdAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    updatedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    default: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Whether this plan is the default for its environment. At most one active plan per environment is the default. Managed via the environment's default-release-plan sub-resource, not this request body.",
        readOnly: true,
      }),
    ),
    progressiveRelease: EnvironmentReleasePlanProgressiveReleaseRepSchema,
  },
  {
    example: {
      releaseMethod: 'progressive_release',
      createdAt: 6,
      default: true,
      progressiveRelease: {
        advancementMode: 'manual',
        metrics: { key: { autoRollback: false, isGroup: true } },
        randomizationUnit: 'user',
        cleanupBehavior: 'remove_rules_and_update_default_rule',
        phases: [
          {
            clauses: [
              {
                op: 'endsWith',
                negate: false,
                values: ['', ''],
                contextKind: 'user',
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                attribute: 'email',
              },
              {
                op: 'endsWith',
                negate: false,
                values: ['', ''],
                contextKind: 'user',
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                attribute: 'email',
              },
            ],
            description: 'description',
            _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            steps: [
              {
                allocation: 50000,
                durationMillis: 3600000,
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              {
                allocation: 50000,
                durationMillis: 3600000,
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
            ],
          },
          {
            clauses: [
              {
                op: 'endsWith',
                negate: false,
                values: ['', ''],
                contextKind: 'user',
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                attribute: 'email',
              },
              {
                op: 'endsWith',
                negate: false,
                values: ['', ''],
                contextKind: 'user',
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                attribute: 'email',
              },
            ],
            description: 'description',
            _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            steps: [
              {
                allocation: 50000,
                durationMillis: 3600000,
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              {
                allocation: 50000,
                durationMillis: 3600000,
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
            ],
          },
        ],
      },
      name: 'name',
      description: 'description',
      _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      version: 0,
      key: 'key',
      environmentKey: 'environmentKey',
      updatedAt: 1,
    },
  },
)

export const PutDefaultEnvironmentReleasePlanRequestSchema = t.Object(
  {
    key: t.String({
      minLength: 1,
      maxLength: 256,
      example: 'checkout-flow-rollout',
      description: "Key of the release plan to set as the environment's default",
    }),
  },
  { example: { key: 'checkout-flow-rollout' } },
)

export const EnvironmentReleasePlansLinkSchema = t.Object(
  { href: t.Optional(t.String()), type: t.Optional(t.String()) },
  { example: { href: 'href', type: 'type' } },
)

export const EnvironmentReleasePlansPaginatedLinksSchema = t.Object(
  {
    first: t.Optional(EnvironmentReleasePlansLinkSchema),
    last: t.Optional(EnvironmentReleasePlansLinkSchema),
    next: t.Optional(EnvironmentReleasePlansLinkSchema),
    prev: t.Optional(EnvironmentReleasePlansLinkSchema),
    self: EnvironmentReleasePlansLinkSchema,
  },
  {
    example: {
      next: { href: 'href', type: 'type' },
      last: { href: 'href', type: 'type' },
      prev: { href: 'href', type: 'type' },
      self: { href: 'href', type: 'type' },
      first: { href: 'href', type: 'type' },
    },
  },
)

export const EnvironmentReleasePlansSchema = t.Object(
  {
    _links: t.Optional(EnvironmentReleasePlansPaginatedLinksSchema),
    items: t.Array(EnvironmentReleasePlanSchema, {
      description: 'One page of the listed release plans, ordered by creation time',
    }),
    totalCount: t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of release plans in the listed scope, before pagination',
    }),
  },
  {
    example: {
      _links: {
        next: { href: 'href', type: 'type' },
        last: { href: 'href', type: 'type' },
        prev: { href: 'href', type: 'type' },
        self: { href: 'href', type: 'type' },
        first: { href: 'href', type: 'type' },
      },
      totalCount: 5,
      items: [
        {
          releaseMethod: 'progressive_release',
          createdAt: 6,
          default: true,
          progressiveRelease: {
            advancementMode: 'manual',
            metrics: { key: { autoRollback: false, isGroup: true } },
            randomizationUnit: 'user',
            cleanupBehavior: 'remove_rules_and_update_default_rule',
            phases: [
              {
                clauses: [
                  {
                    op: 'endsWith',
                    negate: false,
                    values: ['', ''],
                    contextKind: 'user',
                    _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    attribute: 'email',
                  },
                  {
                    op: 'endsWith',
                    negate: false,
                    values: ['', ''],
                    contextKind: 'user',
                    _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    attribute: 'email',
                  },
                ],
                description: 'description',
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                steps: [
                  {
                    allocation: 50000,
                    durationMillis: 3600000,
                    _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                  {
                    allocation: 50000,
                    durationMillis: 3600000,
                    _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                ],
              },
              {
                clauses: [
                  {
                    op: 'endsWith',
                    negate: false,
                    values: ['', ''],
                    contextKind: 'user',
                    _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    attribute: 'email',
                  },
                  {
                    op: 'endsWith',
                    negate: false,
                    values: ['', ''],
                    contextKind: 'user',
                    _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    attribute: 'email',
                  },
                ],
                description: 'description',
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                steps: [
                  {
                    allocation: 50000,
                    durationMillis: 3600000,
                    _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                  {
                    allocation: 50000,
                    durationMillis: 3600000,
                    _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                ],
              },
            ],
          },
          name: 'name',
          description: 'description',
          _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          version: 0,
          key: 'key',
          environmentKey: 'environmentKey',
          updatedAt: 1,
        },
        {
          releaseMethod: 'progressive_release',
          createdAt: 6,
          default: true,
          progressiveRelease: {
            advancementMode: 'manual',
            metrics: { key: { autoRollback: false, isGroup: true } },
            randomizationUnit: 'user',
            cleanupBehavior: 'remove_rules_and_update_default_rule',
            phases: [
              {
                clauses: [
                  {
                    op: 'endsWith',
                    negate: false,
                    values: ['', ''],
                    contextKind: 'user',
                    _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    attribute: 'email',
                  },
                  {
                    op: 'endsWith',
                    negate: false,
                    values: ['', ''],
                    contextKind: 'user',
                    _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    attribute: 'email',
                  },
                ],
                description: 'description',
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                steps: [
                  {
                    allocation: 50000,
                    durationMillis: 3600000,
                    _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                  {
                    allocation: 50000,
                    durationMillis: 3600000,
                    _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                ],
              },
              {
                clauses: [
                  {
                    op: 'endsWith',
                    negate: false,
                    values: ['', ''],
                    contextKind: 'user',
                    _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    attribute: 'email',
                  },
                  {
                    op: 'endsWith',
                    negate: false,
                    values: ['', ''],
                    contextKind: 'user',
                    _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    attribute: 'email',
                  },
                ],
                description: 'description',
                _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                steps: [
                  {
                    allocation: 50000,
                    durationMillis: 3600000,
                    _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                  {
                    allocation: 50000,
                    durationMillis: 3600000,
                    _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                ],
              },
            ],
          },
          name: 'name',
          description: 'description',
          _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          version: 0,
          key: 'key',
          environmentKey: 'environmentKey',
          updatedAt: 1,
        },
      ],
    },
  },
)

export const FlagReleasePlansErrorSchema = t.Object(
  { message: t.String({ minLength: 1 }), code: t.String({ minLength: 1 }) },
  { example: { code: 'code', message: 'message' } },
)

export const MaintainerResponseMemberSchema = t.Object(
  {
    kind: t.Literal('member'),
    memberId: t.Optional(t.String()),
    firstName: t.Optional(t.String()),
    lastName: t.Optional(t.String()),
    email: t.Optional(t.String({ description: "The member's email, used to show their avatar." })),
  },
  {
    example: {
      firstName: 'firstName',
      lastName: 'lastName',
      kind: 'member',
      email: 'email',
      memberId: 'memberId',
    },
  },
)

export const MaintainerResponseTeamSchema = t.Object({
  kind: t.Literal('team'),
  key: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const MaintainerResponseSchema = t.Union(
  [MaintainerResponseMemberSchema, MaintainerResponseTeamSchema],
  { description: "The flag's maintainer, either a member or a team." },
)

export const ExecutionModeSchema = t.UnionEnum(['sequential', 'parallel'], {
  description:
    '`sequential` releases environments in array order. `parallel` is not accepted on create or update; it is only returned for plans and releases created with it.',
  default: 'sequential',
})

export const TriggerTypeSchema = t.UnionEnum(['flag_eval', 'webhook', 'manual', 'promotion'], {
  default: undefined,
})

export const MaintainerIdentifierMemberSchema = t.Object(
  { kind: t.Literal('member'), memberId: t.String() },
  { example: { kind: 'member', memberId: 'memberId' } },
)

export const MaintainerIdentifierTeamSchema = t.Object({
  kind: t.Literal('team'),
  teamKey: t.String(),
})

export const MaintainerIdentifierSchema = t.Union(
  [MaintainerIdentifierMemberSchema, MaintainerIdentifierTeamSchema],
  { description: 'The maintainer to assign, either a member or a team.' },
)

export const FlagReleasePlanEnvironmentSchema = t.Object(
  {
    environmentKey: t.String(),
    environmentReleasePlanKey: t.Optional(
      t.String({
        description: 'The environment release plan to run. Omitted for an immediate release.',
      }),
    ),
    isImmediate: t.Optional(t.Boolean()),
    triggerType: TriggerTypeSchema,
  },
  {
    example: {
      environmentReleasePlanKey: 'environmentReleasePlanKey',
      isImmediate: true,
      triggerType: 'flag_eval',
      environmentKey: 'environmentKey',
    },
  },
)

export const FlagReleasePlanSchema = t.Object(
  {
    key: t.String(),
    _id: t.String({ format: 'uuid' }),
    version: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    updatedAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    name: t.String(),
    description: t.Optional(t.String()),
    maintainer: t.Optional(MaintainerResponseSchema),
    executionMode: t.Optional(ExecutionModeSchema),
    applicationKeys: t.Optional(t.Array(t.String())),
    default: t.Boolean({
      description:
        "Whether this plan is the project's default. At most one active plan per project is the default.",
      default: false,
    }),
    environments: t.Array(FlagReleasePlanEnvironmentSchema),
  },
  {
    example: {
      applicationKeys: ['applicationKeys', 'applicationKeys'],
      environments: [
        {
          environmentReleasePlanKey: 'environmentReleasePlanKey',
          isImmediate: true,
          triggerType: 'flag_eval',
          environmentKey: 'environmentKey',
        },
        {
          environmentReleasePlanKey: 'environmentReleasePlanKey',
          isImmediate: true,
          triggerType: 'flag_eval',
          environmentKey: 'environmentKey',
        },
      ],
      description: 'description',
      executionMode: 'sequential',
      version: 0,
      maintainer: {
        firstName: 'firstName',
        lastName: 'lastName',
        kind: 'member',
        email: 'email',
        memberId: 'memberId',
      },
      createdAt: 6,
      default: false,
      name: 'name',
      _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      key: 'key',
      updatedAt: 1,
    },
  },
)

export const FlagReleasePlanRequestSchema = t.Object({
  name: t.String({ maxLength: 256 }),
  description: t.Optional(t.String()),
  maintainer: t.Optional(MaintainerIdentifierSchema),
  executionMode: t.Optional(ExecutionModeSchema),
  applicationKeys: t.Optional(t.Array(t.String())),
  default: t.Optional(
    t.Boolean({
      description:
        "Whether this plan is the project's default. At most one active plan per project is the default. On update, omitting it demotes the current default.",
    }),
  ),
  environments: t.Array(FlagReleasePlanEnvironmentSchema),
})

export const CreateFlagReleasePlanRequestSchema = t.Intersect(
  [
    FlagReleasePlanRequestSchema,
    t.Object({
      key: t.String({ pattern: '^[a-zA-Z0-9][._\\-a-zA-Z0-9]*$', minLength: 1, maxLength: 256 }),
    }),
  ],
  {
    example: {
      applicationKeys: ['applicationKeys', 'applicationKeys'],
      default: true,
      environments: [
        {
          environmentReleasePlanKey: 'environmentReleasePlanKey',
          isImmediate: true,
          triggerType: 'flag_eval',
          environmentKey: 'environmentKey',
        },
        {
          environmentReleasePlanKey: 'environmentReleasePlanKey',
          isImmediate: true,
          triggerType: 'flag_eval',
          environmentKey: 'environmentKey',
        },
      ],
      name: 'name',
      description: 'description',
      executionMode: 'sequential',
      maintainer: { kind: 'member', memberId: 'memberId' },
      key: 'key',
    },
  },
)

export const PutFlagReleasePlanRequestSchema = t.Intersect(
  [
    FlagReleasePlanRequestSchema,
    t.Object({
      version: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          description:
            "Optional. The plan version this request was based on, from a\nprevious read. Plans start at version 1. When present it must\nmatch the plan's current version — on mismatch the request is\nrejected with 409 and no changes are applied, so a stale copy\ncan't silently overwrite a concurrent edit. When omitted, the\nplan's version is not checked.\n",
        }),
      ),
    }),
  ],
  {
    example: {
      applicationKeys: ['applicationKeys', 'applicationKeys'],
      default: true,
      environments: [
        {
          environmentReleasePlanKey: 'environmentReleasePlanKey',
          isImmediate: true,
          triggerType: 'flag_eval',
          environmentKey: 'environmentKey',
        },
        {
          environmentReleasePlanKey: 'environmentReleasePlanKey',
          isImmediate: true,
          triggerType: 'flag_eval',
          environmentKey: 'environmentKey',
        },
      ],
      name: 'name',
      description: 'description',
      executionMode: 'sequential',
      version: 1,
      maintainer: { kind: 'member', memberId: 'memberId' },
    },
  },
)

export const FlagReleasePlansLinkSchema = t.Object(
  { href: t.Optional(t.String()), type: t.Optional(t.String()) },
  { example: { href: 'href', type: 'type' } },
)

export const FlagReleasePlansPaginatedLinksSchema = t.Object(
  {
    first: t.Optional(FlagReleasePlansLinkSchema),
    last: t.Optional(FlagReleasePlansLinkSchema),
    next: t.Optional(FlagReleasePlansLinkSchema),
    prev: t.Optional(FlagReleasePlansLinkSchema),
    self: FlagReleasePlansLinkSchema,
  },
  {
    example: {
      next: { href: 'href', type: 'type' },
      last: { href: 'href', type: 'type' },
      prev: { href: 'href', type: 'type' },
      self: { href: 'href', type: 'type' },
      first: { href: 'href', type: 'type' },
    },
  },
)

export const ListFlagReleasePlansResponseSchema = t.Object(
  {
    items: t.Array(FlagReleasePlanSchema),
    totalCount: t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of flag release plans in the project, before pagination.',
    }),
    _links: t.Optional(FlagReleasePlansPaginatedLinksSchema),
  },
  {
    example: {
      _links: {
        next: { href: 'href', type: 'type' },
        last: { href: 'href', type: 'type' },
        prev: { href: 'href', type: 'type' },
        self: { href: 'href', type: 'type' },
        first: { href: 'href', type: 'type' },
      },
      totalCount: 5,
      items: [
        {
          applicationKeys: ['applicationKeys', 'applicationKeys'],
          environments: [
            {
              environmentReleasePlanKey: 'environmentReleasePlanKey',
              isImmediate: true,
              triggerType: 'flag_eval',
              environmentKey: 'environmentKey',
            },
            {
              environmentReleasePlanKey: 'environmentReleasePlanKey',
              isImmediate: true,
              triggerType: 'flag_eval',
              environmentKey: 'environmentKey',
            },
          ],
          description: 'description',
          executionMode: 'sequential',
          version: 0,
          maintainer: {
            firstName: 'firstName',
            lastName: 'lastName',
            kind: 'member',
            email: 'email',
            memberId: 'memberId',
          },
          createdAt: 6,
          default: false,
          name: 'name',
          _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          key: 'key',
          updatedAt: 1,
        },
        {
          applicationKeys: ['applicationKeys', 'applicationKeys'],
          environments: [
            {
              environmentReleasePlanKey: 'environmentReleasePlanKey',
              isImmediate: true,
              triggerType: 'flag_eval',
              environmentKey: 'environmentKey',
            },
            {
              environmentReleasePlanKey: 'environmentReleasePlanKey',
              isImmediate: true,
              triggerType: 'flag_eval',
              environmentKey: 'environmentKey',
            },
          ],
          description: 'description',
          executionMode: 'sequential',
          version: 0,
          maintainer: {
            firstName: 'firstName',
            lastName: 'lastName',
            kind: 'member',
            email: 'email',
            memberId: 'memberId',
          },
          createdAt: 6,
          default: false,
          name: 'name',
          _id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          key: 'key',
          updatedAt: 1,
        },
      ],
    },
  },
)

export const SegmentInstructionSchema = t.Object(
  {},
  {
    description:
      'A segment semantic patch instruction, such as <code>{"kind": "addIncludedTargets", "contextKind": "user", "values": ["user-key"]}</code>. The <code>kind</code> and the other fields follow the instructions for updating a segment with a semantic patch.',
  },
)

export const PostSegmentScheduledChangeInputSchema = t.Object(
  {
    executionDate: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    comment: t.Optional(
      t.String({ description: 'Optional comment describing the scheduled change' }),
    ),
    instructions: t.Array(SegmentInstructionSchema, {
      description: 'The segment semantic patch instructions to apply on the execution date',
    }),
  },
  { example: { instructions: [null, null], executionDate: 0, comment: 'comment' } },
)

export const PatchSegmentScheduledChangeInputSchema = t.Object(
  {
    executionDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    comment: t.Optional(
      t.String({
        description:
          'The new comment describing the scheduled change. Leave out to keep the current comment, or send an empty string to clear it.',
      }),
    ),
  },
  { minProperties: 1, example: { executionDate: 0, comment: 'comment' } },
)

export const SegmentScheduledChangesLinkSchema = t.Object(
  { href: t.Optional(t.String()), type: t.Optional(t.String()) },
  { example: { href: 'href', type: 'type' } },
)

export const SegmentScheduledChangeStatusSchema = t.UnionEnum(['pending', 'inFlight', 'failed'], {
  description:
    'Where the scheduled change is in its lifecycle. `pending` means the execution date is still in the future; `inFlight` means the change is being applied; `failed` means the change could not be applied on its execution date. More values may be added, so treat an unrecognized value as a change that has not been applied yet.\n',
  default: undefined,
})

export const SegmentScheduledChangeSchema = t.Object(
  {
    _links: t.Record(t.String(), SegmentScheduledChangesLinkSchema, {
      description: 'The location and content type of related resources',
    }),
    status: SegmentScheduledChangeStatusSchema,
    _id: t.String({ description: 'The ID of this scheduled change' }),
    _creationDate: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    _maintainerId: t.Optional(
      t.String({ description: 'The ID of the member who scheduled the change' }),
    ),
    _maintainerServiceTokenId: t.Optional(
      t.String({ description: 'The ID of the service token that scheduled the change' }),
    ),
    executionDate: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    comment: t.Optional(t.String({ description: 'The comment describing the scheduled change' })),
    instructions: t.Array(SegmentInstructionSchema, {
      description: 'The segment semantic patch instructions to apply on the execution date',
    }),
  },
  {
    example: {
      instructions: [null, null],
      _maintainerId: '_maintainerId',
      _links: { key: { href: 'href', type: 'type' } },
      _maintainerServiceTokenId: '_maintainerServiceTokenId',
      executionDate: 6,
      comment: 'comment',
      _id: '_id',
      _creationDate: 0,
      status: 'pending',
    },
  },
)

export const SegmentScheduledChangesSchema = t.Object(
  {
    _links: t.Record(t.String(), SegmentScheduledChangesLinkSchema, {
      description: 'The location and content type of related resources',
    }),
    items: t.Array(SegmentScheduledChangeSchema, {
      description:
        "The segment's scheduled changes that have not been applied yet, plus any that failed to apply, soonest first",
    }),
  },
  {
    example: {
      _links: { key: { href: 'href', type: 'type' } },
      items: [
        {
          instructions: [null, null],
          _maintainerId: '_maintainerId',
          _links: { key: { href: 'href', type: 'type' } },
          _maintainerServiceTokenId: '_maintainerServiceTokenId',
          executionDate: 6,
          comment: 'comment',
          _id: '_id',
          _creationDate: 0,
          status: 'pending',
        },
        {
          instructions: [null, null],
          _maintainerId: '_maintainerId',
          _links: { key: { href: 'href', type: 'type' } },
          _maintainerServiceTokenId: '_maintainerServiceTokenId',
          executionDate: 6,
          comment: 'comment',
          _id: '_id',
          _creationDate: 0,
          status: 'pending',
        },
      ],
    },
  },
)

export const CreateIpAllowlistEntryRequestSchema = t.Object(
  {
    ipAddress: t.String({ example: '203.0.113.0/24' }),
    description: t.Optional(t.String({ example: 'Office network' })),
  },
  { example: { ipAddress: '203.0.113.0/24', description: 'Office network' } },
)

export const IpAllowlistEntryResponseSchema = t.Object(
  {
    _id: t.String({
      format: 'uuid',
      example: 'c3d4e5f6-a7b8-9012-cdef-123456789012',
      description: 'Unique identifier for the allowlist entry',
    }),
    ipAddress: t.String({ example: '203.0.113.0/24', description: 'IP address or CIDR block' }),
    description: t.Optional(t.String({ example: 'Office network' })),
    _createdByMemberId: t.Optional(t.String({ example: '507f1f77bcf86cd799439011' })),
    _createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    _updatedAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  {
    example: {
      _createdAt: 0,
      ipAddress: '203.0.113.0/24',
      description: 'Office network',
      _id: 'c3d4e5f6-a7b8-9012-cdef-123456789012',
      _updatedAt: 6,
      _createdByMemberId: '507f1f77bcf86cd799439011',
    },
  },
)

export const IPAllowlistSelfLinkSchema = t.Object(
  { self: CoreLinkSchema },
  { example: { self: { href: 'href', type: 'type' } } },
)

export const IpAllowlistResponseSchema = t.Object(
  {
    _links: t.Optional(IPAllowlistSelfLinkSchema),
    sessionAllowlistEnabled: t.Boolean({ example: true }),
    apiTokenAllowlistEnabled: t.Boolean({ example: false }),
    totalCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 42,
        description: 'The total number of entries matching the query, before pagination.',
      }),
    ),
    entries: t.Array(IpAllowlistEntryResponseSchema),
  },
  {
    example: {
      entries: [
        {
          _createdAt: 0,
          ipAddress: '203.0.113.0/24',
          description: 'Office network',
          _id: 'c3d4e5f6-a7b8-9012-cdef-123456789012',
          _updatedAt: 6,
          _createdByMemberId: '507f1f77bcf86cd799439011',
        },
        {
          _createdAt: 0,
          ipAddress: '203.0.113.0/24',
          description: 'Office network',
          _id: 'c3d4e5f6-a7b8-9012-cdef-123456789012',
          _updatedAt: 6,
          _createdByMemberId: '507f1f77bcf86cd799439011',
        },
      ],
      apiTokenAllowlistEnabled: false,
      _links: { self: { href: 'href', type: 'type' } },
      sessionAllowlistEnabled: true,
      totalCount: 42,
    },
  },
)

export const PatchIpAllowlistConfigRequestSchema = t.Object(
  {
    sessionAllowlistEnabled: t.Optional(
      t.Boolean({ description: 'Enable or disable session allowlist' }),
    ),
    apiTokenAllowlistEnabled: t.Optional(
      t.Boolean({ description: 'Enable or disable API token allowlist' }),
    ),
  },
  { additionalProperties: false },
)

export const PatchIpAllowlistEntryRequestSchema = t.Object({
  description: t.String({ example: 'Updated description' }),
})

export const ViewResourceSummarySchema = t.Object(
  {
    flagCount: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of flags associated with the view.',
    }),
    segmentCount: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of segments associated with the view.',
    }),
  },
  { example: { flagCount: 5, segmentCount: 2 } },
)

export const ViewSummarySchema = t.Object(
  {
    _links: t.Optional(ParentAndSelfLinksSchema),
    key: t.String({ description: 'The key of the view.' }),
    name: t.String({ description: 'The human-readable name of the view.' }),
    resourceSummary: ViewResourceSummarySchema,
  },
  {
    example: {
      _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
      resourceSummary: { flagCount: 5, segmentCount: 2 },
      name: 'name',
      key: 'key',
    },
  },
)

export const SdkKeyKindSchema = t.UnionEnum(['sdk', 'mobile'], {
  description: 'The kind of SDK key. Can be either "sdk" (server-side) or "mobile" (mobile).',
  default: undefined,
})

export const SdkKeySchema = t.Object(
  {
    _links: t.Optional(ParentAndSelfLinksSchema),
    kind: SdkKeyKindSchema,
    key: t.String({
      description:
        'The user-defined identifying key of the SDK key. This is used solely to identify an SDK key and is distinct from the value field, which is the actual SDK key value.',
    }),
    name: t.String({ description: 'The human-readable name of the SDK key.' }),
    description: t.Optional(t.String({ description: 'The optional description of the SDK key.' })),
    expiry: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    value: t.String({
      description: 'The string value of the SDK key. Use this when configuring your SDK.',
    }),
    isDefault: t.Boolean({
      description:
        'Indicates if this SDK key is the system-defined default for the environment. There may also be an expiring default SDK key for the environment (not possible with mobile keys).',
    }),
    _createdByMemberId: t.Optional(
      t.String({
        description: 'The ID of the member who created the SDK key. This field is immutable.',
      }),
    ),
    _createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    _updatedAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    _version: t.Integer({
      maximum: 9007199254740991,
      description: 'The auto-incremented version number of the SDK key.',
    }),
  },
  {
    example: {
      isDefault: true,
      _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
      kind: 'sdk',
      _createdAt: 6,
      name: 'name',
      description: 'description',
      expiry: 0,
      value: 'value',
      _updatedAt: 1,
      _version: 5,
      key: 'key',
      _createdByMemberId: '_createdByMemberId',
    },
  },
)

export const SdkKeyForPutSdkKeyViewsSchema = t.Intersect(
  [
    SdkKeySchema,
    t.Object({
      viewSummaries: t.Optional(
        t.Array(ViewSummarySchema, {
          description: 'Summaries of views associated with the SDK key.',
        }),
      ),
    }),
  ],
  {
    example: {
      _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
      kind: 'sdk',
      description: 'description',
      _createdByMemberId: '_createdByMemberId',
      isDefault: true,
      viewSummaries: [
        {
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          resourceSummary: { flagCount: 5, segmentCount: 2 },
          name: 'name',
          key: 'key',
        },
        {
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          resourceSummary: { flagCount: 5, segmentCount: 2 },
          name: 'name',
          key: 'key',
        },
      ],
      _createdAt: 6,
      name: 'name',
      expiry: 0,
      value: 'value',
      _updatedAt: 1,
      _version: 5,
      key: 'key',
    },
  },
)

export const SdkKeysEnvironmentSummarySchema = t.Object(
  {
    _links: t.Record(t.String(), LinkSchema, {
      example: {
        self: {
          href: '/api/v2/projects/my-project/environments/my-environment',
          type: 'application/json',
        },
      },
      description: 'The location and content type of related resources',
    }),
    key: t.String({
      example: 'environment-key-123abc',
      description: 'A project-unique key for the environment',
    }),
    name: t.String({
      example: 'My Environment',
      description: 'A human-friendly name for the environment',
    }),
    color: t.String({
      example: 'F5A623',
      description: 'The color used to indicate this environment in the UI',
    }),
  },
  {
    example: {
      color: 'F5A623',
      _links: {
        self: {
          href: '/api/v2/projects/my-project/environments/my-environment',
          type: 'application/json',
        },
      },
      name: 'My Environment',
      key: 'environment-key-123abc',
    },
  },
)

export const SdkKeyListItemSchema = t.Intersect(
  [
    SdkKeySchema,
    t.Object({
      environmentSummary: t.Optional(SdkKeysEnvironmentSummarySchema),
      viewSummaries: t.Optional(
        t.Array(ViewSummarySchema, {
          description: 'Summaries of views associated with the SDK key.',
        }),
      ),
    }),
  ],
  {
    example: {
      _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
      kind: 'sdk',
      description: 'description',
      environmentSummary: {
        color: 'F5A623',
        _links: {
          self: {
            href: '/api/v2/projects/my-project/environments/my-environment',
            type: 'application/json',
          },
        },
        name: 'My Environment',
        key: 'environment-key-123abc',
      },
      _createdByMemberId: '_createdByMemberId',
      isDefault: true,
      viewSummaries: [
        {
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          resourceSummary: { flagCount: 5, segmentCount: 2 },
          name: 'name',
          key: 'key',
        },
        {
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          resourceSummary: { flagCount: 5, segmentCount: 2 },
          name: 'name',
          key: 'key',
        },
      ],
      _createdAt: 6,
      name: 'name',
      expiry: 0,
      value: 'value',
      _updatedAt: 1,
      _version: 5,
      key: 'key',
    },
  },
)

export const SdkKeysSelfLinkSchema = t.Object(
  { self: CoreLinkSchema },
  { example: { self: { href: 'href', type: 'type' } } },
)

export const SdkKeysSchema = t.Object(
  {
    _links: t.Optional(SdkKeysSelfLinkSchema),
    items: t.Array(SdkKeyListItemSchema),
    totalCount: t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of SDK keys matching the query, before pagination.',
    }),
  },
  {
    example: {
      _links: { self: { href: 'href', type: 'type' } },
      totalCount: 7,
      items: [
        {
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          kind: 'sdk',
          description: 'description',
          environmentSummary: {
            color: 'F5A623',
            _links: {
              self: {
                href: '/api/v2/projects/my-project/environments/my-environment',
                type: 'application/json',
              },
            },
            name: 'My Environment',
            key: 'environment-key-123abc',
          },
          _createdByMemberId: '_createdByMemberId',
          isDefault: true,
          viewSummaries: [
            {
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              resourceSummary: { flagCount: 5, segmentCount: 2 },
              name: 'name',
              key: 'key',
            },
            {
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              resourceSummary: { flagCount: 5, segmentCount: 2 },
              name: 'name',
              key: 'key',
            },
          ],
          _createdAt: 6,
          name: 'name',
          expiry: 0,
          value: 'value',
          _updatedAt: 1,
          _version: 5,
          key: 'key',
        },
        {
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          kind: 'sdk',
          description: 'description',
          environmentSummary: {
            color: 'F5A623',
            _links: {
              self: {
                href: '/api/v2/projects/my-project/environments/my-environment',
                type: 'application/json',
              },
            },
            name: 'My Environment',
            key: 'environment-key-123abc',
          },
          _createdByMemberId: '_createdByMemberId',
          isDefault: true,
          viewSummaries: [
            {
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              resourceSummary: { flagCount: 5, segmentCount: 2 },
              name: 'name',
              key: 'key',
            },
            {
              _links: {
                parent: { href: 'href', type: 'type' },
                self: { href: 'href', type: 'type' },
              },
              resourceSummary: { flagCount: 5, segmentCount: 2 },
              name: 'name',
              key: 'key',
            },
          ],
          _createdAt: 6,
          name: 'name',
          expiry: 0,
          value: 'value',
          _updatedAt: 1,
          _version: 5,
          key: 'key',
        },
      ],
    },
  },
)

export const SdkKeysForGetSdkKeysSchema = t.Object(
  {
    _links: t.Optional(SdkKeysSelfLinkSchema),
    items: t.Array(SdkKeySchema),
    totalCount: t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of SDK keys matching the query, before pagination.',
    }),
  },
  {
    example: {
      _links: { self: { href: 'href', type: 'type' } },
      totalCount: 5,
      items: [
        {
          isDefault: true,
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          kind: 'sdk',
          _createdAt: 6,
          name: 'name',
          description: 'description',
          expiry: 0,
          value: 'value',
          _updatedAt: 1,
          _version: 5,
          key: 'key',
          _createdByMemberId: '_createdByMemberId',
        },
        {
          isDefault: true,
          _links: { parent: { href: 'href', type: 'type' }, self: { href: 'href', type: 'type' } },
          kind: 'sdk',
          _createdAt: 6,
          name: 'name',
          description: 'description',
          expiry: 0,
          value: 'value',
          _updatedAt: 1,
          _version: 5,
          key: 'key',
          _createdByMemberId: '_createdByMemberId',
        },
      ],
    },
  },
)

export const SdkKeyPostSchema = t.Object(
  {
    kind: t.Optional(
      t.UnionEnum(['sdk', 'mobile'], {
        description:
          'The kind of SDK key. Can be either "sdk" (server-side) or "mobile" (mobile). Defaults to "sdk" when not explicitly defined.',
        default: 'sdk',
      }),
    ),
    key: t.String({ description: 'The user-defined key of the SDK key.' }),
    name: t.String({ description: 'The human-readable name of the SDK key.' }),
    description: t.Optional(t.String({ description: 'The optional description of the SDK key.' })),
    expiry: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    viewKeys: t.Optional(
      t.Array(t.String(), { description: 'List of view keys to associate with the SDK key.' }),
    ),
  },
  {
    example: {
      kind: 'sdk',
      name: 'name',
      description: 'description',
      viewKeys: ['viewKeys', 'viewKeys'],
      expiry: 0,
      key: 'key',
    },
  },
)

export const SdkKeyPatchSchema = t.Object(
  {
    name: t.Optional(
      t.String({ description: '(Optional)The human-readable name of the SDK key.' }),
    ),
    description: t.Optional(
      t.String({ description: '(Optional) The description of the SDK key.' }),
    ),
    expiry: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { example: { name: 'name', description: 'description', expiry: 0 } },
)

export const SdkKeyViewsPutSchema = t.Object(
  {
    viewKeys: t.Array(t.String(), {
      description:
        'The complete target list of view keys to associate with this SDK key. An empty array removes all views from the SDK key.',
    }),
  },
  { example: { viewKeys: ['viewKeys', 'viewKeys'] } },
)

export const ObservabilityAlertSourceSchema = t.Object(
  { type: t.Literal('observabilityAlert'), alertId: t.Integer({ maximum: 9007199254740991 }) },
  { example: { alertId: 0, type: 'observabilityAlert' } },
)

export const AdaptiveTriggerSourceSchema = ObservabilityAlertSourceSchema

export const ExperimentationLinkSchema = t.Object(
  { href: t.Optional(t.String()), type: t.Optional(t.String()) },
  { example: { href: 'href', type: 'type' } },
)

export const AdaptiveTriggersPaginatedLinksSchema = t.Object(
  {
    first: t.Optional(ExperimentationLinkSchema),
    last: t.Optional(ExperimentationLinkSchema),
    next: t.Optional(ExperimentationLinkSchema),
    prev: t.Optional(ExperimentationLinkSchema),
    self: ExperimentationLinkSchema,
  },
  {
    example: {
      next: { href: 'href', type: 'type' },
      last: { href: 'href', type: 'type' },
      prev: { href: 'href', type: 'type' },
      self: { href: 'href', type: 'type' },
      first: { href: 'href', type: 'type' },
    },
  },
)

export const AdaptiveTriggerResourceKindSchema = t.UnionEnum(['flag', 'ai-config'], {
  default: undefined,
})

export const AdaptiveTriggerInstructionSchema = t.Object(
  {
    kind: t.UnionEnum(['updateFallthroughVariationOrRollout', 'updateRuleVariationOrRollout'], {
      default: undefined,
    }),
    variationId: t.String({ format: 'uuid' }),
    ruleId: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'The targeting rule this adaptive trigger acts on. Required for updateRuleVariationOrRollout instructions.',
      }),
    ),
  },
  {
    example: {
      variationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      kind: 'updateFallthroughVariationOrRollout',
      ruleId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
    },
  },
)

export const AdaptiveTriggerTaskSchema = t.Object(
  { instructions: t.Array(AdaptiveTriggerInstructionSchema, { minItems: 1 }) },
  {
    example: {
      instructions: [
        {
          variationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          kind: 'updateFallthroughVariationOrRollout',
          ruleId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        },
        {
          variationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          kind: 'updateFallthroughVariationOrRollout',
          ruleId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        },
      ],
    },
  },
)

export const AdaptiveTriggerSchema = t.Object(
  {
    id: t.String({ format: 'uuid' }),
    name: t.String(),
    resourceKind: AdaptiveTriggerResourceKindSchema,
    resourceKey: t.String(),
    enabled: t.Boolean(),
    triggerSource: ObservabilityAlertSourceSchema,
    task: AdaptiveTriggerTaskSchema,
    createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    updatedAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  {
    example: {
      resourceKind: 'flag',
      createdAt: 6,
      task: {
        instructions: [
          {
            variationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            kind: 'updateFallthroughVariationOrRollout',
            ruleId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          {
            variationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            kind: 'updateFallthroughVariationOrRollout',
            ruleId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
        ],
      },
      resourceKey: 'resourceKey',
      name: 'name',
      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      triggerSource: { alertId: 0, type: 'observabilityAlert' },
      enabled: true,
      updatedAt: 1,
    },
  },
)

export const AdaptiveTriggersSchema = t.Object(
  {
    _links: t.Optional(AdaptiveTriggersPaginatedLinksSchema),
    items: t.Array(AdaptiveTriggerSchema),
    totalCount: t.Integer({ maximum: 9007199254740991 }),
  },
  {
    example: {
      _links: {
        next: { href: 'href', type: 'type' },
        last: { href: 'href', type: 'type' },
        prev: { href: 'href', type: 'type' },
        self: { href: 'href', type: 'type' },
        first: { href: 'href', type: 'type' },
      },
      totalCount: 5,
      items: [
        {
          resourceKind: 'flag',
          createdAt: 6,
          task: {
            instructions: [
              {
                variationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                kind: 'updateFallthroughVariationOrRollout',
                ruleId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              {
                variationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                kind: 'updateFallthroughVariationOrRollout',
                ruleId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
            ],
          },
          resourceKey: 'resourceKey',
          name: 'name',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          triggerSource: { alertId: 0, type: 'observabilityAlert' },
          enabled: true,
          updatedAt: 1,
        },
        {
          resourceKind: 'flag',
          createdAt: 6,
          task: {
            instructions: [
              {
                variationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                kind: 'updateFallthroughVariationOrRollout',
                ruleId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              {
                variationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                kind: 'updateFallthroughVariationOrRollout',
                ruleId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
            ],
          },
          resourceKey: 'resourceKey',
          name: 'name',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          triggerSource: { alertId: 0, type: 'observabilityAlert' },
          enabled: true,
          updatedAt: 1,
        },
      ],
    },
  },
)

export const CreateAdaptiveTriggerRequestSchema = t.Object(
  {
    name: t.String(),
    resourceKind: AdaptiveTriggerResourceKindSchema,
    resourceKey: t.String(),
    triggerSource: ObservabilityAlertSourceSchema,
    task: AdaptiveTriggerTaskSchema,
  },
  {
    example: {
      resourceKind: 'flag',
      task: {
        instructions: [
          {
            variationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            kind: 'updateFallthroughVariationOrRollout',
            ruleId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          {
            variationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            kind: 'updateFallthroughVariationOrRollout',
            ruleId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
        ],
      },
      resourceKey: 'resourceKey',
      name: 'name',
      triggerSource: { alertId: 0, type: 'observabilityAlert' },
    },
  },
)

export const UpdateAdaptiveTriggerRequestSchema = t.Object(
  { name: t.Optional(t.String()), task: t.Optional(AdaptiveTriggerTaskSchema) },
  {
    minProperties: 1,
    example: {
      task: {
        instructions: [
          {
            variationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            kind: 'updateFallthroughVariationOrRollout',
            ruleId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          {
            variationId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            kind: 'updateFallthroughVariationOrRollout',
            ruleId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
        ],
      },
      name: 'name',
    },
  },
)

export const DeploymentStatusSchema = t.String()

export const DeploymentKindSchema = t.String()

export const FlagReferenceRepSchema = t.Object({
  projectKey: t.String({ example: 'default', description: 'The project key' }),
  flagKey: t.String({ example: 'enable-new-payment-structure', description: 'The flag key' }),
  referencesAdded: t.Integer({
    maximum: 9007199254740991,
    example: 2,
    description: 'The number of references added',
  }),
  referencesRemoved: t.Integer({
    maximum: 9007199254740991,
    example: 5,
    description: 'The number of references removed',
  }),
})

export const FlagReferenceCollectionRepSchema = t.Object({
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 25,
    description: 'The total number of flag references',
  }),
  items: t.Array(FlagReferenceRepSchema, { description: 'A list of flag references' }),
})

export const PullRequestLeadTimeRepSchema = t.Object({
  codingDurationMs: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1000000,
    description: 'The coding duration in milliseconds',
  }),
  reviewDurationMs: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 500000,
      description: 'The review duration in milliseconds',
    }),
  ),
  maxWaitDurationMs: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 100000,
      description: 'The max wait duration between merge time and deploy start time in milliseconds',
    }),
  ),
  avgWaitDurationMs: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 100000,
      description:
        'The average wait duration between merge time and deploy start time in milliseconds',
    }),
  ),
  maxDeployDurationMs: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 100000,
      description: 'The max deploy duration in milliseconds',
    }),
  ),
  avgDeployDurationMs: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 100000,
      description: 'The average deploy duration in milliseconds',
    }),
  ),
  maxTotalLeadTimeMs: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1600000,
      description: 'The max total lead time in milliseconds',
    }),
  ),
  avgTotalLeadTimeMs: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1600000,
      description: 'The average total lead time in milliseconds',
    }),
  ),
})

export const LeadTimeStagesRepSchema = t.Object({
  codingDurationMs: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1000000,
    description: 'The coding duration in milliseconds',
  }),
  reviewDurationMs: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 500000,
      description: 'The review duration in milliseconds',
    }),
  ),
  waitDurationMs: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 100000,
      description: 'The wait duration between merge time and deploy start time in milliseconds',
    }),
  ),
  deployDurationMs: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 100000,
      description: 'The deploy duration in milliseconds',
    }),
  ),
  totalLeadTimeMs: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1600000,
      description: 'The total lead time in milliseconds',
    }),
  ),
})

const PullRequestRepModule = t.Module({
  PullRequestRep: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
      description: 'The pull request internal ID',
    }),
    externalId: t.String({ example: '1234', description: 'The pull request number' }),
    title: t.String({
      example: 'Enable new payment structure',
      description: 'The pull request title',
    }),
    status: t.String({ example: 'merged', description: 'The pull request status' }),
    author: t.String({ example: 'jane.doe', description: 'The pull request author' }),
    createTime: UnixMillisSchema,
    mergeTime: t.Optional(UnixMillisSchema),
    mergeCommitKey: t.Optional(
      t.String({ example: 'a90a8a2', description: 'The pull request merge commit key' }),
    ),
    baseCommitKey: t.String({
      example: 'a90a8a2',
      description: 'The pull request base commit key',
    }),
    headCommitKey: t.String({
      example: 'a90a8a2',
      description: 'The pull request head commit key',
    }),
    filesChanged: t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'The number of files changed',
    }),
    linesAdded: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The number of lines added',
    }),
    linesDeleted: t.Integer({
      maximum: 9007199254740991,
      example: 50,
      description: 'The number of lines deleted',
    }),
    url: t.String({
      example: 'https://github.com/launchdarkly/LaunchDarkly-Docs/pull/406',
      description: 'The pull request URL',
    }),
    deployments: t.Optional(t.Ref('DeploymentCollectionRep')),
    flagReferences: t.Optional(FlagReferenceCollectionRepSchema),
    leadTime: t.Optional(PullRequestLeadTimeRepSchema),
  }),
  PullRequestCollectionRep: t.Object({
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 25,
      description: 'The total number of pull requests',
    }),
    items: t.Array(t.Ref('PullRequestRep'), { description: 'A list of pull requests' }),
    _links: t.Optional(
      t.Record(t.String(), LinkSchema, {
        example: {
          next: {
            href: '/api/v2/engineering-insights/pull-requests?after=a4290006-1fd1-4ca5-acf7-9f31fac61cf5',
            type: 'application/json',
          },
          self: { href: '/api/v2/engineering-insights/pull-requests', type: 'application/json' },
        },
        description: 'The location and content type of related resources',
      }),
    ),
  }),
  DeploymentRep: t.Object({
    id: t.String({
      format: 'uuid',
      example: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
      description: 'The deployment ID',
    }),
    applicationKey: t.String({ example: 'billing-service', description: 'The application key' }),
    applicationVersion: t.String({ example: 'a90a8a2', description: 'The application version' }),
    startedAt: UnixMillisSchema,
    endedAt: t.Optional(UnixMillisSchema),
    durationMs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 10996000,
        description: 'The duration of the deployment in milliseconds',
      }),
    ),
    status: DeploymentStatusSchema,
    kind: DeploymentKindSchema,
    active: t.Boolean({ example: true, description: 'Whether the deployment is active' }),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        example: { buildNumber: '1234' },
        description: 'The metadata associated with the deployment',
      }),
    ),
    archived: t.Boolean({ example: false, description: 'Whether the deployment is archived' }),
    environmentKey: t.String({ example: 'production', description: 'The environment key' }),
    numberOfContributors: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The number of contributors',
    }),
    numberOfPullRequests: t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'The number of pull requests',
    }),
    linesAdded: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 100,
      description: 'The number of lines added',
    }),
    linesDeleted: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 50,
      description: 'The number of lines deleted',
    }),
    leadTime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 20237000,
      description: 'The total lead time from first commit to deployment end in milliseconds',
    }),
    pullRequests: t.Optional(t.Ref('PullRequestCollectionRep')),
    flagReferences: t.Optional(FlagReferenceCollectionRepSchema),
    leadTimeStages: t.Optional(LeadTimeStagesRepSchema),
  }),
  DeploymentCollectionRep: t.Object({
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 25,
      description: 'The total number of deployments',
    }),
    items: t.Array(t.Ref('DeploymentRep'), { description: 'A list of deployments' }),
    _links: t.Optional(
      t.Record(t.String(), LinkSchema, {
        example: {
          next: {
            href: '/api/v2/engineering-insights/deployments?after=a4290006-1fd1-4ca5-acf7-9f31fac61cf5',
            type: 'application/json',
          },
          self: { href: '/api/v2/engineering-insights/deployments', type: 'application/json' },
        },
        description: 'The location and content type of related resources',
      }),
    ),
  }),
})

export const PullRequestRepSchema = PullRequestRepModule.Import('PullRequestRep')

export const PullRequestCollectionRepSchema = PullRequestRepModule.Import(
  'PullRequestCollectionRep',
)

export const DeploymentRepSchema = PullRequestRepModule.Import('DeploymentRep')

export const DeploymentCollectionRepSchema = PullRequestRepModule.Import('DeploymentCollectionRep')

export const VariationEvalSummarySchema = t.Object({
  value: t.Optional(t.Unknown()),
  before: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1000,
      description: 'The number of evaluations in the ten minutes before the flag event',
    }),
  ),
  after: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 500,
      description: 'The number of evaluations in the ten minutes after the flag event',
    }),
  ),
})

export const EvaluationsSummarySchema = t.Object({
  variations: t.Optional(
    t.Array(VariationEvalSummarySchema, { description: 'A list of variation evaluations' }),
  ),
})

export const EventTypeSchema = t.String()

export const FailureReasonRepSchema = t.Object({
  attribute: t.String({
    example: 'projectKey',
    description: 'The attribute that failed validation',
  }),
  reason: t.String({
    example: 'must be present',
    description: 'The reason the attribute failed validation',
  }),
})

export const FlagEventMemberRepSchema = t.Object({
  id: t.String({ example: '65baa44ecc4b5bce113bb4f7', description: 'The member ID' }),
  email: t.String({ example: 'test@launchdarkly.com', description: 'The member email' }),
  firstName: t.String({ description: 'The member first name' }),
  lastName: t.String({ description: 'The member last name' }),
})

export const ImpactReasonSchema = t.String()

export const FlagEventImpactRepSchema = t.Object({
  size: t.Optional(
    t.UnionEnum(['none', 'small', 'medium', 'large'], {
      example: 'medium',
      description:
        'The size of the flag event impact. Sizes are defined as: none (0%), small (0-20%), medium (20-80%), large (>80%)',
      default: undefined,
    }),
  ),
  percentage: t.Optional(
    t.Number({ example: 50, description: 'The percentage of the flag event impact' }),
  ),
  reason: t.Optional(ImpactReasonSchema),
  evaluationsSummary: t.Optional(EvaluationsSummarySchema),
})

export const IterationStatusSchema = t.String()

export const FlagEventExperimentIterationSchema = t.Object({
  id: t.String({ example: '65baa44ecc4b5bce113bb4f7', description: 'The experiment iteration ID' }),
  status: IterationStatusSchema,
  startedAt: UnixMillisSchema,
  endedAt: t.Optional(UnixMillisSchema),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
})

export const FlagEventExperimentSchema = t.Object({
  key: t.String({ example: 'experiment-1', description: 'The experiment key' }),
  name: t.String({ example: 'Experiment 1', description: 'The experiment name' }),
  iteration: FlagEventExperimentIterationSchema,
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
})

export const FlagEventExperimentCollectionSchema = t.Object({
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'The total number of experiments',
  }),
  items: t.Array(FlagEventExperimentSchema, { description: 'A list of experiments' }),
})

export const FlagEventRepSchema = t.Object({
  id: t.String({
    format: 'uuid',
    example: 'e3b2b0e0-9e9b-4c9a-8e9a-0e0e0e0e0e0e',
    description: 'The flag event ID',
  }),
  projectId: t.String({ example: '65baa44ecc4b5bce113bb4f7', description: 'The project ID' }),
  projectKey: t.String({ example: 'default', description: 'The project key' }),
  environmentId: t.Optional(
    t.String({ example: '65baa44ecc4b5bce113bb4f7', description: 'The environment ID' }),
  ),
  environmentKey: t.Optional(
    t.String({ example: 'production', description: 'The environment key' }),
  ),
  flagKey: t.String({ example: 'enable-new-payment-method', description: 'The flag key' }),
  eventType: EventTypeSchema,
  eventTime: UnixMillisSchema,
  description: t.String({
    example: 'Targeting rule enabled',
    description: 'The event description',
  }),
  auditLogEntryId: t.Optional(
    t.String({
      example: 'e3b2b0e0-9e9b-4c9a-8e9a-0e0e0e0e0e0e',
      description: 'The audit log entry ID',
    }),
  ),
  member: t.Optional(FlagEventMemberRepSchema),
  actions: t.Optional(t.Array(t.String(), { description: 'The resource actions' })),
  impact: FlagEventImpactRepSchema,
  experiments: t.Optional(FlagEventExperimentCollectionSchema),
})

export const FlagEventCollectionRepSchema = t.Object({
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1200,
    description: 'The total number of flag events',
  }),
  items: t.Array(FlagEventRepSchema, { description: 'A list of flag events' }),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      example: {
        next: {
          href: '/api/v2/engineering-insights/flag-events?after=a4290006-1fd1-4ca5-acf7-9f31fac61cf5',
          type: 'application/json',
        },
        self: { href: '/api/v2/engineering-insights/flag-events', type: 'application/json' },
      },
      description: 'The location and content type of related resources',
    }),
  ),
})

export const InsightsMetricScoreIndicatorSchema = t.String()

export const InsightsMetricIndicatorRangeSchema = t.Object({
  min: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description: 'The minimum value for the indicator range',
  }),
  max: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The maximum value for the indicator range',
  }),
})

export const InsightsMetricScoreSchema = t.Recursive((Self) =>
  t.Object({
    score: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The score for the metric',
    }),
    aggregateOf: t.Optional(
      t.Array(t.String(), {
        example: ['deploymentFrequency', 'leadTime'],
        description: 'The keys of the metrics that were aggregated to calculate this score',
      }),
    ),
    diffVsLastPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    indicator: InsightsMetricScoreIndicatorSchema,
    indicatorRange: InsightsMetricIndicatorRangeSchema,
    lastPeriod: t.Optional(Self),
  }),
)

export const InsightGroupScoresSchema = t.Object({
  overall: InsightsMetricScoreSchema,
  deploymentFrequency: InsightsMetricScoreSchema,
  deploymentFailureRate: InsightsMetricScoreSchema,
  leadTime: InsightsMetricScoreSchema,
  impactSize: InsightsMetricScoreSchema,
  experimentationCoverage: InsightsMetricScoreSchema,
  flagHealth: InsightsMetricScoreSchema,
  velocity: InsightsMetricScoreSchema,
  risk: InsightsMetricScoreSchema,
  efficiency: InsightsMetricScoreSchema,
  creationRatio: t.Optional(InsightsMetricScoreSchema),
})

export const InsightPeriodSchema = t.Object({
  startTime: UnixMillisSchema,
  endTime: UnixMillisSchema,
})

export const InsightGroupCollectionScoreMetadataSchema = t.Object({
  period: InsightPeriodSchema,
  lastPeriod: InsightPeriodSchema,
})

export const InsightGroupSchema = t.Object({
  environment: t.Optional(EnvironmentSchema),
  scores: t.Optional(InsightGroupScoresSchema),
  scoreMetadata: t.Optional(InsightGroupCollectionScoreMetadataSchema),
  key: t.String({ example: 'default-production-all-apps', description: 'The insight group key' }),
  name: t.String({ example: 'Production - All Apps', description: 'The insight group name' }),
  projectKey: t.String({ example: 'default', description: 'The project key' }),
  environmentKey: t.String({ example: 'production', description: 'The environment key' }),
  applicationKeys: t.Optional(
    t.Array(t.String(), {
      example: ['billing-service', 'inventory-service'],
      description: 'The application keys',
    }),
  ),
  createdAt: UnixMillisSchema,
})

export const InsightGroupsCountByIndicatorSchema = t.Object({
  excellent: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'The number of insight groups with an excellent indicator',
  }),
  good: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'The number of insight groups with a good indicator',
  }),
  fair: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'The number of insight groups with a fair indicator',
  }),
  needsAttention: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'The number of insight groups with a needs attention indicator',
  }),
  notCalculated: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'The number of insight groups with a not calculated indicator',
  }),
  unknown: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'The number of insight groups with an unknown indicator',
  }),
  total: t.Integer({
    maximum: 9007199254740991,
    example: 6,
    description: 'The total number of insight groups',
  }),
})

export const InsightGroupCollectionMetadataSchema = t.Object({
  countByIndicator: InsightGroupsCountByIndicatorSchema,
})

export const InsightGroupCollectionSchema = t.Object({
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 15,
    description: 'The total number of insight groups',
  }),
  items: t.Array(InsightGroupSchema, { description: 'A list of insight groups' }),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
  metadata: t.Optional(InsightGroupCollectionMetadataSchema),
  scoreMetadata: t.Optional(InsightGroupCollectionScoreMetadataSchema),
})

export const InsightScoresSchema = t.Object({
  period: InsightPeriodSchema,
  lastPeriod: InsightPeriodSchema,
  scores: InsightGroupScoresSchema,
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
})

export const InsightsChartMetadataCustomValuesSchema = t.Record(t.String(), t.Unknown())

export const InsightsMetricTierDefinitionSchema = t.Object({
  indicator: t.String({ example: 'excellent', description: 'Metric indicator tier' }),
  description: t.String({
    example: 'at least 1 per day',
    description: 'Metric indicator description',
  }),
})

export const InsightsChartMetricSchema = t.Object({
  indicator: t.String({ example: 'excellent', description: 'Metric indicator tier' }),
  value: t.Number({ example: 5, description: 'Metric value' }),
  unit: t.String({ example: 'count', description: 'Metric unit' }),
  modifier: t.String({ example: 'per day', description: 'Metric modifier' }),
  tiers: t.Array(InsightsMetricTierDefinitionSchema, { description: 'Metric indicator tiers' }),
})

export const InsightsChartMetricsSchema = t.Record(t.String(), InsightsChartMetricSchema)

export const InsightsChartSeriesMetadataAxisSchema = t.Object({
  unit: t.String({ example: 'count', description: 'Unit of the axis' }),
})

export const InsightsChartMetadataSchema = t.Object({
  summary: InsightsChartMetadataCustomValuesSchema,
  name: t.Optional(t.String({ example: 'deploymentFrequency', description: 'Name of the chart' })),
  metrics: t.Optional(InsightsChartMetricsSchema),
  xAxis: InsightsChartSeriesMetadataAxisSchema,
  yAxis: InsightsChartSeriesMetadataAxisSchema,
})

export const InsightsChartBoundsSchema = t.Object({
  name: t.String({ example: 'equal', description: 'Name of the bound' }),
  value: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 100,
    description: 'Value of the bound',
  }),
})

export const InsightsChartSeriesMetadataSchema = t.Object({
  name: t.String({ description: 'Name of the series' }),
  count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Aggregate count of the series values',
    }),
  ),
  bounds: t.Optional(
    t.Array(InsightsChartBoundsSchema, { description: 'Bounds for the series data' }),
  ),
})

export const InsightsChartSeriesDataPointSchema = t.Object({
  x: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1617225600000,
    description: 'X-axis value',
  }),
  y: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 100,
    description: 'Y-axis value',
  }),
  values: t.Optional(
    t.Record(t.String(), t.Unknown(), { description: 'Additional values for the data point' }),
  ),
})

export const InsightsChartSeriesSchema = t.Object({
  metadata: InsightsChartSeriesMetadataSchema,
  data: t.Array(InsightsChartSeriesDataPointSchema, { description: 'Data points for the series' }),
})

export const InsightsChartSchema = t.Object({
  metadata: InsightsChartMetadataSchema,
  series: t.Array(InsightsChartSeriesSchema, { description: 'Series data for the chart' }),
})

export const ProjectSummaryCollectionSchema = t.Object({
  totalCount: t.Integer({ maximum: 9007199254740991 }),
  items: t.Array(ProjectSummarySchema),
  _links: t.Optional(t.Record(t.String(), LinkSchema)),
})

export const InsightsRepositorySchema = t.Object({
  _id: t.String({
    format: 'uuid',
    example: '5f9a9b1a-5b9a-4b9a-9a9a-9a9a9a9a9a9a',
    description: 'The repository ID',
  }),
  version: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'The repository version',
  }),
  key: t.String({ example: 'launchdarkly/LaunchDarkly-Docs', description: 'The repository key' }),
  type: t.String({ example: 'github', description: 'The repository type' }),
  url: t.String({
    example: 'https://github.com/launchdarkly/LaunchDarkly-Docs',
    description: 'The repository URL',
  }),
  mainBranch: t.String({ example: 'main', description: 'The repository main branch' }),
  projects: t.Optional(ProjectSummaryCollectionSchema),
})

export const InsightsRepositoryCollectionSchema = t.Object({
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of repositories',
  }),
  items: t.Array(InsightsRepositorySchema, { description: 'List of repositories' }),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
})

export const InsightsRepositoryProjectSchema = t.Object({
  repositoryKey: t.String({
    example: 'launchdarkly/LaunchDarkly-Docs',
    description: 'The repository key',
  }),
  projectKey: t.String({ example: 'default', description: 'The project key' }),
})

export const InsightsRepositoryProjectCollectionSchema = t.Object({
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of repository project associations',
  }),
  items: t.Array(InsightsRepositoryProjectSchema, {
    description: 'List of repository project associations',
  }),
  _links: t.Optional(
    t.Record(t.String(), LinkSchema, {
      description: 'The location and content type of related resources',
    }),
  ),
})

export const InsightsRepositoryProjectMappingsSchema = t.Object({
  mappings: t.Array(InsightsRepositoryProjectSchema),
})

export const PostDeploymentEventInputSchema = t.Object({
  projectKey: t.String({ example: 'default', description: 'The project key' }),
  environmentKey: t.String({ example: 'production', description: 'The environment key' }),
  applicationKey: t.String({
    example: 'billing-service',
    description:
      'The application key. This defines the granularity at which you want to view your insights metrics. Typically it is the name of one of the GitHub repositories that you use in this project.<br/><br/>LaunchDarkly automatically creates a new application each time you send a unique application key.',
  }),
  applicationName: t.Optional(
    t.String({
      example: 'Billing Service',
      description: 'The application name. This defines how the application is displayed',
    }),
  ),
  applicationKind: t.Optional(
    t.UnionEnum(['server', 'browser', 'mobile'], {
      example: 'server',
      description: 'The kind of application. Default: <code>server</code>',
      default: undefined,
    }),
  ),
  version: t.String({
    example: 'a90a8a2',
    description:
      'The application version. You can set the application version to any string that includes only letters, numbers, periods (<code>.</code>), hyphens (<code>-</code>), or underscores (<code>_</code>).<br/><br/>We recommend setting the application version to at least the first seven characters of the SHA or to the tag of the GitHub commit for this deployment.',
  }),
  versionName: t.Optional(
    t.String({
      example: 'v1.0.0',
      description: 'The version name. This defines how the version is displayed',
    }),
  ),
  eventType: t.UnionEnum(['started', 'failed', 'finished', 'custom'], {
    example: 'started',
    description: 'The event type',
    default: undefined,
  }),
  eventTime: t.Optional(UnixMillisSchema),
  eventMetadata: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      example: { buildSystemVersion: 'v1.2.3' },
      description: 'A JSON object containing metadata about the event',
    }),
  ),
  deploymentMetadata: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      example: { buildNumber: '1234' },
      description: 'A JSON object containing metadata about the deployment',
    }),
  ),
})

export const PostInsightGroupParamsSchema = t.Object({
  name: t.String({
    example: 'Production - All Apps',
    description: 'The name of the insight group',
  }),
  key: t.String({
    example: 'default-production-all-apps',
    description: 'The key of the insight group',
  }),
  projectKey: t.String({
    example: 'default',
    description: 'The projectKey to be associated with the insight group',
  }),
  environmentKey: t.String({
    example: 'production',
    description: 'The environmentKey to be associated with the insight group',
  }),
  applicationKeys: t.Optional(
    t.Array(t.String(), {
      example: ['billing-service', 'inventory-service'],
      description:
        'The application keys to associate with the insight group. If not provided, the insight group will include data from all applications.',
    }),
  ),
})

export const ValidationFailedErrorRepSchema = t.Object({
  code: t.String({ example: 'invalid_request', description: 'Specific error code encountered' }),
  message: t.String({ example: 'validation failed', description: 'Description of the error' }),
  errors: t.Array(FailureReasonRepSchema, { description: 'List of validation errors' }),
})
