import { t } from 'elysia'

export const LensAliasSchema = t.String({
  minLength: 1,
  maxLength: 128,
  description:
    '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
})

export const ValidationExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ShareIdSchema = t.String({
  pattern: '[0-9a-f]{32}',
  description: 'The ID associated with the workload share.',
})

export const CreateLensShareOutputSchema = t.Object({ ShareId: t.Optional(ShareIdSchema) })

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const LensArnSchema = t.String()

export const LensVersionSchema = t.String({ minLength: 1, maxLength: 32 })

export const CreateLensVersionOutputSchema = t.Object({
  LensArn: t.Optional(t.Intersect([LensArnSchema, t.Unknown()])),
  LensVersion: t.Optional(t.Intersect([LensVersionSchema, t.Unknown()])),
})

export const WorkloadIdSchema = t.String({
  pattern: '[0-9a-f]{32}',
  description:
    'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
})

export const MilestoneNumberSchema = t.Integer({
  minimum: 1,
  maximum: 100,
  description:
    '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
})

export const CreateMilestoneOutputSchema = t.Object(
  { WorkloadId: t.Optional(WorkloadIdSchema), MilestoneNumber: t.Optional(MilestoneNumberSchema) },
  { description: 'Output of a create milestone call.' },
)

export const WorkloadArnSchema = t.String({ description: 'The ARN for the workload.' })

export const CreateWorkloadOutputSchema = t.Object(
  { WorkloadId: t.Optional(WorkloadIdSchema), WorkloadArn: t.Optional(WorkloadArnSchema) },
  { description: 'Output of a create workload call.' },
)

export const AwsAccountIdSchema = t.String({
  pattern: '[0-9]{12}',
  description: 'An Amazon Web Services account ID.',
})

export const AwsRegionSchema = t.String({
  maxLength: 100,
  description:
    'An Amazon Web Services Region, for example, <code>us-west-2</code> or <code>ap-northeast-1</code>.',
})

export const WorkloadNonAwsRegionSchema = t.String({ minLength: 3, maxLength: 25 })

export const PillarIdSchema = t.String({
  minLength: 1,
  maxLength: 64,
  description:
    '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
})

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TrustedAdvisorIntegrationStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const ApplicationArnSchema = t.String({
  pattern:
    'arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:/applications/[a-z0-9]+',
  maxLength: 2084,
})

export const CreateWorkloadShareOutputSchema = t.Object(
  { WorkloadId: t.Optional(WorkloadIdSchema), ShareId: t.Optional(ShareIdSchema) },
  { description: 'Input for Create Workload Share' },
)

export const LensJSONSchema = t.String({ minLength: 2, maxLength: 500000 })

export const ExportLensOutputSchema = t.Object({
  LensJSON: t.Optional(t.Intersect([LensJSONSchema, t.Unknown()])),
})

export const QuestionIdSchema = t.String({
  minLength: 1,
  maxLength: 128,
  description: 'The ID of the question.',
})

export const QuestionTitleSchema = t.String({
  minLength: 1,
  maxLength: 512,
  description: 'The title of the question.',
})

export const QuestionDescriptionSchema = t.String({
  minLength: 1,
  maxLength: 1024,
  description: 'The description of the question.',
})

export const ImprovementPlanUrlSchema = t.String({
  minLength: 1,
  maxLength: 2048,
  description:
    '<p>The improvement plan URL for a question in an Amazon Web Services official lenses.</p> <p>This value is only available if the question has been answered.</p> <p>This value does not apply to custom lenses.</p>',
})

export const HelpfulResourceUrlSchema = t.String({
  minLength: 1,
  maxLength: 2048,
  description:
    '<p>The helpful resource URL.</p> <p>For Amazon Web Services official lenses, this is the helpful resource URL for a question or choice.</p> <p>For custom lenses, this is the helpful resource URL for a question and is only provided if <code>HelpfulResourceDisplayText</code> was specified for the question.</p>',
})

export const DisplayTextSchema = t.String({ minLength: 1, maxLength: 64 })

export const ChoiceIdSchema = t.String({
  minLength: 1,
  maxLength: 64,
  description: 'The ID of a choice.',
})

export const ChoiceTitleSchema = t.String({
  minLength: 1,
  maxLength: 512,
  description: 'The title of a choice.',
})

export const ChoiceDescriptionSchema = t.String({
  minLength: 1,
  maxLength: 1024,
  description: 'The description of a choice.',
})

export const ChoiceContentDisplayTextSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ChoiceContentUrlSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ChoiceContentSchema = t.Object(
  {
    DisplayText: t.Optional(t.Intersect([ChoiceContentDisplayTextSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([ChoiceContentUrlSchema, t.Unknown()])),
  },
  { description: 'The choice content.' },
)

export const AdditionalResourceTypeSchema = t.UnionEnum(['HELPFUL_RESOURCE', 'IMPROVEMENT_PLAN'], {
  default: undefined,
})

export const UrlsSchema = t.Array(ChoiceContentSchema)

export const AdditionalResourcesSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([AdditionalResourceTypeSchema, t.Unknown()])),
    Content: t.Optional(t.Intersect([UrlsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The choice level additional resources for a custom lens.</p> <p>This field does not apply to Amazon Web Services official lenses.</p>',
  },
)

export const AdditionalResourcesListSchema = t.Array(AdditionalResourcesSchema)

export const ChoiceSchema = t.Object(
  {
    ChoiceId: t.Optional(ChoiceIdSchema),
    Title: t.Optional(ChoiceTitleSchema),
    Description: t.Optional(ChoiceDescriptionSchema),
    HelpfulResource: t.Optional(t.Intersect([ChoiceContentSchema, t.Unknown()])),
    ImprovementPlan: t.Optional(t.Intersect([ChoiceContentSchema, t.Unknown()])),
    AdditionalResources: t.Optional(t.Intersect([AdditionalResourcesListSchema, t.Unknown()])),
  },
  { description: 'A choice available to answer question.' },
)

export const ChoicesSchema = t.Array(ChoiceSchema, {
  description: 'List of choices available for a question.',
})

export const SelectedChoicesSchema = t.Array(ChoiceIdSchema, {
  description:
    '<p>List of selected choice IDs in a question answer.</p> <p>The values entered replace the previously selected choices.</p>',
})

export const ChoiceStatusSchema = t.UnionEnum(['SELECTED', 'NOT_APPLICABLE', 'UNSELECTED'], {
  default: undefined,
})

export const ChoiceReasonSchema = t.UnionEnum(
  ['OUT_OF_SCOPE', 'BUSINESS_PRIORITIES', 'ARCHITECTURE_CONSTRAINTS', 'OTHER', 'NONE'],
  { default: undefined },
)

export const ChoiceNotesSchema = t.String({ maxLength: 250 })

export const ChoiceAnswerSchema = t.Object(
  {
    ChoiceId: t.Optional(ChoiceIdSchema),
    Status: t.Optional(t.Intersect([ChoiceStatusSchema, t.Unknown()])),
    Reason: t.Optional(t.Intersect([ChoiceReasonSchema, t.Unknown()])),
    Notes: t.Optional(t.Intersect([ChoiceNotesSchema, t.Unknown()])),
  },
  { description: 'A choice that has been answered on a question in your workload.' },
)

export const ChoiceAnswersSchema = t.Array(ChoiceAnswerSchema)

export const IsApplicableSchema = t.Boolean({
  description: 'Defines whether this question is applicable to a lens review.',
})

export const RiskSchema = t.UnionEnum(['UNANSWERED', 'HIGH', 'MEDIUM', 'NONE', 'NOT_APPLICABLE'], {
  description: 'The risk for a given workload, lens review, pillar, or question.',
  default: undefined,
})

export const NotesSchema = t.String({
  maxLength: 2084,
  description: 'The notes associated with the workload.',
})

export const AnswerReasonSchema = t.UnionEnum(
  ['OUT_OF_SCOPE', 'BUSINESS_PRIORITIES', 'ARCHITECTURE_CONSTRAINTS', 'OTHER', 'NONE'],
  { default: undefined },
)

export const AnswerSchema = t.Object(
  {
    QuestionId: t.Optional(QuestionIdSchema),
    PillarId: t.Optional(PillarIdSchema),
    QuestionTitle: t.Optional(QuestionTitleSchema),
    QuestionDescription: t.Optional(QuestionDescriptionSchema),
    ImprovementPlanUrl: t.Optional(ImprovementPlanUrlSchema),
    HelpfulResourceUrl: t.Optional(HelpfulResourceUrlSchema),
    HelpfulResourceDisplayText: t.Optional(t.Intersect([DisplayTextSchema, t.Unknown()])),
    Choices: t.Optional(ChoicesSchema),
    SelectedChoices: t.Optional(SelectedChoicesSchema),
    ChoiceAnswers: t.Optional(t.Intersect([ChoiceAnswersSchema, t.Unknown()])),
    IsApplicable: t.Optional(IsApplicableSchema),
    Risk: t.Optional(RiskSchema),
    Notes: t.Optional(NotesSchema),
    Reason: t.Optional(t.Intersect([AnswerReasonSchema, t.Unknown()])),
  },
  { description: 'An answer of the question.' },
)

export const GetAnswerOutputSchema = t.Object(
  {
    WorkloadId: t.Optional(WorkloadIdSchema),
    MilestoneNumber: t.Optional(MilestoneNumberSchema),
    LensAlias: t.Optional(LensAliasSchema),
    LensArn: t.Optional(t.Intersect([LensArnSchema, t.Unknown()])),
    Answer: t.Optional(AnswerSchema),
  },
  { description: 'Output of a get answer call.' },
)

export const MetricTypeSchema = t.Literal('WORKLOAD')

export const CountSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  description: 'A non-negative integer that denotes how many.',
})

export const RiskCountsSchema = t.Record(t.String(), CountSchema, {
  description: 'A map from risk names to the count of how many questions have that rating.',
})

export const WorkloadNameSchema = t.String({
  minLength: 3,
  maxLength: 100,
  description:
    '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
})

export const TimestampSchema = t.Date({ description: 'The date and time recorded.' })

export const BestPracticeSchema = t.Object(
  { ChoiceId: t.Optional(ChoiceIdSchema), ChoiceTitle: t.Optional(ChoiceTitleSchema) },
  {
    description:
      'A best practice, or question choice, that has been identified as a risk in this question.',
  },
)

export const BestPracticesSchema = t.Array(BestPracticeSchema)

export const QuestionMetricSchema = t.Object(
  {
    QuestionId: t.Optional(QuestionIdSchema),
    Risk: t.Optional(RiskSchema),
    BestPractices: t.Optional(t.Intersect([BestPracticesSchema, t.Unknown()])),
  },
  { description: 'A metric for a particular question in the pillar. ' },
)

export const QuestionMetricsSchema = t.Array(QuestionMetricSchema)

export const PillarMetricSchema = t.Object(
  {
    PillarId: t.Optional(PillarIdSchema),
    RiskCounts: t.Optional(RiskCountsSchema),
    Questions: t.Optional(t.Intersect([QuestionMetricsSchema, t.Unknown()])),
  },
  { description: 'A metric for a particular pillar in a lens.' },
)

export const PillarMetricsSchema = t.Array(PillarMetricSchema)

export const LensMetricSchema = t.Object(
  {
    LensArn: t.Optional(t.Intersect([LensArnSchema, t.Unknown()])),
    Pillars: t.Optional(t.Intersect([PillarMetricsSchema, t.Unknown()])),
    RiskCounts: t.Optional(RiskCountsSchema),
  },
  { description: 'A metric for a particular lens in a workload.' },
)

export const LensMetricsSchema = t.Array(LensMetricSchema)

export const LensesAppliedCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ConsolidatedReportMetricSchema = t.Object(
  {
    MetricType: t.Optional(t.Intersect([MetricTypeSchema, t.Unknown()])),
    RiskCounts: t.Optional(RiskCountsSchema),
    WorkloadId: t.Optional(WorkloadIdSchema),
    WorkloadName: t.Optional(WorkloadNameSchema),
    WorkloadArn: t.Optional(WorkloadArnSchema),
    UpdatedAt: t.Optional(TimestampSchema),
    Lenses: t.Optional(t.Intersect([LensMetricsSchema, t.Unknown()])),
    LensesAppliedCount: t.Optional(t.Intersect([LensesAppliedCountSchema, t.Unknown()])),
  },
  { description: 'A metric that contributes to the consolidated report.' },
)

export const ConsolidatedReportMetricsSchema = t.Array(ConsolidatedReportMetricSchema)

export const NextTokenSchema = t.String({
  description: 'The token to use to retrieve the next set of results.',
})

export const Base64StringSchema = t.String({
  description:
    '<p>The Base64-encoded string representation of a lens review report.</p> <p>This data can be used to create a PDF file.</p> <p>Only returned by <a>GetConsolidatedReport</a> when <code>PDF</code> format is requested.</p>',
})

export const GetConsolidatedReportOutputSchema = t.Object({
  Metrics: t.Optional(t.Intersect([ConsolidatedReportMetricsSchema, t.Unknown()])),
  NextToken: t.Optional(NextTokenSchema),
  Base64String: t.Optional(Base64StringSchema),
})

export const LensNameSchema = t.String({
  minLength: 1,
  maxLength: 128,
  description: 'The full name of the lens.',
})

export const LensDescriptionSchema = t.String({
  minLength: 1,
  maxLength: 1024,
  description: 'The description of the lens.',
})

export const LensOwnerSchema = t.String()

export const ShareInvitationIdSchema = t.String({ pattern: '[0-9a-f]{32}' })

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const LensSchema = t.Object(
  {
    LensArn: t.Optional(t.Intersect([LensArnSchema, t.Unknown()])),
    LensVersion: t.Optional(t.Intersect([LensVersionSchema, t.Unknown()])),
    Name: t.Optional(LensNameSchema),
    Description: t.Optional(LensDescriptionSchema),
    Owner: t.Optional(t.Intersect([LensOwnerSchema, t.Unknown()])),
    ShareInvitationId: t.Optional(t.Intersect([ShareInvitationIdSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'A lens return object.' },
)

export const GetLensOutputSchema = t.Object({
  Lens: t.Optional(t.Intersect([LensSchema, t.Unknown()])),
})

export const LensStatusSchema = t.UnionEnum(
  ['CURRENT', 'NOT_CURRENT', 'DEPRECATED', 'DELETED', 'UNSHARED'],
  { default: undefined },
)

export const PillarNameSchema = t.String({
  minLength: 1,
  maxLength: 128,
  description: 'The name of the pillar.',
})

export const PillarReviewSummarySchema = t.Object(
  {
    PillarId: t.Optional(PillarIdSchema),
    PillarName: t.Optional(PillarNameSchema),
    Notes: t.Optional(NotesSchema),
    RiskCounts: t.Optional(RiskCountsSchema),
  },
  { description: 'A pillar review summary of a lens review.' },
)

export const PillarReviewSummariesSchema = t.Array(PillarReviewSummarySchema, {
  description: 'List of pillar review summaries of lens review in a workload.',
})

export const LensReviewSchema = t.Object(
  {
    LensAlias: t.Optional(LensAliasSchema),
    LensArn: t.Optional(t.Intersect([LensArnSchema, t.Unknown()])),
    LensVersion: t.Optional(t.Intersect([LensVersionSchema, t.Unknown()])),
    LensName: t.Optional(LensNameSchema),
    LensStatus: t.Optional(t.Intersect([LensStatusSchema, t.Unknown()])),
    PillarReviewSummaries: t.Optional(PillarReviewSummariesSchema),
    UpdatedAt: t.Optional(TimestampSchema),
    Notes: t.Optional(NotesSchema),
    RiskCounts: t.Optional(RiskCountsSchema),
    NextToken: t.Optional(NextTokenSchema),
  },
  { description: 'A lens review of a question.' },
)

export const GetLensReviewOutputSchema = t.Object(
  {
    WorkloadId: t.Optional(WorkloadIdSchema),
    MilestoneNumber: t.Optional(MilestoneNumberSchema),
    LensReview: t.Optional(LensReviewSchema),
  },
  { description: 'Output of a get lens review call.' },
)

export const LensReviewReportSchema = t.Object(
  {
    LensAlias: t.Optional(LensAliasSchema),
    LensArn: t.Optional(t.Intersect([LensArnSchema, t.Unknown()])),
    Base64String: t.Optional(Base64StringSchema),
  },
  { description: 'A report of a lens review.' },
)

export const GetLensReviewReportOutputSchema = t.Object(
  {
    WorkloadId: t.Optional(WorkloadIdSchema),
    MilestoneNumber: t.Optional(MilestoneNumberSchema),
    LensReviewReport: t.Optional(LensReviewReportSchema),
  },
  { description: 'Output of a get lens review report call.' },
)

export const DifferenceStatusSchema = t.UnionEnum(['UPDATED', 'NEW', 'DELETED'], {
  default: undefined,
})

export const QuestionDifferenceSchema = t.Object(
  {
    QuestionId: t.Optional(QuestionIdSchema),
    QuestionTitle: t.Optional(QuestionTitleSchema),
    DifferenceStatus: t.Optional(t.Intersect([DifferenceStatusSchema, t.Unknown()])),
  },
  { description: 'A question difference return object.' },
)

export const QuestionDifferencesSchema = t.Array(QuestionDifferenceSchema)

export const PillarDifferenceSchema = t.Object(
  {
    PillarId: t.Optional(PillarIdSchema),
    PillarName: t.Optional(PillarNameSchema),
    DifferenceStatus: t.Optional(t.Intersect([DifferenceStatusSchema, t.Unknown()])),
    QuestionDifferences: t.Optional(t.Intersect([QuestionDifferencesSchema, t.Unknown()])),
  },
  { description: 'A pillar difference return object.' },
)

export const PillarDifferencesSchema = t.Array(PillarDifferenceSchema)

export const VersionDifferencesSchema = t.Object(
  { PillarDifferences: t.Optional(t.Intersect([PillarDifferencesSchema, t.Unknown()])) },
  { description: 'The differences between the base and latest versions of the lens.' },
)

export const GetLensVersionDifferenceOutputSchema = t.Object({
  LensAlias: t.Optional(LensAliasSchema),
  LensArn: t.Optional(t.Intersect([LensArnSchema, t.Unknown()])),
  BaseLensVersion: t.Optional(t.Intersect([LensVersionSchema, t.Unknown()])),
  TargetLensVersion: t.Optional(t.Intersect([LensVersionSchema, t.Unknown()])),
  LatestLensVersion: t.Optional(t.Intersect([LensVersionSchema, t.Unknown()])),
  VersionDifferences: t.Optional(VersionDifferencesSchema),
})

export const MilestoneNameSchema = t.String({
  minLength: 3,
  maxLength: 100,
  description:
    '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
})

export const WorkloadDescriptionSchema = t.String({
  minLength: 3,
  maxLength: 250,
  description: 'The description for the workload.',
})

export const WorkloadEnvironmentSchema = t.UnionEnum(['PRODUCTION', 'PREPRODUCTION'], {
  description: 'The environment for the workload.',
  default: undefined,
})

export const WorkloadAccountIdsSchema = t.Array(AwsAccountIdSchema, {
  maxItems: 100,
  description: 'The list of Amazon Web Services account IDs associated with the workload.',
})

export const WorkloadAwsRegionsSchema = t.Array(AwsRegionSchema, {
  maxItems: 50,
  description:
    'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
})

export const WorkloadNonAwsRegionsSchema = t.Array(WorkloadNonAwsRegionSchema, {
  maxItems: 5,
  description: ' The list of non-Amazon Web Services Regions associated with the workload.',
})

export const WorkloadArchitecturalDesignSchema = t.String({
  pattern: '^(|(https?|ftp):\\/\\/[^\\s/$.?#].[^\\s]*)$',
  maxLength: 2048,
  description: 'The URL of the architectural design for the workload.',
})

export const WorkloadReviewOwnerSchema = t.String({
  minLength: 3,
  maxLength: 255,
  description:
    'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
})

export const IsReviewOwnerUpdateAcknowledgedSchema = t.Boolean()

export const WorkloadIndustryTypeSchema = t.String({
  maxLength: 100,
  description:
    '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
})

export const WorkloadIndustrySchema = t.String({
  maxLength: 100,
  description: 'The industry for the workload.',
})

export const WorkloadImprovementStatusSchema = t.UnionEnum(
  ['NOT_APPLICABLE', 'NOT_STARTED', 'IN_PROGRESS', 'COMPLETE', 'RISK_ACKNOWLEDGED'],
  { description: 'The improvement status for a workload.', default: undefined },
)

export const WorkloadPillarPrioritiesSchema = t.Array(PillarIdSchema, {
  description:
    'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
})

export const WorkloadLensesSchema = t.Array(LensAliasSchema, {
  description:
    'The list of lenses associated with the workload. Each lens is identified by its <a>LensSummary$LensAlias</a>.',
})

export const WorkloadDiscoveryConfigSchema = t.Object(
  {
    TrustedAdvisorIntegrationStatus: t.Optional(
      t.Intersect([TrustedAdvisorIntegrationStatusSchema, t.Unknown()]),
    ),
  },
  { description: 'Discovery configuration associated to the workload.' },
)

export const WorkloadApplicationsSchema = t.Array(ApplicationArnSchema, { maxItems: 1 })

export const WorkloadSchema = t.Object(
  {
    WorkloadId: t.Optional(WorkloadIdSchema),
    WorkloadArn: t.Optional(WorkloadArnSchema),
    WorkloadName: t.Optional(WorkloadNameSchema),
    Description: t.Optional(WorkloadDescriptionSchema),
    Environment: t.Optional(WorkloadEnvironmentSchema),
    UpdatedAt: t.Optional(TimestampSchema),
    AccountIds: t.Optional(WorkloadAccountIdsSchema),
    AwsRegions: t.Optional(WorkloadAwsRegionsSchema),
    NonAwsRegions: t.Optional(WorkloadNonAwsRegionsSchema),
    ArchitecturalDesign: t.Optional(WorkloadArchitecturalDesignSchema),
    ReviewOwner: t.Optional(WorkloadReviewOwnerSchema),
    ReviewRestrictionDate: t.Optional(TimestampSchema),
    IsReviewOwnerUpdateAcknowledged: t.Optional(
      t.Intersect([IsReviewOwnerUpdateAcknowledgedSchema, t.Unknown()]),
    ),
    IndustryType: t.Optional(WorkloadIndustryTypeSchema),
    Industry: t.Optional(WorkloadIndustrySchema),
    Notes: t.Optional(NotesSchema),
    ImprovementStatus: t.Optional(WorkloadImprovementStatusSchema),
    RiskCounts: t.Optional(RiskCountsSchema),
    PillarPriorities: t.Optional(WorkloadPillarPrioritiesSchema),
    Lenses: t.Optional(WorkloadLensesSchema),
    Owner: t.Optional(AwsAccountIdSchema),
    ShareInvitationId: t.Optional(t.Intersect([ShareInvitationIdSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    DiscoveryConfig: t.Optional(t.Intersect([WorkloadDiscoveryConfigSchema, t.Unknown()])),
    Applications: t.Optional(t.Intersect([WorkloadApplicationsSchema, t.Unknown()])),
  },
  { description: 'A workload return object.' },
)

export const MilestoneSchema = t.Object(
  {
    MilestoneNumber: t.Optional(MilestoneNumberSchema),
    MilestoneName: t.Optional(MilestoneNameSchema),
    RecordedAt: t.Optional(TimestampSchema),
    Workload: t.Optional(WorkloadSchema),
  },
  { description: 'A milestone return object.' },
)

export const GetMilestoneOutputSchema = t.Object(
  { WorkloadId: t.Optional(WorkloadIdSchema), Milestone: t.Optional(MilestoneSchema) },
  { description: 'Output of a get milestone call.' },
)

export const GetWorkloadOutputSchema = t.Object(
  { Workload: t.Optional(WorkloadSchema) },
  { description: 'Output of a get workload call.' },
)

export const ImportLensStatusSchema = t.UnionEnum(['IN_PROGRESS', 'COMPLETE', 'ERROR'], {
  default: undefined,
})

export const ImportLensOutputSchema = t.Object({
  LensArn: t.Optional(t.Intersect([LensArnSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([ImportLensStatusSchema, t.Unknown()])),
})

export const ChoiceAnswerSummarySchema = t.Object(
  {
    ChoiceId: t.Optional(ChoiceIdSchema),
    Status: t.Optional(t.Intersect([ChoiceStatusSchema, t.Unknown()])),
    Reason: t.Optional(t.Intersect([ChoiceReasonSchema, t.Unknown()])),
  },
  { description: 'A choice summary that has been answered on a question in your workload.' },
)

export const ChoiceAnswerSummariesSchema = t.Array(ChoiceAnswerSummarySchema)

export const AnswerSummarySchema = t.Object(
  {
    QuestionId: t.Optional(QuestionIdSchema),
    PillarId: t.Optional(PillarIdSchema),
    QuestionTitle: t.Optional(QuestionTitleSchema),
    Choices: t.Optional(ChoicesSchema),
    SelectedChoices: t.Optional(SelectedChoicesSchema),
    ChoiceAnswerSummaries: t.Optional(t.Intersect([ChoiceAnswerSummariesSchema, t.Unknown()])),
    IsApplicable: t.Optional(IsApplicableSchema),
    Risk: t.Optional(RiskSchema),
    Reason: t.Optional(t.Intersect([AnswerReasonSchema, t.Unknown()])),
  },
  { description: 'An answer summary of a lens review in a workload.' },
)

export const AnswerSummariesSchema = t.Array(AnswerSummarySchema, {
  description: 'List of answer summaries of lens review in a workload.',
})

export const ListAnswersOutputSchema = t.Object(
  {
    WorkloadId: t.Optional(WorkloadIdSchema),
    MilestoneNumber: t.Optional(MilestoneNumberSchema),
    LensAlias: t.Optional(LensAliasSchema),
    LensArn: t.Optional(t.Intersect([LensArnSchema, t.Unknown()])),
    AnswerSummaries: t.Optional(AnswerSummariesSchema),
    NextToken: t.Optional(NextTokenSchema),
  },
  { description: 'Output of a list answers call.' },
)

export const CheckIdSchema = t.String()

export const CheckNameSchema = t.String()

export const CheckDescriptionSchema = t.String()

export const CheckProviderSchema = t.Literal('TRUSTED_ADVISOR')

export const CheckStatusSchema = t.UnionEnum(
  ['OKAY', 'WARNING', 'ERROR', 'NOT_AVAILABLE', 'FETCH_FAILED'],
  { default: undefined },
)

export const FlaggedResourcesSchema = t.Integer({ minimum: 1, maximum: 9999 })

export const CheckFailureReasonSchema = t.UnionEnum(
  ['ASSUME_ROLE_ERROR', 'ACCESS_DENIED', 'UNKNOWN_ERROR', 'PREMIUM_SUPPORT_REQUIRED'],
  { default: undefined },
)

export const CheckDetailSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([CheckIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([CheckNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([CheckDescriptionSchema, t.Unknown()])),
    Provider: t.Optional(t.Intersect([CheckProviderSchema, t.Unknown()])),
    LensArn: t.Optional(t.Intersect([LensArnSchema, t.Unknown()])),
    PillarId: t.Optional(PillarIdSchema),
    QuestionId: t.Optional(QuestionIdSchema),
    ChoiceId: t.Optional(ChoiceIdSchema),
    Status: t.Optional(t.Intersect([CheckStatusSchema, t.Unknown()])),
    AccountId: t.Optional(AwsAccountIdSchema),
    FlaggedResources: t.Optional(t.Intersect([FlaggedResourcesSchema, t.Unknown()])),
    Reason: t.Optional(t.Intersect([CheckFailureReasonSchema, t.Unknown()])),
    UpdatedAt: t.Optional(TimestampSchema),
  },
  {
    description:
      'Account details for a Well-Architected best practice in relation to Trusted Advisor checks.',
  },
)

export const CheckDetailsSchema = t.Array(CheckDetailSchema)

export const ListCheckDetailsOutputSchema = t.Object({
  CheckDetails: t.Optional(t.Intersect([CheckDetailsSchema, t.Unknown()])),
  NextToken: t.Optional(NextTokenSchema),
})

export const CheckStatusCountSchema = t.Integer({ minimum: 1, maximum: 101 })

export const AccountSummarySchema = t.Record(t.String(), CheckStatusCountSchema, {
  description:
    'Account summary for a Well-Architected best practice in relation to Trusted Advisor checks.',
})

export const CheckSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([CheckIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([CheckNameSchema, t.Unknown()])),
    Provider: t.Optional(t.Intersect([CheckProviderSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([CheckDescriptionSchema, t.Unknown()])),
    UpdatedAt: t.Optional(TimestampSchema),
    LensArn: t.Optional(t.Intersect([LensArnSchema, t.Unknown()])),
    PillarId: t.Optional(PillarIdSchema),
    QuestionId: t.Optional(QuestionIdSchema),
    ChoiceId: t.Optional(ChoiceIdSchema),
    Status: t.Optional(t.Intersect([CheckStatusSchema, t.Unknown()])),
    AccountSummary: t.Optional(t.Intersect([AccountSummarySchema, t.Unknown()])),
  },
  { description: 'Trusted Advisor check summary.' },
)

export const CheckSummariesSchema = t.Array(CheckSummarySchema)

export const ListCheckSummariesOutputSchema = t.Object({
  CheckSummaries: t.Optional(t.Intersect([CheckSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(NextTokenSchema),
})

export const ChoiceImprovementPlanSchema = t.Object(
  {
    ChoiceId: t.Optional(ChoiceIdSchema),
    DisplayText: t.Optional(t.Intersect([DisplayTextSchema, t.Unknown()])),
    ImprovementPlanUrl: t.Optional(ImprovementPlanUrlSchema),
  },
  { description: 'The choice level improvement plan.' },
)

export const ChoiceImprovementPlansSchema = t.Array(ChoiceImprovementPlanSchema)

export const ImprovementSummarySchema = t.Object(
  {
    QuestionId: t.Optional(QuestionIdSchema),
    PillarId: t.Optional(PillarIdSchema),
    QuestionTitle: t.Optional(QuestionTitleSchema),
    Risk: t.Optional(RiskSchema),
    ImprovementPlanUrl: t.Optional(ImprovementPlanUrlSchema),
    ImprovementPlans: t.Optional(t.Intersect([ChoiceImprovementPlansSchema, t.Unknown()])),
  },
  { description: 'An improvement summary of a lens review in a workload.' },
)

export const ImprovementSummariesSchema = t.Array(ImprovementSummarySchema, {
  description: 'List of improvement summaries of lens review in a workload.',
})

export const ListLensReviewImprovementsOutputSchema = t.Object(
  {
    WorkloadId: t.Optional(WorkloadIdSchema),
    MilestoneNumber: t.Optional(MilestoneNumberSchema),
    LensAlias: t.Optional(LensAliasSchema),
    LensArn: t.Optional(t.Intersect([LensArnSchema, t.Unknown()])),
    ImprovementSummaries: t.Optional(ImprovementSummariesSchema),
    NextToken: t.Optional(NextTokenSchema),
  },
  { description: 'Output of a list lens review improvements call.' },
)

export const LensReviewSummarySchema = t.Object(
  {
    LensAlias: t.Optional(LensAliasSchema),
    LensArn: t.Optional(t.Intersect([LensArnSchema, t.Unknown()])),
    LensVersion: t.Optional(t.Intersect([LensVersionSchema, t.Unknown()])),
    LensName: t.Optional(LensNameSchema),
    LensStatus: t.Optional(t.Intersect([LensStatusSchema, t.Unknown()])),
    UpdatedAt: t.Optional(TimestampSchema),
    RiskCounts: t.Optional(RiskCountsSchema),
  },
  { description: 'A lens review summary of a workload.' },
)

export const LensReviewSummariesSchema = t.Array(LensReviewSummarySchema, {
  description: 'List of lens summaries of lens reviews of a workload.',
})

export const ListLensReviewsOutputSchema = t.Object(
  {
    WorkloadId: t.Optional(WorkloadIdSchema),
    MilestoneNumber: t.Optional(MilestoneNumberSchema),
    LensReviewSummaries: t.Optional(LensReviewSummariesSchema),
    NextToken: t.Optional(NextTokenSchema),
  },
  { description: 'Output of a list lens reviews call.' },
)

export const SharedWithSchema = t.String({
  minLength: 12,
  maxLength: 2048,
  description:
    'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
})

export const ShareStatusSchema = t.UnionEnum(
  ['ACCEPTED', 'REJECTED', 'PENDING', 'REVOKED', 'EXPIRED', 'ASSOCIATING', 'ASSOCIATED', 'FAILED'],
  { description: 'The status of a workload share.', default: undefined },
)

export const StatusMessageSchema = t.String({ minLength: 1, maxLength: 512 })

export const LensShareSummarySchema = t.Object(
  {
    ShareId: t.Optional(ShareIdSchema),
    SharedWith: t.Optional(SharedWithSchema),
    Status: t.Optional(ShareStatusSchema),
    StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
  },
  { description: 'A lens share summary return object.' },
)

export const LensShareSummariesSchema = t.Array(LensShareSummarySchema)

export const ListLensSharesOutputSchema = t.Object({
  LensShareSummaries: t.Optional(t.Intersect([LensShareSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(NextTokenSchema),
})

export const LensTypeSchema = t.UnionEnum(['AWS_OFFICIAL', 'CUSTOM_SHARED', 'CUSTOM_SELF'], {
  default: undefined,
})

export const LensSummarySchema = t.Object(
  {
    LensArn: t.Optional(t.Intersect([LensArnSchema, t.Unknown()])),
    LensAlias: t.Optional(LensAliasSchema),
    LensName: t.Optional(LensNameSchema),
    LensType: t.Optional(t.Intersect([LensTypeSchema, t.Unknown()])),
    Description: t.Optional(LensDescriptionSchema),
    CreatedAt: t.Optional(TimestampSchema),
    UpdatedAt: t.Optional(TimestampSchema),
    LensVersion: t.Optional(t.Intersect([LensVersionSchema, t.Unknown()])),
    Owner: t.Optional(AwsAccountIdSchema),
    LensStatus: t.Optional(t.Intersect([LensStatusSchema, t.Unknown()])),
  },
  { description: 'A lens summary of a lens.' },
)

export const LensSummariesSchema = t.Array(LensSummarySchema, {
  description: 'List of lens summaries of available lenses.',
})

export const ListLensesOutputSchema = t.Object(
  { LensSummaries: t.Optional(LensSummariesSchema), NextToken: t.Optional(NextTokenSchema) },
  { description: 'Output of a list lenses call.' },
)

export const WorkloadSummarySchema = t.Object(
  {
    WorkloadId: t.Optional(WorkloadIdSchema),
    WorkloadArn: t.Optional(WorkloadArnSchema),
    WorkloadName: t.Optional(WorkloadNameSchema),
    Owner: t.Optional(AwsAccountIdSchema),
    UpdatedAt: t.Optional(TimestampSchema),
    Lenses: t.Optional(WorkloadLensesSchema),
    RiskCounts: t.Optional(RiskCountsSchema),
    ImprovementStatus: t.Optional(WorkloadImprovementStatusSchema),
  },
  { description: 'A workload summary return object.' },
)

export const MilestoneSummarySchema = t.Object(
  {
    MilestoneNumber: t.Optional(MilestoneNumberSchema),
    MilestoneName: t.Optional(MilestoneNameSchema),
    RecordedAt: t.Optional(TimestampSchema),
    WorkloadSummary: t.Optional(WorkloadSummarySchema),
  },
  { description: 'A milestone summary return object.' },
)

export const MilestoneSummariesSchema = t.Array(MilestoneSummarySchema, {
  description: 'A list of milestone summaries.',
})

export const ListMilestonesOutputSchema = t.Object(
  {
    WorkloadId: t.Optional(WorkloadIdSchema),
    MilestoneSummaries: t.Optional(MilestoneSummariesSchema),
    NextToken: t.Optional(NextTokenSchema),
  },
  { description: 'Output of a list milestones call.' },
)

export const NotificationTypeSchema = t.UnionEnum(
  ['LENS_VERSION_UPGRADED', 'LENS_VERSION_DEPRECATED'],
  { default: undefined },
)

export const LensUpgradeSummarySchema = t.Object(
  {
    WorkloadId: t.Optional(WorkloadIdSchema),
    WorkloadName: t.Optional(WorkloadNameSchema),
    LensAlias: t.Optional(LensAliasSchema),
    LensArn: t.Optional(t.Intersect([LensArnSchema, t.Unknown()])),
    CurrentLensVersion: t.Optional(t.Intersect([LensVersionSchema, t.Unknown()])),
    LatestLensVersion: t.Optional(t.Intersect([LensVersionSchema, t.Unknown()])),
  },
  { description: 'Lens upgrade summary return object.' },
)

export const NotificationSummarySchema = t.Object(
  {
    Type: t.Optional(t.Intersect([NotificationTypeSchema, t.Unknown()])),
    LensUpgradeSummary: t.Optional(t.Intersect([LensUpgradeSummarySchema, t.Unknown()])),
  },
  { description: 'A notification summary return object.' },
)

export const NotificationSummariesSchema = t.Array(NotificationSummarySchema)

export const ListNotificationsOutputSchema = t.Object({
  NotificationSummaries: t.Optional(t.Intersect([NotificationSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(NextTokenSchema),
})

export const PermissionTypeSchema = t.UnionEnum(['READONLY', 'CONTRIBUTOR'], {
  description: 'Permission granted on a workload share.',
  default: undefined,
})

export const ShareResourceTypeSchema = t.UnionEnum(['WORKLOAD', 'LENS'], { default: undefined })

export const ShareInvitationSummarySchema = t.Object(
  {
    ShareInvitationId: t.Optional(t.Intersect([ShareInvitationIdSchema, t.Unknown()])),
    SharedBy: t.Optional(AwsAccountIdSchema),
    SharedWith: t.Optional(SharedWithSchema),
    PermissionType: t.Optional(PermissionTypeSchema),
    ShareResourceType: t.Optional(t.Intersect([ShareResourceTypeSchema, t.Unknown()])),
    WorkloadName: t.Optional(WorkloadNameSchema),
    WorkloadId: t.Optional(WorkloadIdSchema),
    LensName: t.Optional(LensNameSchema),
    LensArn: t.Optional(t.Intersect([LensArnSchema, t.Unknown()])),
  },
  { description: 'A share invitation summary return object.' },
)

export const ShareInvitationSummariesSchema = t.Array(ShareInvitationSummarySchema)

export const ListShareInvitationsOutputSchema = t.Object(
  {
    ShareInvitationSummaries: t.Optional(
      t.Intersect([ShareInvitationSummariesSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(NextTokenSchema),
  },
  { description: 'Input for List Share Invitations' },
)

export const ListTagsForResourceOutputSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const WorkloadShareSummarySchema = t.Object(
  {
    ShareId: t.Optional(ShareIdSchema),
    SharedWith: t.Optional(SharedWithSchema),
    PermissionType: t.Optional(PermissionTypeSchema),
    Status: t.Optional(ShareStatusSchema),
    StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
  },
  { description: 'A workload share summary return object.' },
)

export const WorkloadShareSummariesSchema = t.Array(WorkloadShareSummarySchema, {
  description: 'A list of workload share summaries.',
})

export const ListWorkloadSharesOutputSchema = t.Object(
  {
    WorkloadId: t.Optional(WorkloadIdSchema),
    WorkloadShareSummaries: t.Optional(WorkloadShareSummariesSchema),
    NextToken: t.Optional(NextTokenSchema),
  },
  { description: 'Input for List Workload Share' },
)

export const WorkloadSummariesSchema = t.Array(WorkloadSummarySchema, {
  description: 'A list of workload summaries.',
})

export const ListWorkloadsOutputSchema = t.Object(
  {
    WorkloadSummaries: t.Optional(WorkloadSummariesSchema),
    NextToken: t.Optional(NextTokenSchema),
  },
  { description: 'Output of a list workloads call.' },
)

export const TagResourceOutputSchema = t.Object({})

export const UntagResourceOutputSchema = t.Object({})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const UpdateAnswerOutputSchema = t.Object(
  {
    WorkloadId: t.Optional(WorkloadIdSchema),
    LensAlias: t.Optional(LensAliasSchema),
    LensArn: t.Optional(t.Intersect([LensArnSchema, t.Unknown()])),
    Answer: t.Optional(AnswerSchema),
  },
  { description: 'Output of a update answer call.' },
)

export const ChoiceUpdateSchema = t.Object(
  {
    Status: t.Intersect([ChoiceStatusSchema, t.Unknown()]),
    Reason: t.Optional(t.Intersect([ChoiceReasonSchema, t.Unknown()])),
    Notes: t.Optional(t.Intersect([ChoiceNotesSchema, t.Unknown()])),
  },
  { description: 'A list of choices to be updated.' },
)

export const UpdateLensReviewOutputSchema = t.Object(
  { WorkloadId: t.Optional(WorkloadIdSchema), LensReview: t.Optional(LensReviewSchema) },
  { description: 'Output of a update lens review call.' },
)

export const ShareInvitationSchema = t.Object(
  {
    ShareInvitationId: t.Optional(t.Intersect([ShareInvitationIdSchema, t.Unknown()])),
    ShareResourceType: t.Optional(t.Intersect([ShareResourceTypeSchema, t.Unknown()])),
    WorkloadId: t.Optional(WorkloadIdSchema),
    LensAlias: t.Optional(LensAliasSchema),
    LensArn: t.Optional(t.Intersect([LensArnSchema, t.Unknown()])),
  },
  { description: 'The share invitation.' },
)

export const UpdateShareInvitationOutputSchema = t.Object({
  ShareInvitation: t.Optional(t.Intersect([ShareInvitationSchema, t.Unknown()])),
})

export const UpdateWorkloadOutputSchema = t.Object(
  { Workload: t.Optional(WorkloadSchema) },
  { description: 'Output of an update workload call.' },
)

export const WorkloadShareSchema = t.Object(
  {
    ShareId: t.Optional(ShareIdSchema),
    SharedBy: t.Optional(AwsAccountIdSchema),
    SharedWith: t.Optional(SharedWithSchema),
    PermissionType: t.Optional(PermissionTypeSchema),
    Status: t.Optional(ShareStatusSchema),
    WorkloadName: t.Optional(WorkloadNameSchema),
    WorkloadId: t.Optional(WorkloadIdSchema),
  },
  { description: 'A workload share return object.' },
)

export const UpdateWorkloadShareOutputSchema = t.Object(
  { WorkloadId: t.Optional(WorkloadIdSchema), WorkloadShare: t.Optional(WorkloadShareSchema) },
  { description: 'Input for Update Workload Share' },
)

export const LensAliasesSchema = t.Array(LensAliasSchema, {
  minItems: 1,
  description:
    '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
})

export const AssociateLensesInputSchema = t.Object(
  { LensAliases: LensAliasesSchema },
  { title: 'AssociateLensesInput', description: 'Input to associate lens reviews.' },
)

export const ChoiceUpdatesSchema = t.Record(t.String(), ChoiceUpdateSchema)

export const ClientRequestTokenSchema = t.String({
  description:
    '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
})

export const CreateLensShareInputSchema = t.Object(
  { SharedWith: SharedWithSchema, ClientRequestToken: ClientRequestTokenSchema },
  { title: 'CreateLensShareInput' },
)

export const IsMajorVersionSchema = t.Boolean()

export const CreateLensVersionInputSchema = t.Object(
  {
    LensVersion: t.Intersect([LensVersionSchema, t.Unknown()]),
    IsMajorVersion: t.Optional(t.Intersect([IsMajorVersionSchema, t.Unknown()])),
    ClientRequestToken: ClientRequestTokenSchema,
  },
  { title: 'CreateLensVersionInput' },
)

export const CreateMilestoneInputSchema = t.Object(
  { MilestoneName: MilestoneNameSchema, ClientRequestToken: ClientRequestTokenSchema },
  { title: 'CreateMilestoneInput', description: 'Input for milestone creation.' },
)

export const CreateWorkloadInputSchema = t.Object(
  {
    WorkloadName: WorkloadNameSchema,
    Description: WorkloadDescriptionSchema,
    Environment: WorkloadEnvironmentSchema,
    AccountIds: t.Optional(WorkloadAccountIdsSchema),
    AwsRegions: t.Optional(WorkloadAwsRegionsSchema),
    NonAwsRegions: t.Optional(WorkloadNonAwsRegionsSchema),
    PillarPriorities: t.Optional(WorkloadPillarPrioritiesSchema),
    ArchitecturalDesign: t.Optional(WorkloadArchitecturalDesignSchema),
    ReviewOwner: t.Optional(WorkloadReviewOwnerSchema),
    IndustryType: t.Optional(WorkloadIndustryTypeSchema),
    Industry: t.Optional(WorkloadIndustrySchema),
    Lenses: WorkloadLensesSchema,
    Notes: t.Optional(NotesSchema),
    ClientRequestToken: ClientRequestTokenSchema,
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    DiscoveryConfig: t.Optional(t.Intersect([WorkloadDiscoveryConfigSchema, t.Unknown()])),
    Applications: t.Optional(t.Intersect([WorkloadApplicationsSchema, t.Unknown()])),
  },
  { title: 'CreateWorkloadInput', description: 'Input for workload creation.' },
)

export const CreateWorkloadShareInputSchema = t.Object(
  {
    SharedWith: SharedWithSchema,
    PermissionType: PermissionTypeSchema,
    ClientRequestToken: ClientRequestTokenSchema,
  },
  { title: 'CreateWorkloadShareInput', description: 'Input for Create Workload Share' },
)

export const LensStatusTypeSchema = t.UnionEnum(['ALL', 'DRAFT', 'PUBLISHED'], {
  default: undefined,
})

export const DeleteLensInputSchema = t.Object({}, { title: 'DeleteLensInput' })

export const DeleteLensShareInputSchema = t.Object({}, { title: 'DeleteLensShareInput' })

export const DeleteWorkloadInputSchema = t.Object(
  {},
  { title: 'DeleteWorkloadInput', description: 'Input for workload deletion.' },
)

export const DeleteWorkloadShareInputSchema = t.Object(
  {},
  { title: 'DeleteWorkloadShareInput', description: 'Input for Delete Workload Share' },
)

export const DisassociateLensesInputSchema = t.Object(
  { LensAliases: LensAliasesSchema },
  { title: 'DisassociateLensesInput', description: 'Input to disassociate lens reviews.' },
)

export const ExportLensInputSchema = t.Object({}, { title: 'ExportLensInput' })

export const GetAnswerInputSchema = t.Object(
  {},
  { title: 'GetAnswerInput', description: 'Input to get answer.' },
)

export const ReportFormatSchema = t.UnionEnum(['PDF', 'JSON'], { default: undefined })

export const IncludeSharedResourcesSchema = t.Boolean()

export const GetConsolidatedReportMaxResultsSchema = t.Integer({ minimum: 1, maximum: 15 })

export const GetConsolidatedReportInputSchema = t.Object(
  {},
  { title: 'GetConsolidatedReportInput' },
)

export const GetLensInputSchema = t.Object({}, { title: 'GetLensInput' })

export const GetLensReviewInputSchema = t.Object(
  {},
  { title: 'GetLensReviewInput', description: 'Input to get lens review.' },
)

export const GetLensReviewReportInputSchema = t.Object(
  {},
  { title: 'GetLensReviewReportInput', description: 'Input to get lens review report.' },
)

export const GetLensVersionDifferenceInputSchema = t.Object(
  {},
  { title: 'GetLensVersionDifferenceInput' },
)

export const GetMilestoneInputSchema = t.Object(
  {},
  { title: 'GetMilestoneInput', description: 'Input to get a milestone.' },
)

export const GetWorkloadInputSchema = t.Object(
  {},
  { title: 'GetWorkloadInput', description: 'Input to get a workload.' },
)

export const ImportLensInputSchema = t.Object(
  {
    LensAlias: t.Optional(LensAliasSchema),
    JSONString: t.Intersect([LensJSONSchema, t.Unknown()]),
    ClientRequestToken: ClientRequestTokenSchema,
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'ImportLensInput' },
)

export const LensNamePrefixSchema = t.String({ maxLength: 100 })

export const ListAnswersMaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListAnswersInputSchema = t.Object(
  {},
  { title: 'ListAnswersInput', description: 'Input to list answers.' },
)

export const MaxResultsSchema = t.Integer({
  minimum: 1,
  maximum: 50,
  description: 'The maximum number of results to return for this request.',
})

export const ListCheckDetailsInputSchema = t.Object(
  {
    NextToken: t.Optional(NextTokenSchema),
    MaxResults: t.Optional(MaxResultsSchema),
    LensArn: t.Intersect([LensArnSchema, t.Unknown()]),
    PillarId: PillarIdSchema,
    QuestionId: QuestionIdSchema,
    ChoiceId: ChoiceIdSchema,
  },
  { title: 'ListCheckDetailsInput' },
)

export const ListCheckSummariesInputSchema = t.Object(
  {
    NextToken: t.Optional(NextTokenSchema),
    MaxResults: t.Optional(MaxResultsSchema),
    LensArn: t.Intersect([LensArnSchema, t.Unknown()]),
    PillarId: PillarIdSchema,
    QuestionId: QuestionIdSchema,
    ChoiceId: ChoiceIdSchema,
  },
  { title: 'ListCheckSummariesInput' },
)

export const ListLensReviewImprovementsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListLensReviewImprovementsInputSchema = t.Object(
  {},
  {
    title: 'ListLensReviewImprovementsInput',
    description: 'Input to list lens review improvements.',
  },
)

export const ListLensReviewsInputSchema = t.Object(
  {},
  { title: 'ListLensReviewsInput', description: 'Input to list lens reviews.' },
)

export const SharedWithPrefixSchema = t.String({ maxLength: 100 })

export const ListWorkloadSharesMaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListLensSharesInputSchema = t.Object({}, { title: 'ListLensSharesInput' })

export const ListLensesInputSchema = t.Object(
  {},
  { title: 'ListLensesInput', description: 'Input to list lenses.' },
)

export const ListMilestonesInputSchema = t.Object(
  { NextToken: t.Optional(NextTokenSchema), MaxResults: t.Optional(MaxResultsSchema) },
  { title: 'ListMilestonesInput', description: 'Input to list all milestones for a workload.' },
)

export const ListNotificationsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListNotificationsInputSchema = t.Object(
  {
    WorkloadId: t.Optional(WorkloadIdSchema),
    NextToken: t.Optional(NextTokenSchema),
    MaxResults: t.Optional(t.Intersect([ListNotificationsMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListNotificationsInput' },
)

export const WorkloadNamePrefixSchema = t.String({
  maxLength: 100,
  description:
    'An optional string added to the beginning of each workload name returned in the results.',
})

export const ListShareInvitationsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListShareInvitationsInputSchema = t.Object(
  {},
  { title: 'ListShareInvitationsInput', description: 'Input for List Share Invitations' },
)

export const ListTagsForResourceInputSchema = t.Object({}, { title: 'ListTagsForResourceInput' })

export const ListWorkloadSharesInputSchema = t.Object(
  {},
  { title: 'ListWorkloadSharesInput', description: 'Input for List Workload Share' },
)

export const ListWorkloadsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListWorkloadsInputSchema = t.Object(
  {
    WorkloadNamePrefix: t.Optional(WorkloadNamePrefixSchema),
    NextToken: t.Optional(NextTokenSchema),
    MaxResults: t.Optional(t.Intersect([ListWorkloadsMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListWorkloadsInput', description: 'Input to list all workloads.' },
)

export const OrganizationSharingStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const PillarNotesSchema = t.Record(t.String(), NotesSchema, {
  description: 'List of pillar notes of a lens review in a workload.',
})

export const ShareInvitationActionSchema = t.UnionEnum(['ACCEPT', 'REJECT'], {
  description: 'Share invitation action taken by contributor.',
  default: undefined,
})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const TagResourceInputSchema = t.Object(
  { Tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceInput' },
)

export const UntagResourceInputSchema = t.Object({}, { title: 'UntagResourceInput' })

export const UpdateAnswerInputSchema = t.Object(
  {
    SelectedChoices: t.Optional(SelectedChoicesSchema),
    ChoiceUpdates: t.Optional(t.Intersect([ChoiceUpdatesSchema, t.Unknown()])),
    Notes: t.Optional(NotesSchema),
    IsApplicable: t.Optional(IsApplicableSchema),
    Reason: t.Optional(t.Intersect([AnswerReasonSchema, t.Unknown()])),
  },
  { title: 'UpdateAnswerInput', description: 'Input to update answer.' },
)

export const UpdateGlobalSettingsInputSchema = t.Object(
  {
    OrganizationSharingStatus: t.Optional(
      t.Intersect([OrganizationSharingStatusSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateGlobalSettingsInput' },
)

export const UpdateLensReviewInputSchema = t.Object(
  { LensNotes: t.Optional(NotesSchema), PillarNotes: t.Optional(PillarNotesSchema) },
  { title: 'UpdateLensReviewInput', description: 'Input for update lens review.' },
)

export const UpdateShareInvitationInputSchema = t.Object(
  { ShareInvitationAction: ShareInvitationActionSchema },
  { title: 'UpdateShareInvitationInput', description: 'Input for Update Share Invitation' },
)

export const UpdateWorkloadInputSchema = t.Object(
  {
    WorkloadName: t.Optional(WorkloadNameSchema),
    Description: t.Optional(WorkloadDescriptionSchema),
    Environment: t.Optional(WorkloadEnvironmentSchema),
    AccountIds: t.Optional(WorkloadAccountIdsSchema),
    AwsRegions: t.Optional(WorkloadAwsRegionsSchema),
    NonAwsRegions: t.Optional(WorkloadNonAwsRegionsSchema),
    PillarPriorities: t.Optional(WorkloadPillarPrioritiesSchema),
    ArchitecturalDesign: t.Optional(WorkloadArchitecturalDesignSchema),
    ReviewOwner: t.Optional(WorkloadReviewOwnerSchema),
    IsReviewOwnerUpdateAcknowledged: t.Optional(
      t.Intersect([IsReviewOwnerUpdateAcknowledgedSchema, t.Unknown()]),
    ),
    IndustryType: t.Optional(WorkloadIndustryTypeSchema),
    Industry: t.Optional(WorkloadIndustrySchema),
    Notes: t.Optional(NotesSchema),
    ImprovementStatus: t.Optional(WorkloadImprovementStatusSchema),
    DiscoveryConfig: t.Optional(t.Intersect([WorkloadDiscoveryConfigSchema, t.Unknown()])),
    Applications: t.Optional(t.Intersect([WorkloadApplicationsSchema, t.Unknown()])),
  },
  { title: 'UpdateWorkloadInput', description: 'Input to update a workload.' },
)

export const UpdateWorkloadShareInputSchema = t.Object(
  { PermissionType: PermissionTypeSchema },
  { title: 'UpdateWorkloadShareInput', description: 'Input for Update Workload Share' },
)

export const UpgradeLensReviewInputSchema = t.Object(
  { MilestoneName: MilestoneNameSchema, ClientRequestToken: t.Optional(ClientRequestTokenSchema) },
  { title: 'UpgradeLensReviewInput' },
)
