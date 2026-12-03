import { Type, type Static } from 'typebox'

export const LensAliasSchema = Type.String({
  minLength: 1,
  maxLength: 128,
  description:
    '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
})

export type LensAlias = Static<typeof LensAliasSchema>

export const ValidationExceptionSchema = Type.Any()

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = Type.Any()

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const InternalServerExceptionSchema = Type.Any()

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any()

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any()

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ShareIdSchema = Type.String({
  pattern: '[0-9a-f]{32}',
  description: 'The ID associated with the workload share.',
})

export type ShareId = Static<typeof ShareIdSchema>

export const CreateLensShareOutputSchema = Type.Object({ ShareId: Type.Optional(ShareIdSchema) })

export type CreateLensShareOutput = Static<typeof CreateLensShareOutputSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any()

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const LensArnSchema = Type.String()

export type LensArn = Static<typeof LensArnSchema>

export const LensVersionSchema = Type.String({ minLength: 1, maxLength: 32 })

export type LensVersion = Static<typeof LensVersionSchema>

export const CreateLensVersionOutputSchema = Type.Object({
  LensArn: Type.Optional(
    Type.Intersect([LensArnSchema, Type.Any({ description: 'The ARN for the lens.' })]),
  ),
  LensVersion: Type.Optional(
    Type.Intersect([LensVersionSchema, Type.Any({ description: 'The version of the lens.' })]),
  ),
})

export type CreateLensVersionOutput = Static<typeof CreateLensVersionOutputSchema>

export const WorkloadIdSchema = Type.String({
  pattern: '[0-9a-f]{32}',
  description:
    'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
})

export type WorkloadId = Static<typeof WorkloadIdSchema>

export const MilestoneNumberSchema = Type.Integer({
  minimum: 1,
  maximum: 100,
  description:
    '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
})

export type MilestoneNumber = Static<typeof MilestoneNumberSchema>

export const CreateMilestoneOutputSchema = Type.Object(
  {
    WorkloadId: Type.Optional(WorkloadIdSchema),
    MilestoneNumber: Type.Optional(MilestoneNumberSchema),
  },
  { description: 'Output of a create milestone call.' },
)

export type CreateMilestoneOutput = Static<typeof CreateMilestoneOutputSchema>

export const WorkloadArnSchema = Type.String({ description: 'The ARN for the workload.' })

export type WorkloadArn = Static<typeof WorkloadArnSchema>

export const CreateWorkloadOutputSchema = Type.Object(
  { WorkloadId: Type.Optional(WorkloadIdSchema), WorkloadArn: Type.Optional(WorkloadArnSchema) },
  { description: 'Output of a create workload call.' },
)

export type CreateWorkloadOutput = Static<typeof CreateWorkloadOutputSchema>

export const AwsAccountIdSchema = Type.String({
  pattern: '[0-9]{12}',
  description: 'An Amazon Web Services account ID.',
})

export type AwsAccountId = Static<typeof AwsAccountIdSchema>

export const AwsRegionSchema = Type.String({
  maxLength: 100,
  description:
    'An Amazon Web Services Region, for example, <code>us-west-2</code> or <code>ap-northeast-1</code>.',
})

export type AwsRegion = Static<typeof AwsRegionSchema>

export const WorkloadNonAwsRegionSchema = Type.String({ minLength: 3, maxLength: 25 })

export type WorkloadNonAwsRegion = Static<typeof WorkloadNonAwsRegionSchema>

export const PillarIdSchema = Type.String({
  minLength: 1,
  maxLength: 64,
  description:
    '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
})

export type PillarId = Static<typeof PillarIdSchema>

export const TagValueSchema = Type.String({ minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TrustedAdvisorIntegrationStatusSchema = Type.Union([
  Type.Literal('ENABLED'),
  Type.Literal('DISABLED'),
])

export type TrustedAdvisorIntegrationStatus = Static<typeof TrustedAdvisorIntegrationStatusSchema>

export const ApplicationArnSchema = Type.String({
  pattern:
    'arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:/applications/[a-z0-9]+',
  maxLength: 2084,
})

export type ApplicationArn = Static<typeof ApplicationArnSchema>

export const CreateWorkloadShareOutputSchema = Type.Object(
  { WorkloadId: Type.Optional(WorkloadIdSchema), ShareId: Type.Optional(ShareIdSchema) },
  { description: 'Input for Create Workload Share' },
)

export type CreateWorkloadShareOutput = Static<typeof CreateWorkloadShareOutputSchema>

export const LensJSONSchema = Type.String({ minLength: 2, maxLength: 500000 })

export type LensJSON = Static<typeof LensJSONSchema>

export const ExportLensOutputSchema = Type.Object({
  LensJSON: Type.Optional(
    Type.Intersect([
      LensJSONSchema,
      Type.Any({ description: 'The JSON representation of a lens.' }),
    ]),
  ),
})

export type ExportLensOutput = Static<typeof ExportLensOutputSchema>

export const QuestionIdSchema = Type.String({
  minLength: 1,
  maxLength: 128,
  description: 'The ID of the question.',
})

export type QuestionId = Static<typeof QuestionIdSchema>

export const QuestionTitleSchema = Type.String({
  minLength: 1,
  maxLength: 512,
  description: 'The title of the question.',
})

export type QuestionTitle = Static<typeof QuestionTitleSchema>

export const QuestionDescriptionSchema = Type.String({
  minLength: 1,
  maxLength: 1024,
  description: 'The description of the question.',
})

export type QuestionDescription = Static<typeof QuestionDescriptionSchema>

export const ImprovementPlanUrlSchema = Type.String({
  minLength: 1,
  maxLength: 2048,
  description:
    '<p>The improvement plan URL for a question in an Amazon Web Services official lenses.</p> <p>This value is only available if the question has been answered.</p> <p>This value does not apply to custom lenses.</p>',
})

export type ImprovementPlanUrl = Static<typeof ImprovementPlanUrlSchema>

export const HelpfulResourceUrlSchema = Type.String({
  minLength: 1,
  maxLength: 2048,
  description:
    '<p>The helpful resource URL.</p> <p>For Amazon Web Services official lenses, this is the helpful resource URL for a question or choice.</p> <p>For custom lenses, this is the helpful resource URL for a question and is only provided if <code>HelpfulResourceDisplayText</code> was specified for the question.</p>',
})

export type HelpfulResourceUrl = Static<typeof HelpfulResourceUrlSchema>

export const DisplayTextSchema = Type.String({ minLength: 1, maxLength: 64 })

export type DisplayText = Static<typeof DisplayTextSchema>

export const ChoiceIdSchema = Type.String({
  minLength: 1,
  maxLength: 64,
  description: 'The ID of a choice.',
})

export type ChoiceId = Static<typeof ChoiceIdSchema>

export const ChoiceTitleSchema = Type.String({
  minLength: 1,
  maxLength: 512,
  description: 'The title of a choice.',
})

export type ChoiceTitle = Static<typeof ChoiceTitleSchema>

export const ChoiceDescriptionSchema = Type.String({
  minLength: 1,
  maxLength: 1024,
  description: 'The description of a choice.',
})

export type ChoiceDescription = Static<typeof ChoiceDescriptionSchema>

export const ChoiceContentDisplayTextSchema = Type.String({ minLength: 1, maxLength: 1024 })

export type ChoiceContentDisplayText = Static<typeof ChoiceContentDisplayTextSchema>

export const ChoiceContentUrlSchema = Type.String({ minLength: 1, maxLength: 1024 })

export type ChoiceContentUrl = Static<typeof ChoiceContentUrlSchema>

export const ChoiceContentSchema = Type.Object(
  {
    DisplayText: Type.Optional(
      Type.Intersect([
        ChoiceContentDisplayTextSchema,
        Type.Any({ description: 'The display text for the choice content.' }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        ChoiceContentUrlSchema,
        Type.Any({ description: 'The URL for the choice content.' }),
      ]),
    ),
  },
  { description: 'The choice content.' },
)

export type ChoiceContent = Static<typeof ChoiceContentSchema>

export const AdditionalResourceTypeSchema = Type.Union([
  Type.Literal('HELPFUL_RESOURCE'),
  Type.Literal('IMPROVEMENT_PLAN'),
])

export type AdditionalResourceType = Static<typeof AdditionalResourceTypeSchema>

export const UrlsSchema = Type.Array(ChoiceContentSchema)

export type Urls = Static<typeof UrlsSchema>

export const AdditionalResourcesSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        AdditionalResourceTypeSchema,
        Type.Any({ description: 'Type of additional resource for a custom lens.' }),
      ]),
    ),
    Content: Type.Optional(
      Type.Intersect([
        UrlsSchema,
        Type.Any({
          description:
            'The URLs for additional resources, either helpful resources or improvement plans, for a custom lens. Up to five additional URLs can be specified.',
        }),
      ]),
    ),
  },
  {
    description:
      '<p>The choice level additional resources for a custom lens.</p> <p>This field does not apply to Amazon Web Services official lenses.</p>',
  },
)

export type AdditionalResources = Static<typeof AdditionalResourcesSchema>

export const AdditionalResourcesListSchema = Type.Array(AdditionalResourcesSchema)

export type AdditionalResourcesList = Static<typeof AdditionalResourcesListSchema>

export const ChoiceSchema = Type.Object(
  {
    ChoiceId: Type.Optional(ChoiceIdSchema),
    Title: Type.Optional(ChoiceTitleSchema),
    Description: Type.Optional(ChoiceDescriptionSchema),
    HelpfulResource: Type.Optional(
      Type.Intersect([
        ChoiceContentSchema,
        Type.Any({
          description:
            '<p>The helpful resource (both text and URL) for a particular choice.</p> <p>This field only applies to custom lenses. Each choice can have only one helpful resource.</p>',
        }),
      ]),
    ),
    ImprovementPlan: Type.Optional(
      Type.Intersect([
        ChoiceContentSchema,
        Type.Any({
          description:
            '<p>The improvement plan (both text and URL) for a particular choice.</p> <p>This field only applies to custom lenses. Each choice can have only one improvement plan.</p>',
        }),
      ]),
    ),
    AdditionalResources: Type.Optional(
      Type.Intersect([
        AdditionalResourcesListSchema,
        Type.Any({
          description:
            '<p>The additional resources for a choice in a custom lens.</p> <p>A choice can have up to two additional resources: one of type <code>HELPFUL_RESOURCE</code>, one of type <code>IMPROVEMENT_PLAN</code>, or both.</p>',
        }),
      ]),
    ),
  },
  { description: 'A choice available to answer question.' },
)

export type Choice = Static<typeof ChoiceSchema>

export const ChoicesSchema = Type.Array(ChoiceSchema, {
  description: 'List of choices available for a question.',
})

export type Choices = Static<typeof ChoicesSchema>

export const SelectedChoicesSchema = Type.Array(ChoiceIdSchema, {
  description:
    '<p>List of selected choice IDs in a question answer.</p> <p>The values entered replace the previously selected choices.</p>',
})

export type SelectedChoices = Static<typeof SelectedChoicesSchema>

export const ChoiceStatusSchema = Type.Union([
  Type.Literal('SELECTED'),
  Type.Literal('NOT_APPLICABLE'),
  Type.Literal('UNSELECTED'),
])

export type ChoiceStatus = Static<typeof ChoiceStatusSchema>

export const ChoiceReasonSchema = Type.Union([
  Type.Literal('OUT_OF_SCOPE'),
  Type.Literal('BUSINESS_PRIORITIES'),
  Type.Literal('ARCHITECTURE_CONSTRAINTS'),
  Type.Literal('OTHER'),
  Type.Literal('NONE'),
])

export type ChoiceReason = Static<typeof ChoiceReasonSchema>

export const ChoiceNotesSchema = Type.String({ maxLength: 250 })

export type ChoiceNotes = Static<typeof ChoiceNotesSchema>

export const ChoiceAnswerSchema = Type.Object(
  {
    ChoiceId: Type.Optional(ChoiceIdSchema),
    Status: Type.Optional(
      Type.Intersect([ChoiceStatusSchema, Type.Any({ description: 'The status of a choice.' })]),
    ),
    Reason: Type.Optional(
      Type.Intersect([
        ChoiceReasonSchema,
        Type.Any({
          description: 'The reason why a choice is non-applicable to a question in your workload.',
        }),
      ]),
    ),
    Notes: Type.Optional(
      Type.Intersect([
        ChoiceNotesSchema,
        Type.Any({ description: 'The notes associated with a choice.' }),
      ]),
    ),
  },
  { description: 'A choice that has been answered on a question in your workload.' },
)

export type ChoiceAnswer = Static<typeof ChoiceAnswerSchema>

export const ChoiceAnswersSchema = Type.Array(ChoiceAnswerSchema)

export type ChoiceAnswers = Static<typeof ChoiceAnswersSchema>

export const IsApplicableSchema = Type.Boolean({
  description: 'Defines whether this question is applicable to a lens review.',
})

export type IsApplicable = Static<typeof IsApplicableSchema>

export const RiskSchema = Type.Union(
  [
    Type.Literal('UNANSWERED'),
    Type.Literal('HIGH'),
    Type.Literal('MEDIUM'),
    Type.Literal('NONE'),
    Type.Literal('NOT_APPLICABLE'),
  ],
  { description: 'The risk for a given workload, lens review, pillar, or question.' },
)

export type Risk = Static<typeof RiskSchema>

export const NotesSchema = Type.String({
  maxLength: 2084,
  description: 'The notes associated with the workload.',
})

export type Notes = Static<typeof NotesSchema>

export const AnswerReasonSchema = Type.Union([
  Type.Literal('OUT_OF_SCOPE'),
  Type.Literal('BUSINESS_PRIORITIES'),
  Type.Literal('ARCHITECTURE_CONSTRAINTS'),
  Type.Literal('OTHER'),
  Type.Literal('NONE'),
])

export type AnswerReason = Static<typeof AnswerReasonSchema>

export const AnswerSchema = Type.Object(
  {
    QuestionId: Type.Optional(QuestionIdSchema),
    PillarId: Type.Optional(PillarIdSchema),
    QuestionTitle: Type.Optional(QuestionTitleSchema),
    QuestionDescription: Type.Optional(QuestionDescriptionSchema),
    ImprovementPlanUrl: Type.Optional(ImprovementPlanUrlSchema),
    HelpfulResourceUrl: Type.Optional(HelpfulResourceUrlSchema),
    HelpfulResourceDisplayText: Type.Optional(
      Type.Intersect([
        DisplayTextSchema,
        Type.Any({
          description:
            '<p>The helpful resource text to be displayed for a custom lens.</p> <p>This field does not apply to Amazon Web Services official lenses.</p>',
        }),
      ]),
    ),
    Choices: Type.Optional(ChoicesSchema),
    SelectedChoices: Type.Optional(SelectedChoicesSchema),
    ChoiceAnswers: Type.Optional(
      Type.Intersect([
        ChoiceAnswersSchema,
        Type.Any({ description: 'A list of selected choices to a question in your workload.' }),
      ]),
    ),
    IsApplicable: Type.Optional(IsApplicableSchema),
    Risk: Type.Optional(RiskSchema),
    Notes: Type.Optional(NotesSchema),
    Reason: Type.Optional(
      Type.Intersect([
        AnswerReasonSchema,
        Type.Any({
          description: 'The reason why the question is not applicable to your workload.',
        }),
      ]),
    ),
  },
  { description: 'An answer of the question.' },
)

export type Answer = Static<typeof AnswerSchema>

export const GetAnswerOutputSchema = Type.Object(
  {
    WorkloadId: Type.Optional(WorkloadIdSchema),
    MilestoneNumber: Type.Optional(MilestoneNumberSchema),
    LensAlias: Type.Optional(LensAliasSchema),
    LensArn: Type.Optional(
      Type.Intersect([LensArnSchema, Type.Any({ description: 'The ARN for the lens.' })]),
    ),
    Answer: Type.Optional(AnswerSchema),
  },
  { description: 'Output of a get answer call.' },
)

export type GetAnswerOutput = Static<typeof GetAnswerOutputSchema>

export const MetricTypeSchema = Type.Literal('WORKLOAD')

export type MetricType = Static<typeof MetricTypeSchema>

export const CountSchema = Type.Integer({
  minimum: 0,
  description: 'A non-negative integer that denotes how many.',
})

export type Count = Static<typeof CountSchema>

export const RiskCountsSchema = Type.Record(Type.String(), CountSchema, {
  description: 'A map from risk names to the count of how many questions have that rating.',
})

export type RiskCounts = Static<typeof RiskCountsSchema>

export const WorkloadNameSchema = Type.String({
  minLength: 3,
  maxLength: 100,
  description:
    '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
})

export type WorkloadName = Static<typeof WorkloadNameSchema>

export const TimestampSchema = Type.String({
  format: 'date-time',
  description: 'The date and time recorded.',
})

export type Timestamp = Static<typeof TimestampSchema>

export const BestPracticeSchema = Type.Object(
  { ChoiceId: Type.Optional(ChoiceIdSchema), ChoiceTitle: Type.Optional(ChoiceTitleSchema) },
  {
    description:
      'A best practice, or question choice, that has been identified as a risk in this question.',
  },
)

export type BestPractice = Static<typeof BestPracticeSchema>

export const BestPracticesSchema = Type.Array(BestPracticeSchema)

export type BestPractices = Static<typeof BestPracticesSchema>

export const QuestionMetricSchema = Type.Object(
  {
    QuestionId: Type.Optional(QuestionIdSchema),
    Risk: Type.Optional(RiskSchema),
    BestPractices: Type.Optional(
      Type.Intersect([
        BestPracticesSchema,
        Type.Any({
          description:
            'The best practices, or choices, that have been identified as contributing to risk in a question.',
        }),
      ]),
    ),
  },
  { description: 'A metric for a particular question in the pillar. ' },
)

export type QuestionMetric = Static<typeof QuestionMetricSchema>

export const QuestionMetricsSchema = Type.Array(QuestionMetricSchema)

export type QuestionMetrics = Static<typeof QuestionMetricsSchema>

export const PillarMetricSchema = Type.Object(
  {
    PillarId: Type.Optional(PillarIdSchema),
    RiskCounts: Type.Optional(RiskCountsSchema),
    Questions: Type.Optional(
      Type.Intersect([
        QuestionMetricsSchema,
        Type.Any({
          description: 'The questions that have been identified as risks in the pillar.',
        }),
      ]),
    ),
  },
  { description: 'A metric for a particular pillar in a lens.' },
)

export type PillarMetric = Static<typeof PillarMetricSchema>

export const PillarMetricsSchema = Type.Array(PillarMetricSchema)

export type PillarMetrics = Static<typeof PillarMetricsSchema>

export const LensMetricSchema = Type.Object(
  {
    LensArn: Type.Optional(
      Type.Intersect([LensArnSchema, Type.Any({ description: 'The lens ARN.' })]),
    ),
    Pillars: Type.Optional(
      Type.Intersect([
        PillarMetricsSchema,
        Type.Any({ description: 'The metrics for the pillars in a lens.' }),
      ]),
    ),
    RiskCounts: Type.Optional(RiskCountsSchema),
  },
  { description: 'A metric for a particular lens in a workload.' },
)

export type LensMetric = Static<typeof LensMetricSchema>

export const LensMetricsSchema = Type.Array(LensMetricSchema)

export type LensMetrics = Static<typeof LensMetricsSchema>

export const LensesAppliedCountSchema = Type.Integer({ minimum: 0 })

export type LensesAppliedCount = Static<typeof LensesAppliedCountSchema>

export const ConsolidatedReportMetricSchema = Type.Object(
  {
    MetricType: Type.Optional(
      Type.Intersect([
        MetricTypeSchema,
        Type.Any({
          description:
            'The metric type of a metric in the consolidated report. Currently only WORKLOAD metric types are supported.',
        }),
      ]),
    ),
    RiskCounts: Type.Optional(RiskCountsSchema),
    WorkloadId: Type.Optional(WorkloadIdSchema),
    WorkloadName: Type.Optional(WorkloadNameSchema),
    WorkloadArn: Type.Optional(WorkloadArnSchema),
    UpdatedAt: Type.Optional(TimestampSchema),
    Lenses: Type.Optional(
      Type.Intersect([
        LensMetricsSchema,
        Type.Any({ description: 'The metrics for the lenses in the workload.' }),
      ]),
    ),
    LensesAppliedCount: Type.Optional(
      Type.Intersect([
        LensesAppliedCountSchema,
        Type.Any({ description: 'The total number of lenses applied to the workload.' }),
      ]),
    ),
  },
  { description: 'A metric that contributes to the consolidated report.' },
)

export type ConsolidatedReportMetric = Static<typeof ConsolidatedReportMetricSchema>

export const ConsolidatedReportMetricsSchema = Type.Array(ConsolidatedReportMetricSchema)

export type ConsolidatedReportMetrics = Static<typeof ConsolidatedReportMetricsSchema>

export const NextTokenSchema = Type.String({
  description: 'The token to use to retrieve the next set of results.',
})

export type NextToken = Static<typeof NextTokenSchema>

export const Base64StringSchema = Type.String({
  description:
    '<p>The Base64-encoded string representation of a lens review report.</p> <p>This data can be used to create a PDF file.</p> <p>Only returned by <a>GetConsolidatedReport</a> when <code>PDF</code> format is requested.</p>',
})

export type Base64String = Static<typeof Base64StringSchema>

export const GetConsolidatedReportOutputSchema = Type.Object({
  Metrics: Type.Optional(
    Type.Intersect([
      ConsolidatedReportMetricsSchema,
      Type.Any({
        description:
          '<p>The metrics that make up the consolidated report.</p> <p>Only returned when <code>JSON</code> format is requested.</p>',
      }),
    ]),
  ),
  NextToken: Type.Optional(NextTokenSchema),
  Base64String: Type.Optional(Base64StringSchema),
})

export type GetConsolidatedReportOutput = Static<typeof GetConsolidatedReportOutputSchema>

export const LensNameSchema = Type.String({
  minLength: 1,
  maxLength: 128,
  description: 'The full name of the lens.',
})

export type LensName = Static<typeof LensNameSchema>

export const LensDescriptionSchema = Type.String({
  minLength: 1,
  maxLength: 1024,
  description: 'The description of the lens.',
})

export type LensDescription = Static<typeof LensDescriptionSchema>

export const LensOwnerSchema = Type.String()

export type LensOwner = Static<typeof LensOwnerSchema>

export const ShareInvitationIdSchema = Type.String({ pattern: '[0-9a-f]{32}' })

export type ShareInvitationId = Static<typeof ShareInvitationIdSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const LensSchema = Type.Object(
  {
    LensArn: Type.Optional(
      Type.Intersect([LensArnSchema, Type.Any({ description: 'The ARN of a lens.' })]),
    ),
    LensVersion: Type.Optional(
      Type.Intersect([LensVersionSchema, Type.Any({ description: 'The version of a lens.' })]),
    ),
    Name: Type.Optional(LensNameSchema),
    Description: Type.Optional(LensDescriptionSchema),
    Owner: Type.Optional(
      Type.Intersect([
        LensOwnerSchema,
        Type.Any({ description: 'The Amazon Web Services account ID that owns the lens.' }),
      ]),
    ),
    ShareInvitationId: Type.Optional(
      Type.Intersect([
        ShareInvitationIdSchema,
        Type.Any({ description: 'The ID assigned to the share invitation.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags assigned to the lens.' })]),
    ),
  },
  { description: 'A lens return object.' },
)

export type Lens = Static<typeof LensSchema>

export const GetLensOutputSchema = Type.Object({
  Lens: Type.Optional(
    Type.Intersect([LensSchema, Type.Any({ description: 'A lens return object.' })]),
  ),
})

export type GetLensOutput = Static<typeof GetLensOutputSchema>

export const LensStatusSchema = Type.Union([
  Type.Literal('CURRENT'),
  Type.Literal('NOT_CURRENT'),
  Type.Literal('DEPRECATED'),
  Type.Literal('DELETED'),
  Type.Literal('UNSHARED'),
])

export type LensStatus = Static<typeof LensStatusSchema>

export const PillarNameSchema = Type.String({
  minLength: 1,
  maxLength: 128,
  description: 'The name of the pillar.',
})

export type PillarName = Static<typeof PillarNameSchema>

export const PillarReviewSummarySchema = Type.Object(
  {
    PillarId: Type.Optional(PillarIdSchema),
    PillarName: Type.Optional(PillarNameSchema),
    Notes: Type.Optional(NotesSchema),
    RiskCounts: Type.Optional(RiskCountsSchema),
  },
  { description: 'A pillar review summary of a lens review.' },
)

export type PillarReviewSummary = Static<typeof PillarReviewSummarySchema>

export const PillarReviewSummariesSchema = Type.Array(PillarReviewSummarySchema, {
  description: 'List of pillar review summaries of lens review in a workload.',
})

export type PillarReviewSummaries = Static<typeof PillarReviewSummariesSchema>

export const LensReviewSchema = Type.Object(
  {
    LensAlias: Type.Optional(LensAliasSchema),
    LensArn: Type.Optional(
      Type.Intersect([LensArnSchema, Type.Any({ description: 'The ARN for the lens.' })]),
    ),
    LensVersion: Type.Optional(
      Type.Intersect([LensVersionSchema, Type.Any({ description: 'The version of the lens.' })]),
    ),
    LensName: Type.Optional(LensNameSchema),
    LensStatus: Type.Optional(
      Type.Intersect([LensStatusSchema, Type.Any({ description: 'The status of the lens.' })]),
    ),
    PillarReviewSummaries: Type.Optional(PillarReviewSummariesSchema),
    UpdatedAt: Type.Optional(TimestampSchema),
    Notes: Type.Optional(NotesSchema),
    RiskCounts: Type.Optional(RiskCountsSchema),
    NextToken: Type.Optional(NextTokenSchema),
  },
  { description: 'A lens review of a question.' },
)

export type LensReview = Static<typeof LensReviewSchema>

export const GetLensReviewOutputSchema = Type.Object(
  {
    WorkloadId: Type.Optional(WorkloadIdSchema),
    MilestoneNumber: Type.Optional(MilestoneNumberSchema),
    LensReview: Type.Optional(LensReviewSchema),
  },
  { description: 'Output of a get lens review call.' },
)

export type GetLensReviewOutput = Static<typeof GetLensReviewOutputSchema>

export const LensReviewReportSchema = Type.Object(
  {
    LensAlias: Type.Optional(LensAliasSchema),
    LensArn: Type.Optional(
      Type.Intersect([LensArnSchema, Type.Any({ description: 'The ARN for the lens.' })]),
    ),
    Base64String: Type.Optional(Base64StringSchema),
  },
  { description: 'A report of a lens review.' },
)

export type LensReviewReport = Static<typeof LensReviewReportSchema>

export const GetLensReviewReportOutputSchema = Type.Object(
  {
    WorkloadId: Type.Optional(WorkloadIdSchema),
    MilestoneNumber: Type.Optional(MilestoneNumberSchema),
    LensReviewReport: Type.Optional(LensReviewReportSchema),
  },
  { description: 'Output of a get lens review report call.' },
)

export type GetLensReviewReportOutput = Static<typeof GetLensReviewReportOutputSchema>

export const DifferenceStatusSchema = Type.Union([
  Type.Literal('UPDATED'),
  Type.Literal('NEW'),
  Type.Literal('DELETED'),
])

export type DifferenceStatus = Static<typeof DifferenceStatusSchema>

export const QuestionDifferenceSchema = Type.Object(
  {
    QuestionId: Type.Optional(QuestionIdSchema),
    QuestionTitle: Type.Optional(QuestionTitleSchema),
    DifferenceStatus: Type.Optional(
      Type.Intersect([
        DifferenceStatusSchema,
        Type.Any({ description: 'Indicates the type of change to the question.' }),
      ]),
    ),
  },
  { description: 'A question difference return object.' },
)

export type QuestionDifference = Static<typeof QuestionDifferenceSchema>

export const QuestionDifferencesSchema = Type.Array(QuestionDifferenceSchema)

export type QuestionDifferences = Static<typeof QuestionDifferencesSchema>

export const PillarDifferenceSchema = Type.Object(
  {
    PillarId: Type.Optional(PillarIdSchema),
    PillarName: Type.Optional(PillarNameSchema),
    DifferenceStatus: Type.Optional(
      Type.Intersect([
        DifferenceStatusSchema,
        Type.Any({ description: 'Indicates the type of change to the pillar.' }),
      ]),
    ),
    QuestionDifferences: Type.Optional(
      Type.Intersect([
        QuestionDifferencesSchema,
        Type.Any({ description: 'List of question differences.' }),
      ]),
    ),
  },
  { description: 'A pillar difference return object.' },
)

export type PillarDifference = Static<typeof PillarDifferenceSchema>

export const PillarDifferencesSchema = Type.Array(PillarDifferenceSchema)

export type PillarDifferences = Static<typeof PillarDifferencesSchema>

export const VersionDifferencesSchema = Type.Object(
  {
    PillarDifferences: Type.Optional(
      Type.Intersect([
        PillarDifferencesSchema,
        Type.Any({
          description: 'The differences between the base and latest versions of the lens.',
        }),
      ]),
    ),
  },
  { description: 'The differences between the base and latest versions of the lens.' },
)

export type VersionDifferences = Static<typeof VersionDifferencesSchema>

export const GetLensVersionDifferenceOutputSchema = Type.Object({
  LensAlias: Type.Optional(LensAliasSchema),
  LensArn: Type.Optional(
    Type.Intersect([LensArnSchema, Type.Any({ description: 'The ARN for the lens.' })]),
  ),
  BaseLensVersion: Type.Optional(
    Type.Intersect([LensVersionSchema, Type.Any({ description: 'The base version of the lens.' })]),
  ),
  TargetLensVersion: Type.Optional(
    Type.Intersect([
      LensVersionSchema,
      Type.Any({ description: 'The target lens version for the lens.' }),
    ]),
  ),
  LatestLensVersion: Type.Optional(
    Type.Intersect([
      LensVersionSchema,
      Type.Any({ description: 'The latest version of the lens.' }),
    ]),
  ),
  VersionDifferences: Type.Optional(VersionDifferencesSchema),
})

export type GetLensVersionDifferenceOutput = Static<typeof GetLensVersionDifferenceOutputSchema>

export const MilestoneNameSchema = Type.String({
  minLength: 3,
  maxLength: 100,
  description:
    '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
})

export type MilestoneName = Static<typeof MilestoneNameSchema>

export const WorkloadDescriptionSchema = Type.String({
  minLength: 3,
  maxLength: 250,
  description: 'The description for the workload.',
})

export type WorkloadDescription = Static<typeof WorkloadDescriptionSchema>

export const WorkloadEnvironmentSchema = Type.Union(
  [Type.Literal('PRODUCTION'), Type.Literal('PREPRODUCTION')],
  { description: 'The environment for the workload.' },
)

export type WorkloadEnvironment = Static<typeof WorkloadEnvironmentSchema>

export const WorkloadAccountIdsSchema = Type.Array(AwsAccountIdSchema, {
  maxItems: 100,
  description: 'The list of Amazon Web Services account IDs associated with the workload.',
})

export type WorkloadAccountIds = Static<typeof WorkloadAccountIdsSchema>

export const WorkloadAwsRegionsSchema = Type.Array(AwsRegionSchema, {
  maxItems: 50,
  description:
    'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
})

export type WorkloadAwsRegions = Static<typeof WorkloadAwsRegionsSchema>

export const WorkloadNonAwsRegionsSchema = Type.Array(WorkloadNonAwsRegionSchema, {
  maxItems: 5,
  description: ' The list of non-Amazon Web Services Regions associated with the workload.',
})

export type WorkloadNonAwsRegions = Static<typeof WorkloadNonAwsRegionsSchema>

export const WorkloadArchitecturalDesignSchema = Type.String({
  pattern: '^(|(https?|ftp):\\/\\/[^\\s/$.?#].[^\\s]*)$',
  maxLength: 2048,
  description: 'The URL of the architectural design for the workload.',
})

export type WorkloadArchitecturalDesign = Static<typeof WorkloadArchitecturalDesignSchema>

export const WorkloadReviewOwnerSchema = Type.String({
  minLength: 3,
  maxLength: 255,
  description:
    'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
})

export type WorkloadReviewOwner = Static<typeof WorkloadReviewOwnerSchema>

export const IsReviewOwnerUpdateAcknowledgedSchema = Type.Boolean()

export type IsReviewOwnerUpdateAcknowledged = Static<typeof IsReviewOwnerUpdateAcknowledgedSchema>

export const WorkloadIndustryTypeSchema = Type.String({
  maxLength: 100,
  description:
    '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
})

export type WorkloadIndustryType = Static<typeof WorkloadIndustryTypeSchema>

export const WorkloadIndustrySchema = Type.String({
  maxLength: 100,
  description: 'The industry for the workload.',
})

export type WorkloadIndustry = Static<typeof WorkloadIndustrySchema>

export const WorkloadImprovementStatusSchema = Type.Union(
  [
    Type.Literal('NOT_APPLICABLE'),
    Type.Literal('NOT_STARTED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('COMPLETE'),
    Type.Literal('RISK_ACKNOWLEDGED'),
  ],
  { description: 'The improvement status for a workload.' },
)

export type WorkloadImprovementStatus = Static<typeof WorkloadImprovementStatusSchema>

export const WorkloadPillarPrioritiesSchema = Type.Array(PillarIdSchema, {
  description:
    'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
})

export type WorkloadPillarPriorities = Static<typeof WorkloadPillarPrioritiesSchema>

export const WorkloadLensesSchema = Type.Array(LensAliasSchema, {
  description:
    'The list of lenses associated with the workload. Each lens is identified by its <a>LensSummary$LensAlias</a>.',
})

export type WorkloadLenses = Static<typeof WorkloadLensesSchema>

export const WorkloadDiscoveryConfigSchema = Type.Object(
  {
    TrustedAdvisorIntegrationStatus: Type.Optional(
      Type.Intersect([
        TrustedAdvisorIntegrationStatusSchema,
        Type.Any({
          description:
            'Discovery integration status in respect to Trusted Advisor for the workload.',
        }),
      ]),
    ),
  },
  { description: 'Discovery configuration associated to the workload.' },
)

export type WorkloadDiscoveryConfig = Static<typeof WorkloadDiscoveryConfigSchema>

export const WorkloadApplicationsSchema = Type.Array(ApplicationArnSchema, { maxItems: 1 })

export type WorkloadApplications = Static<typeof WorkloadApplicationsSchema>

export const WorkloadSchema = Type.Object(
  {
    WorkloadId: Type.Optional(WorkloadIdSchema),
    WorkloadArn: Type.Optional(WorkloadArnSchema),
    WorkloadName: Type.Optional(WorkloadNameSchema),
    Description: Type.Optional(WorkloadDescriptionSchema),
    Environment: Type.Optional(WorkloadEnvironmentSchema),
    UpdatedAt: Type.Optional(TimestampSchema),
    AccountIds: Type.Optional(WorkloadAccountIdsSchema),
    AwsRegions: Type.Optional(WorkloadAwsRegionsSchema),
    NonAwsRegions: Type.Optional(WorkloadNonAwsRegionsSchema),
    ArchitecturalDesign: Type.Optional(WorkloadArchitecturalDesignSchema),
    ReviewOwner: Type.Optional(WorkloadReviewOwnerSchema),
    ReviewRestrictionDate: Type.Optional(TimestampSchema),
    IsReviewOwnerUpdateAcknowledged: Type.Optional(
      Type.Intersect([
        IsReviewOwnerUpdateAcknowledgedSchema,
        Type.Any({
          description:
            '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
        }),
      ]),
    ),
    IndustryType: Type.Optional(WorkloadIndustryTypeSchema),
    Industry: Type.Optional(WorkloadIndustrySchema),
    Notes: Type.Optional(NotesSchema),
    ImprovementStatus: Type.Optional(WorkloadImprovementStatusSchema),
    RiskCounts: Type.Optional(RiskCountsSchema),
    PillarPriorities: Type.Optional(WorkloadPillarPrioritiesSchema),
    Lenses: Type.Optional(WorkloadLensesSchema),
    Owner: Type.Optional(AwsAccountIdSchema),
    ShareInvitationId: Type.Optional(
      Type.Intersect([
        ShareInvitationIdSchema,
        Type.Any({ description: 'The ID assigned to the share invitation.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags associated with the workload.' }),
      ]),
    ),
    DiscoveryConfig: Type.Optional(
      Type.Intersect([
        WorkloadDiscoveryConfigSchema,
        Type.Any({ description: 'Discovery configuration associated to the workload.' }),
      ]),
    ),
    Applications: Type.Optional(
      Type.Intersect([
        WorkloadApplicationsSchema,
        Type.Any({
          description: 'List of AppRegistry application ARNs associated to the workload.',
        }),
      ]),
    ),
  },
  { description: 'A workload return object.' },
)

export type Workload = Static<typeof WorkloadSchema>

export const MilestoneSchema = Type.Object(
  {
    MilestoneNumber: Type.Optional(MilestoneNumberSchema),
    MilestoneName: Type.Optional(MilestoneNameSchema),
    RecordedAt: Type.Optional(TimestampSchema),
    Workload: Type.Optional(WorkloadSchema),
  },
  { description: 'A milestone return object.' },
)

export type Milestone = Static<typeof MilestoneSchema>

export const GetMilestoneOutputSchema = Type.Object(
  { WorkloadId: Type.Optional(WorkloadIdSchema), Milestone: Type.Optional(MilestoneSchema) },
  { description: 'Output of a get milestone call.' },
)

export type GetMilestoneOutput = Static<typeof GetMilestoneOutputSchema>

export const GetWorkloadOutputSchema = Type.Object(
  { Workload: Type.Optional(WorkloadSchema) },
  { description: 'Output of a get workload call.' },
)

export type GetWorkloadOutput = Static<typeof GetWorkloadOutputSchema>

export const ImportLensStatusSchema = Type.Union([
  Type.Literal('IN_PROGRESS'),
  Type.Literal('COMPLETE'),
  Type.Literal('ERROR'),
])

export type ImportLensStatus = Static<typeof ImportLensStatusSchema>

export const ImportLensOutputSchema = Type.Object({
  LensArn: Type.Optional(
    Type.Intersect([
      LensArnSchema,
      Type.Any({ description: 'The ARN for the lens that was created or updated.' }),
    ]),
  ),
  Status: Type.Optional(
    Type.Intersect([
      ImportLensStatusSchema,
      Type.Any({ description: 'The status of the imported lens.' }),
    ]),
  ),
})

export type ImportLensOutput = Static<typeof ImportLensOutputSchema>

export const ChoiceAnswerSummarySchema = Type.Object(
  {
    ChoiceId: Type.Optional(ChoiceIdSchema),
    Status: Type.Optional(
      Type.Intersect([ChoiceStatusSchema, Type.Any({ description: 'The status of a choice.' })]),
    ),
    Reason: Type.Optional(
      Type.Intersect([
        ChoiceReasonSchema,
        Type.Any({
          description: 'The reason why a choice is non-applicable to a question in your workload.',
        }),
      ]),
    ),
  },
  { description: 'A choice summary that has been answered on a question in your workload.' },
)

export type ChoiceAnswerSummary = Static<typeof ChoiceAnswerSummarySchema>

export const ChoiceAnswerSummariesSchema = Type.Array(ChoiceAnswerSummarySchema)

export type ChoiceAnswerSummaries = Static<typeof ChoiceAnswerSummariesSchema>

export const AnswerSummarySchema = Type.Object(
  {
    QuestionId: Type.Optional(QuestionIdSchema),
    PillarId: Type.Optional(PillarIdSchema),
    QuestionTitle: Type.Optional(QuestionTitleSchema),
    Choices: Type.Optional(ChoicesSchema),
    SelectedChoices: Type.Optional(SelectedChoicesSchema),
    ChoiceAnswerSummaries: Type.Optional(
      Type.Intersect([
        ChoiceAnswerSummariesSchema,
        Type.Any({ description: 'A list of selected choices to a question in your workload.' }),
      ]),
    ),
    IsApplicable: Type.Optional(IsApplicableSchema),
    Risk: Type.Optional(RiskSchema),
    Reason: Type.Optional(
      Type.Intersect([
        AnswerReasonSchema,
        Type.Any({
          description: 'The reason why a choice is non-applicable to a question in your workload.',
        }),
      ]),
    ),
  },
  { description: 'An answer summary of a lens review in a workload.' },
)

export type AnswerSummary = Static<typeof AnswerSummarySchema>

export const AnswerSummariesSchema = Type.Array(AnswerSummarySchema, {
  description: 'List of answer summaries of lens review in a workload.',
})

export type AnswerSummaries = Static<typeof AnswerSummariesSchema>

export const ListAnswersOutputSchema = Type.Object(
  {
    WorkloadId: Type.Optional(WorkloadIdSchema),
    MilestoneNumber: Type.Optional(MilestoneNumberSchema),
    LensAlias: Type.Optional(LensAliasSchema),
    LensArn: Type.Optional(
      Type.Intersect([LensArnSchema, Type.Any({ description: 'The ARN for the lens.' })]),
    ),
    AnswerSummaries: Type.Optional(AnswerSummariesSchema),
    NextToken: Type.Optional(NextTokenSchema),
  },
  { description: 'Output of a list answers call.' },
)

export type ListAnswersOutput = Static<typeof ListAnswersOutputSchema>

export const CheckIdSchema = Type.String()

export type CheckId = Static<typeof CheckIdSchema>

export const CheckNameSchema = Type.String()

export type CheckName = Static<typeof CheckNameSchema>

export const CheckDescriptionSchema = Type.String()

export type CheckDescription = Static<typeof CheckDescriptionSchema>

export const CheckProviderSchema = Type.Literal('TRUSTED_ADVISOR')

export type CheckProvider = Static<typeof CheckProviderSchema>

export const CheckStatusSchema = Type.Union([
  Type.Literal('OKAY'),
  Type.Literal('WARNING'),
  Type.Literal('ERROR'),
  Type.Literal('NOT_AVAILABLE'),
  Type.Literal('FETCH_FAILED'),
])

export type CheckStatus = Static<typeof CheckStatusSchema>

export const FlaggedResourcesSchema = Type.Integer({ minimum: 1, maximum: 9999 })

export type FlaggedResources = Static<typeof FlaggedResourcesSchema>

export const CheckFailureReasonSchema = Type.Union([
  Type.Literal('ASSUME_ROLE_ERROR'),
  Type.Literal('ACCESS_DENIED'),
  Type.Literal('UNKNOWN_ERROR'),
  Type.Literal('PREMIUM_SUPPORT_REQUIRED'),
])

export type CheckFailureReason = Static<typeof CheckFailureReasonSchema>

export const CheckDetailSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([CheckIdSchema, Type.Any({ description: 'Trusted Advisor check ID.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([CheckNameSchema, Type.Any({ description: 'Trusted Advisor check name.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        CheckDescriptionSchema,
        Type.Any({ description: 'Trusted Advisor check description.' }),
      ]),
    ),
    Provider: Type.Optional(
      Type.Intersect([
        CheckProviderSchema,
        Type.Any({ description: 'Provider of the check related to the best practice.' }),
      ]),
    ),
    LensArn: Type.Optional(
      Type.Intersect([
        LensArnSchema,
        Type.Any({ description: 'Well-Architected Lens ARN associated to the check.' }),
      ]),
    ),
    PillarId: Type.Optional(PillarIdSchema),
    QuestionId: Type.Optional(QuestionIdSchema),
    ChoiceId: Type.Optional(ChoiceIdSchema),
    Status: Type.Optional(
      Type.Intersect([
        CheckStatusSchema,
        Type.Any({ description: 'Status associated to the check.' }),
      ]),
    ),
    AccountId: Type.Optional(AwsAccountIdSchema),
    FlaggedResources: Type.Optional(
      Type.Intersect([
        FlaggedResourcesSchema,
        Type.Any({ description: 'Count of flagged resources associated to the check.' }),
      ]),
    ),
    Reason: Type.Optional(
      Type.Intersect([
        CheckFailureReasonSchema,
        Type.Any({ description: 'Reason associated to the check.' }),
      ]),
    ),
    UpdatedAt: Type.Optional(TimestampSchema),
  },
  {
    description:
      'Account details for a Well-Architected best practice in relation to Trusted Advisor checks.',
  },
)

export type CheckDetail = Static<typeof CheckDetailSchema>

export const CheckDetailsSchema = Type.Array(CheckDetailSchema)

export type CheckDetails = Static<typeof CheckDetailsSchema>

export const ListCheckDetailsOutputSchema = Type.Object({
  CheckDetails: Type.Optional(
    Type.Intersect([
      CheckDetailsSchema,
      Type.Any({
        description:
          'The details about the Trusted Advisor checks related to the Well-Architected best practice.',
      }),
    ]),
  ),
  NextToken: Type.Optional(NextTokenSchema),
})

export type ListCheckDetailsOutput = Static<typeof ListCheckDetailsOutputSchema>

export const CheckStatusCountSchema = Type.Integer({ minimum: 1, maximum: 101 })

export type CheckStatusCount = Static<typeof CheckStatusCountSchema>

export const AccountSummarySchema = Type.Record(Type.String(), CheckStatusCountSchema, {
  description:
    'Account summary for a Well-Architected best practice in relation to Trusted Advisor checks.',
})

export type AccountSummary = Static<typeof AccountSummarySchema>

export const CheckSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([CheckIdSchema, Type.Any({ description: 'Trusted Advisor check ID.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([CheckNameSchema, Type.Any({ description: 'Trusted Advisor check name.' })]),
    ),
    Provider: Type.Optional(
      Type.Intersect([
        CheckProviderSchema,
        Type.Any({ description: 'Provider of the check related to the best practice.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        CheckDescriptionSchema,
        Type.Any({ description: 'Trusted Advisor check description.' }),
      ]),
    ),
    UpdatedAt: Type.Optional(TimestampSchema),
    LensArn: Type.Optional(
      Type.Intersect([
        LensArnSchema,
        Type.Any({ description: 'Well-Architected Lens ARN associated to the check.' }),
      ]),
    ),
    PillarId: Type.Optional(PillarIdSchema),
    QuestionId: Type.Optional(QuestionIdSchema),
    ChoiceId: Type.Optional(ChoiceIdSchema),
    Status: Type.Optional(
      Type.Intersect([
        CheckStatusSchema,
        Type.Any({ description: 'Status associated to the check.' }),
      ]),
    ),
    AccountSummary: Type.Optional(
      Type.Intersect([
        AccountSummarySchema,
        Type.Any({ description: 'Account summary associated to the check.' }),
      ]),
    ),
  },
  { description: 'Trusted Advisor check summary.' },
)

export type CheckSummary = Static<typeof CheckSummarySchema>

export const CheckSummariesSchema = Type.Array(CheckSummarySchema)

export type CheckSummaries = Static<typeof CheckSummariesSchema>

export const ListCheckSummariesOutputSchema = Type.Object({
  CheckSummaries: Type.Optional(
    Type.Intersect([
      CheckSummariesSchema,
      Type.Any({
        description:
          'List of Trusted Advisor summaries related to the Well-Architected best practice.',
      }),
    ]),
  ),
  NextToken: Type.Optional(NextTokenSchema),
})

export type ListCheckSummariesOutput = Static<typeof ListCheckSummariesOutputSchema>

export const ChoiceImprovementPlanSchema = Type.Object(
  {
    ChoiceId: Type.Optional(ChoiceIdSchema),
    DisplayText: Type.Optional(
      Type.Intersect([
        DisplayTextSchema,
        Type.Any({ description: 'The display text for the improvement plan.' }),
      ]),
    ),
    ImprovementPlanUrl: Type.Optional(ImprovementPlanUrlSchema),
  },
  { description: 'The choice level improvement plan.' },
)

export type ChoiceImprovementPlan = Static<typeof ChoiceImprovementPlanSchema>

export const ChoiceImprovementPlansSchema = Type.Array(ChoiceImprovementPlanSchema)

export type ChoiceImprovementPlans = Static<typeof ChoiceImprovementPlansSchema>

export const ImprovementSummarySchema = Type.Object(
  {
    QuestionId: Type.Optional(QuestionIdSchema),
    PillarId: Type.Optional(PillarIdSchema),
    QuestionTitle: Type.Optional(QuestionTitleSchema),
    Risk: Type.Optional(RiskSchema),
    ImprovementPlanUrl: Type.Optional(ImprovementPlanUrlSchema),
    ImprovementPlans: Type.Optional(
      Type.Intersect([
        ChoiceImprovementPlansSchema,
        Type.Any({ description: 'The improvement plan details.' }),
      ]),
    ),
  },
  { description: 'An improvement summary of a lens review in a workload.' },
)

export type ImprovementSummary = Static<typeof ImprovementSummarySchema>

export const ImprovementSummariesSchema = Type.Array(ImprovementSummarySchema, {
  description: 'List of improvement summaries of lens review in a workload.',
})

export type ImprovementSummaries = Static<typeof ImprovementSummariesSchema>

export const ListLensReviewImprovementsOutputSchema = Type.Object(
  {
    WorkloadId: Type.Optional(WorkloadIdSchema),
    MilestoneNumber: Type.Optional(MilestoneNumberSchema),
    LensAlias: Type.Optional(LensAliasSchema),
    LensArn: Type.Optional(
      Type.Intersect([LensArnSchema, Type.Any({ description: 'The ARN for the lens.' })]),
    ),
    ImprovementSummaries: Type.Optional(ImprovementSummariesSchema),
    NextToken: Type.Optional(NextTokenSchema),
  },
  { description: 'Output of a list lens review improvements call.' },
)

export type ListLensReviewImprovementsOutput = Static<typeof ListLensReviewImprovementsOutputSchema>

export const LensReviewSummarySchema = Type.Object(
  {
    LensAlias: Type.Optional(LensAliasSchema),
    LensArn: Type.Optional(
      Type.Intersect([LensArnSchema, Type.Any({ description: 'The ARN for the lens.' })]),
    ),
    LensVersion: Type.Optional(
      Type.Intersect([LensVersionSchema, Type.Any({ description: 'The version of the lens.' })]),
    ),
    LensName: Type.Optional(LensNameSchema),
    LensStatus: Type.Optional(
      Type.Intersect([LensStatusSchema, Type.Any({ description: 'The status of the lens.' })]),
    ),
    UpdatedAt: Type.Optional(TimestampSchema),
    RiskCounts: Type.Optional(RiskCountsSchema),
  },
  { description: 'A lens review summary of a workload.' },
)

export type LensReviewSummary = Static<typeof LensReviewSummarySchema>

export const LensReviewSummariesSchema = Type.Array(LensReviewSummarySchema, {
  description: 'List of lens summaries of lens reviews of a workload.',
})

export type LensReviewSummaries = Static<typeof LensReviewSummariesSchema>

export const ListLensReviewsOutputSchema = Type.Object(
  {
    WorkloadId: Type.Optional(WorkloadIdSchema),
    MilestoneNumber: Type.Optional(MilestoneNumberSchema),
    LensReviewSummaries: Type.Optional(LensReviewSummariesSchema),
    NextToken: Type.Optional(NextTokenSchema),
  },
  { description: 'Output of a list lens reviews call.' },
)

export type ListLensReviewsOutput = Static<typeof ListLensReviewsOutputSchema>

export const SharedWithSchema = Type.String({
  minLength: 12,
  maxLength: 2048,
  description:
    'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
})

export type SharedWith = Static<typeof SharedWithSchema>

export const ShareStatusSchema = Type.Union(
  [
    Type.Literal('ACCEPTED'),
    Type.Literal('REJECTED'),
    Type.Literal('PENDING'),
    Type.Literal('REVOKED'),
    Type.Literal('EXPIRED'),
    Type.Literal('ASSOCIATING'),
    Type.Literal('ASSOCIATED'),
    Type.Literal('FAILED'),
  ],
  { description: 'The status of a workload share.' },
)

export type ShareStatus = Static<typeof ShareStatusSchema>

export const StatusMessageSchema = Type.String({ minLength: 1, maxLength: 512 })

export type StatusMessage = Static<typeof StatusMessageSchema>

export const LensShareSummarySchema = Type.Object(
  {
    ShareId: Type.Optional(ShareIdSchema),
    SharedWith: Type.Optional(SharedWithSchema),
    Status: Type.Optional(ShareStatusSchema),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({ description: 'Optional message to compliment the Status field.' }),
      ]),
    ),
  },
  { description: 'A lens share summary return object.' },
)

export type LensShareSummary = Static<typeof LensShareSummarySchema>

export const LensShareSummariesSchema = Type.Array(LensShareSummarySchema)

export type LensShareSummaries = Static<typeof LensShareSummariesSchema>

export const ListLensSharesOutputSchema = Type.Object({
  LensShareSummaries: Type.Optional(
    Type.Intersect([
      LensShareSummariesSchema,
      Type.Any({ description: 'A list of lens share summaries.' }),
    ]),
  ),
  NextToken: Type.Optional(NextTokenSchema),
})

export type ListLensSharesOutput = Static<typeof ListLensSharesOutputSchema>

export const LensTypeSchema = Type.Union([
  Type.Literal('AWS_OFFICIAL'),
  Type.Literal('CUSTOM_SHARED'),
  Type.Literal('CUSTOM_SELF'),
])

export type LensType = Static<typeof LensTypeSchema>

export const LensSummarySchema = Type.Object(
  {
    LensArn: Type.Optional(
      Type.Intersect([LensArnSchema, Type.Any({ description: 'The ARN of the lens.' })]),
    ),
    LensAlias: Type.Optional(LensAliasSchema),
    LensName: Type.Optional(LensNameSchema),
    LensType: Type.Optional(
      Type.Intersect([LensTypeSchema, Type.Any({ description: 'The type of the lens.' })]),
    ),
    Description: Type.Optional(LensDescriptionSchema),
    CreatedAt: Type.Optional(TimestampSchema),
    UpdatedAt: Type.Optional(TimestampSchema),
    LensVersion: Type.Optional(
      Type.Intersect([LensVersionSchema, Type.Any({ description: 'The version of the lens.' })]),
    ),
    Owner: Type.Optional(AwsAccountIdSchema),
    LensStatus: Type.Optional(
      Type.Intersect([LensStatusSchema, Type.Any({ description: 'The status of the lens.' })]),
    ),
  },
  { description: 'A lens summary of a lens.' },
)

export type LensSummary = Static<typeof LensSummarySchema>

export const LensSummariesSchema = Type.Array(LensSummarySchema, {
  description: 'List of lens summaries of available lenses.',
})

export type LensSummaries = Static<typeof LensSummariesSchema>

export const ListLensesOutputSchema = Type.Object(
  { LensSummaries: Type.Optional(LensSummariesSchema), NextToken: Type.Optional(NextTokenSchema) },
  { description: 'Output of a list lenses call.' },
)

export type ListLensesOutput = Static<typeof ListLensesOutputSchema>

export const WorkloadSummarySchema = Type.Object(
  {
    WorkloadId: Type.Optional(WorkloadIdSchema),
    WorkloadArn: Type.Optional(WorkloadArnSchema),
    WorkloadName: Type.Optional(WorkloadNameSchema),
    Owner: Type.Optional(AwsAccountIdSchema),
    UpdatedAt: Type.Optional(TimestampSchema),
    Lenses: Type.Optional(WorkloadLensesSchema),
    RiskCounts: Type.Optional(RiskCountsSchema),
    ImprovementStatus: Type.Optional(WorkloadImprovementStatusSchema),
  },
  { description: 'A workload summary return object.' },
)

export type WorkloadSummary = Static<typeof WorkloadSummarySchema>

export const MilestoneSummarySchema = Type.Object(
  {
    MilestoneNumber: Type.Optional(MilestoneNumberSchema),
    MilestoneName: Type.Optional(MilestoneNameSchema),
    RecordedAt: Type.Optional(TimestampSchema),
    WorkloadSummary: Type.Optional(WorkloadSummarySchema),
  },
  { description: 'A milestone summary return object.' },
)

export type MilestoneSummary = Static<typeof MilestoneSummarySchema>

export const MilestoneSummariesSchema = Type.Array(MilestoneSummarySchema, {
  description: 'A list of milestone summaries.',
})

export type MilestoneSummaries = Static<typeof MilestoneSummariesSchema>

export const ListMilestonesOutputSchema = Type.Object(
  {
    WorkloadId: Type.Optional(WorkloadIdSchema),
    MilestoneSummaries: Type.Optional(MilestoneSummariesSchema),
    NextToken: Type.Optional(NextTokenSchema),
  },
  { description: 'Output of a list milestones call.' },
)

export type ListMilestonesOutput = Static<typeof ListMilestonesOutputSchema>

export const NotificationTypeSchema = Type.Union([
  Type.Literal('LENS_VERSION_UPGRADED'),
  Type.Literal('LENS_VERSION_DEPRECATED'),
])

export type NotificationType = Static<typeof NotificationTypeSchema>

export const LensUpgradeSummarySchema = Type.Object(
  {
    WorkloadId: Type.Optional(WorkloadIdSchema),
    WorkloadName: Type.Optional(WorkloadNameSchema),
    LensAlias: Type.Optional(LensAliasSchema),
    LensArn: Type.Optional(
      Type.Intersect([LensArnSchema, Type.Any({ description: 'The ARN for the lens.' })]),
    ),
    CurrentLensVersion: Type.Optional(
      Type.Intersect([
        LensVersionSchema,
        Type.Any({ description: 'The current version of the lens.' }),
      ]),
    ),
    LatestLensVersion: Type.Optional(
      Type.Intersect([
        LensVersionSchema,
        Type.Any({ description: 'The latest version of the lens.' }),
      ]),
    ),
  },
  { description: 'Lens upgrade summary return object.' },
)

export type LensUpgradeSummary = Static<typeof LensUpgradeSummarySchema>

export const NotificationSummarySchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        NotificationTypeSchema,
        Type.Any({ description: 'The type of notification.' }),
      ]),
    ),
    LensUpgradeSummary: Type.Optional(
      Type.Intersect([
        LensUpgradeSummarySchema,
        Type.Any({ description: 'Summary of lens upgrade.' }),
      ]),
    ),
  },
  { description: 'A notification summary return object.' },
)

export type NotificationSummary = Static<typeof NotificationSummarySchema>

export const NotificationSummariesSchema = Type.Array(NotificationSummarySchema)

export type NotificationSummaries = Static<typeof NotificationSummariesSchema>

export const ListNotificationsOutputSchema = Type.Object({
  NotificationSummaries: Type.Optional(
    Type.Intersect([
      NotificationSummariesSchema,
      Type.Any({ description: 'List of lens notification summaries in a workload.' }),
    ]),
  ),
  NextToken: Type.Optional(NextTokenSchema),
})

export type ListNotificationsOutput = Static<typeof ListNotificationsOutputSchema>

export const PermissionTypeSchema = Type.Union(
  [Type.Literal('READONLY'), Type.Literal('CONTRIBUTOR')],
  { description: 'Permission granted on a workload share.' },
)

export type PermissionType = Static<typeof PermissionTypeSchema>

export const ShareResourceTypeSchema = Type.Union([Type.Literal('WORKLOAD'), Type.Literal('LENS')])

export type ShareResourceType = Static<typeof ShareResourceTypeSchema>

export const ShareInvitationSummarySchema = Type.Object(
  {
    ShareInvitationId: Type.Optional(
      Type.Intersect([
        ShareInvitationIdSchema,
        Type.Any({ description: 'The ID assigned to the share invitation.' }),
      ]),
    ),
    SharedBy: Type.Optional(AwsAccountIdSchema),
    SharedWith: Type.Optional(SharedWithSchema),
    PermissionType: Type.Optional(PermissionTypeSchema),
    ShareResourceType: Type.Optional(
      Type.Intersect([
        ShareResourceTypeSchema,
        Type.Any({ description: 'The resource type of the share invitation.' }),
      ]),
    ),
    WorkloadName: Type.Optional(WorkloadNameSchema),
    WorkloadId: Type.Optional(WorkloadIdSchema),
    LensName: Type.Optional(LensNameSchema),
    LensArn: Type.Optional(
      Type.Intersect([LensArnSchema, Type.Any({ description: 'The ARN for the lens.' })]),
    ),
  },
  { description: 'A share invitation summary return object.' },
)

export type ShareInvitationSummary = Static<typeof ShareInvitationSummarySchema>

export const ShareInvitationSummariesSchema = Type.Array(ShareInvitationSummarySchema)

export type ShareInvitationSummaries = Static<typeof ShareInvitationSummariesSchema>

export const ListShareInvitationsOutputSchema = Type.Object(
  {
    ShareInvitationSummaries: Type.Optional(
      Type.Intersect([
        ShareInvitationSummariesSchema,
        Type.Any({ description: 'List of share invitation summaries in a workload.' }),
      ]),
    ),
    NextToken: Type.Optional(NextTokenSchema),
  },
  { description: 'Input for List Share Invitations' },
)

export type ListShareInvitationsOutput = Static<typeof ListShareInvitationsOutputSchema>

export const ListTagsForResourceOutputSchema = Type.Object({
  Tags: Type.Optional(
    Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags for the resource.' })]),
  ),
})

export type ListTagsForResourceOutput = Static<typeof ListTagsForResourceOutputSchema>

export const WorkloadShareSummarySchema = Type.Object(
  {
    ShareId: Type.Optional(ShareIdSchema),
    SharedWith: Type.Optional(SharedWithSchema),
    PermissionType: Type.Optional(PermissionTypeSchema),
    Status: Type.Optional(ShareStatusSchema),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({ description: 'Optional message to compliment the Status field.' }),
      ]),
    ),
  },
  { description: 'A workload share summary return object.' },
)

export type WorkloadShareSummary = Static<typeof WorkloadShareSummarySchema>

export const WorkloadShareSummariesSchema = Type.Array(WorkloadShareSummarySchema, {
  description: 'A list of workload share summaries.',
})

export type WorkloadShareSummaries = Static<typeof WorkloadShareSummariesSchema>

export const ListWorkloadSharesOutputSchema = Type.Object(
  {
    WorkloadId: Type.Optional(WorkloadIdSchema),
    WorkloadShareSummaries: Type.Optional(WorkloadShareSummariesSchema),
    NextToken: Type.Optional(NextTokenSchema),
  },
  { description: 'Input for List Workload Share' },
)

export type ListWorkloadSharesOutput = Static<typeof ListWorkloadSharesOutputSchema>

export const WorkloadSummariesSchema = Type.Array(WorkloadSummarySchema, {
  description: 'A list of workload summaries.',
})

export type WorkloadSummaries = Static<typeof WorkloadSummariesSchema>

export const ListWorkloadsOutputSchema = Type.Object(
  {
    WorkloadSummaries: Type.Optional(WorkloadSummariesSchema),
    NextToken: Type.Optional(NextTokenSchema),
  },
  { description: 'Output of a list workloads call.' },
)

export type ListWorkloadsOutput = Static<typeof ListWorkloadsOutputSchema>

export const TagResourceOutputSchema = Type.Object({})

export type TagResourceOutput = Static<typeof TagResourceOutputSchema>

export const UntagResourceOutputSchema = Type.Object({})

export type UntagResourceOutput = Static<typeof UntagResourceOutputSchema>

export const TagKeySchema = Type.String({ minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const UpdateAnswerOutputSchema = Type.Object(
  {
    WorkloadId: Type.Optional(WorkloadIdSchema),
    LensAlias: Type.Optional(LensAliasSchema),
    LensArn: Type.Optional(
      Type.Intersect([LensArnSchema, Type.Any({ description: 'The ARN for the lens.' })]),
    ),
    Answer: Type.Optional(AnswerSchema),
  },
  { description: 'Output of a update answer call.' },
)

export type UpdateAnswerOutput = Static<typeof UpdateAnswerOutputSchema>

export const ChoiceUpdateSchema = Type.Object(
  {
    Status: Type.Intersect([
      ChoiceStatusSchema,
      Type.Any({ description: 'The status of a choice.' }),
    ]),
    Reason: Type.Optional(
      Type.Intersect([
        ChoiceReasonSchema,
        Type.Any({
          description: 'The reason why a choice is non-applicable to a question in your workload.',
        }),
      ]),
    ),
    Notes: Type.Optional(
      Type.Intersect([
        ChoiceNotesSchema,
        Type.Any({ description: 'The notes associated with a choice.' }),
      ]),
    ),
  },
  { description: 'A list of choices to be updated.' },
)

export type ChoiceUpdate = Static<typeof ChoiceUpdateSchema>

export const UpdateLensReviewOutputSchema = Type.Object(
  { WorkloadId: Type.Optional(WorkloadIdSchema), LensReview: Type.Optional(LensReviewSchema) },
  { description: 'Output of a update lens review call.' },
)

export type UpdateLensReviewOutput = Static<typeof UpdateLensReviewOutputSchema>

export const ShareInvitationSchema = Type.Object(
  {
    ShareInvitationId: Type.Optional(
      Type.Intersect([
        ShareInvitationIdSchema,
        Type.Any({ description: 'The ID assigned to the share invitation.' }),
      ]),
    ),
    ShareResourceType: Type.Optional(
      Type.Intersect([
        ShareResourceTypeSchema,
        Type.Any({ description: 'The resource type of the share invitation.' }),
      ]),
    ),
    WorkloadId: Type.Optional(WorkloadIdSchema),
    LensAlias: Type.Optional(LensAliasSchema),
    LensArn: Type.Optional(
      Type.Intersect([LensArnSchema, Type.Any({ description: 'The ARN for the lens.' })]),
    ),
  },
  { description: 'The share invitation.' },
)

export type ShareInvitation = Static<typeof ShareInvitationSchema>

export const UpdateShareInvitationOutputSchema = Type.Object({
  ShareInvitation: Type.Optional(
    Type.Intersect([
      ShareInvitationSchema,
      Type.Any({ description: 'The updated workload or custom lens share invitation.' }),
    ]),
  ),
})

export type UpdateShareInvitationOutput = Static<typeof UpdateShareInvitationOutputSchema>

export const UpdateWorkloadOutputSchema = Type.Object(
  { Workload: Type.Optional(WorkloadSchema) },
  { description: 'Output of an update workload call.' },
)

export type UpdateWorkloadOutput = Static<typeof UpdateWorkloadOutputSchema>

export const WorkloadShareSchema = Type.Object(
  {
    ShareId: Type.Optional(ShareIdSchema),
    SharedBy: Type.Optional(AwsAccountIdSchema),
    SharedWith: Type.Optional(SharedWithSchema),
    PermissionType: Type.Optional(PermissionTypeSchema),
    Status: Type.Optional(ShareStatusSchema),
    WorkloadName: Type.Optional(WorkloadNameSchema),
    WorkloadId: Type.Optional(WorkloadIdSchema),
  },
  { description: 'A workload share return object.' },
)

export type WorkloadShare = Static<typeof WorkloadShareSchema>

export const UpdateWorkloadShareOutputSchema = Type.Object(
  {
    WorkloadId: Type.Optional(WorkloadIdSchema),
    WorkloadShare: Type.Optional(WorkloadShareSchema),
  },
  { description: 'Input for Update Workload Share' },
)

export type UpdateWorkloadShareOutput = Static<typeof UpdateWorkloadShareOutputSchema>

export const LensAliasesSchema = Type.Array(LensAliasSchema, {
  minItems: 1,
  description:
    '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
})

export type LensAliases = Static<typeof LensAliasesSchema>

export const AssociateLensesInputSchema = Type.Object(
  { LensAliases: LensAliasesSchema },
  { description: 'Input to associate lens reviews.' },
)

export type AssociateLensesInput = Static<typeof AssociateLensesInputSchema>

export const ChoiceUpdatesSchema = Type.Record(Type.String(), ChoiceUpdateSchema)

export type ChoiceUpdates = Static<typeof ChoiceUpdatesSchema>

export const ClientRequestTokenSchema = Type.String({
  description:
    '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const CreateLensShareInputSchema = Type.Object({
  SharedWith: SharedWithSchema,
  ClientRequestToken: ClientRequestTokenSchema,
})

export type CreateLensShareInput = Static<typeof CreateLensShareInputSchema>

export const IsMajorVersionSchema = Type.Boolean()

export type IsMajorVersion = Static<typeof IsMajorVersionSchema>

export const CreateLensVersionInputSchema = Type.Object({
  LensVersion: Type.Intersect([
    LensVersionSchema,
    Type.Any({ description: 'The version of the lens being created.' }),
  ]),
  IsMajorVersion: Type.Optional(
    Type.Intersect([
      IsMajorVersionSchema,
      Type.Any({ description: 'Set to true if this new major lens version.' }),
    ]),
  ),
  ClientRequestToken: ClientRequestTokenSchema,
})

export type CreateLensVersionInput = Static<typeof CreateLensVersionInputSchema>

export const CreateMilestoneInputSchema = Type.Object(
  { MilestoneName: MilestoneNameSchema, ClientRequestToken: ClientRequestTokenSchema },
  { description: 'Input for milestone creation.' },
)

export type CreateMilestoneInput = Static<typeof CreateMilestoneInputSchema>

export const CreateWorkloadInputSchema = Type.Object(
  {
    WorkloadName: WorkloadNameSchema,
    Description: WorkloadDescriptionSchema,
    Environment: WorkloadEnvironmentSchema,
    AccountIds: Type.Optional(WorkloadAccountIdsSchema),
    AwsRegions: Type.Optional(WorkloadAwsRegionsSchema),
    NonAwsRegions: Type.Optional(WorkloadNonAwsRegionsSchema),
    PillarPriorities: Type.Optional(WorkloadPillarPrioritiesSchema),
    ArchitecturalDesign: Type.Optional(WorkloadArchitecturalDesignSchema),
    ReviewOwner: Type.Optional(WorkloadReviewOwnerSchema),
    IndustryType: Type.Optional(WorkloadIndustryTypeSchema),
    Industry: Type.Optional(WorkloadIndustrySchema),
    Lenses: WorkloadLensesSchema,
    Notes: Type.Optional(NotesSchema),
    ClientRequestToken: ClientRequestTokenSchema,
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags to be associated with the workload.' }),
      ]),
    ),
    DiscoveryConfig: Type.Optional(
      Type.Intersect([
        WorkloadDiscoveryConfigSchema,
        Type.Any({
          description:
            'Well-Architected discovery configuration settings associated to the workload.',
        }),
      ]),
    ),
    Applications: Type.Optional(
      Type.Intersect([
        WorkloadApplicationsSchema,
        Type.Any({
          description: 'List of AppRegistry application ARNs associated to the workload.',
        }),
      ]),
    ),
  },
  { description: 'Input for workload creation.' },
)

export type CreateWorkloadInput = Static<typeof CreateWorkloadInputSchema>

export const CreateWorkloadShareInputSchema = Type.Object(
  {
    SharedWith: SharedWithSchema,
    PermissionType: PermissionTypeSchema,
    ClientRequestToken: ClientRequestTokenSchema,
  },
  { description: 'Input for Create Workload Share' },
)

export type CreateWorkloadShareInput = Static<typeof CreateWorkloadShareInputSchema>

export const LensStatusTypeSchema = Type.Union([
  Type.Literal('ALL'),
  Type.Literal('DRAFT'),
  Type.Literal('PUBLISHED'),
])

export type LensStatusType = Static<typeof LensStatusTypeSchema>

export const DeleteLensInputSchema = Type.Object({})

export type DeleteLensInput = Static<typeof DeleteLensInputSchema>

export const DeleteLensShareInputSchema = Type.Object({})

export type DeleteLensShareInput = Static<typeof DeleteLensShareInputSchema>

export const DeleteWorkloadInputSchema = Type.Object(
  {},
  { description: 'Input for workload deletion.' },
)

export type DeleteWorkloadInput = Static<typeof DeleteWorkloadInputSchema>

export const DeleteWorkloadShareInputSchema = Type.Object(
  {},
  { description: 'Input for Delete Workload Share' },
)

export type DeleteWorkloadShareInput = Static<typeof DeleteWorkloadShareInputSchema>

export const DisassociateLensesInputSchema = Type.Object(
  { LensAliases: LensAliasesSchema },
  { description: 'Input to disassociate lens reviews.' },
)

export type DisassociateLensesInput = Static<typeof DisassociateLensesInputSchema>

export const ExportLensInputSchema = Type.Object({})

export type ExportLensInput = Static<typeof ExportLensInputSchema>

export const GetAnswerInputSchema = Type.Object({}, { description: 'Input to get answer.' })

export type GetAnswerInput = Static<typeof GetAnswerInputSchema>

export const ReportFormatSchema = Type.Union([Type.Literal('PDF'), Type.Literal('JSON')])

export type ReportFormat = Static<typeof ReportFormatSchema>

export const IncludeSharedResourcesSchema = Type.Boolean()

export type IncludeSharedResources = Static<typeof IncludeSharedResourcesSchema>

export const GetConsolidatedReportMaxResultsSchema = Type.Integer({ minimum: 1, maximum: 15 })

export type GetConsolidatedReportMaxResults = Static<typeof GetConsolidatedReportMaxResultsSchema>

export const GetConsolidatedReportInputSchema = Type.Object({})

export type GetConsolidatedReportInput = Static<typeof GetConsolidatedReportInputSchema>

export const GetLensInputSchema = Type.Object({})

export type GetLensInput = Static<typeof GetLensInputSchema>

export const GetLensReviewInputSchema = Type.Object(
  {},
  { description: 'Input to get lens review.' },
)

export type GetLensReviewInput = Static<typeof GetLensReviewInputSchema>

export const GetLensReviewReportInputSchema = Type.Object(
  {},
  { description: 'Input to get lens review report.' },
)

export type GetLensReviewReportInput = Static<typeof GetLensReviewReportInputSchema>

export const GetLensVersionDifferenceInputSchema = Type.Object({})

export type GetLensVersionDifferenceInput = Static<typeof GetLensVersionDifferenceInputSchema>

export const GetMilestoneInputSchema = Type.Object({}, { description: 'Input to get a milestone.' })

export type GetMilestoneInput = Static<typeof GetMilestoneInputSchema>

export const GetWorkloadInputSchema = Type.Object({}, { description: 'Input to get a workload.' })

export type GetWorkloadInput = Static<typeof GetWorkloadInputSchema>

export const ImportLensInputSchema = Type.Object({
  LensAlias: Type.Optional(LensAliasSchema),
  JSONString: Type.Intersect([
    LensJSONSchema,
    Type.Any({ description: 'The JSON representation of a lens.' }),
  ]),
  ClientRequestToken: ClientRequestTokenSchema,
  Tags: Type.Optional(
    Type.Intersect([TagMapSchema, Type.Any({ description: 'Tags to associate to a lens.' })]),
  ),
})

export type ImportLensInput = Static<typeof ImportLensInputSchema>

export const LensNamePrefixSchema = Type.String({ maxLength: 100 })

export type LensNamePrefix = Static<typeof LensNamePrefixSchema>

export const ListAnswersMaxResultsSchema = Type.Integer({ minimum: 1, maximum: 50 })

export type ListAnswersMaxResults = Static<typeof ListAnswersMaxResultsSchema>

export const ListAnswersInputSchema = Type.Object({}, { description: 'Input to list answers.' })

export type ListAnswersInput = Static<typeof ListAnswersInputSchema>

export const MaxResultsSchema = Type.Integer({
  minimum: 1,
  maximum: 50,
  description: 'The maximum number of results to return for this request.',
})

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListCheckDetailsInputSchema = Type.Object({
  NextToken: Type.Optional(NextTokenSchema),
  MaxResults: Type.Optional(MaxResultsSchema),
  LensArn: Type.Intersect([LensArnSchema, Type.Any({ description: 'Well-Architected Lens ARN.' })]),
  PillarId: PillarIdSchema,
  QuestionId: QuestionIdSchema,
  ChoiceId: ChoiceIdSchema,
})

export type ListCheckDetailsInput = Static<typeof ListCheckDetailsInputSchema>

export const ListCheckSummariesInputSchema = Type.Object({
  NextToken: Type.Optional(NextTokenSchema),
  MaxResults: Type.Optional(MaxResultsSchema),
  LensArn: Type.Intersect([LensArnSchema, Type.Any({ description: 'Well-Architected Lens ARN.' })]),
  PillarId: PillarIdSchema,
  QuestionId: QuestionIdSchema,
  ChoiceId: ChoiceIdSchema,
})

export type ListCheckSummariesInput = Static<typeof ListCheckSummariesInputSchema>

export const ListLensReviewImprovementsMaxResultsSchema = Type.Integer({ minimum: 1, maximum: 100 })

export type ListLensReviewImprovementsMaxResults = Static<
  typeof ListLensReviewImprovementsMaxResultsSchema
>

export const ListLensReviewImprovementsInputSchema = Type.Object(
  {},
  { description: 'Input to list lens review improvements.' },
)

export type ListLensReviewImprovementsInput = Static<typeof ListLensReviewImprovementsInputSchema>

export const ListLensReviewsInputSchema = Type.Object(
  {},
  { description: 'Input to list lens reviews.' },
)

export type ListLensReviewsInput = Static<typeof ListLensReviewsInputSchema>

export const SharedWithPrefixSchema = Type.String({ maxLength: 100 })

export type SharedWithPrefix = Static<typeof SharedWithPrefixSchema>

export const ListWorkloadSharesMaxResultsSchema = Type.Integer({ minimum: 1, maximum: 50 })

export type ListWorkloadSharesMaxResults = Static<typeof ListWorkloadSharesMaxResultsSchema>

export const ListLensSharesInputSchema = Type.Object({})

export type ListLensSharesInput = Static<typeof ListLensSharesInputSchema>

export const ListLensesInputSchema = Type.Object({}, { description: 'Input to list lenses.' })

export type ListLensesInput = Static<typeof ListLensesInputSchema>

export const ListMilestonesInputSchema = Type.Object(
  { NextToken: Type.Optional(NextTokenSchema), MaxResults: Type.Optional(MaxResultsSchema) },
  { description: 'Input to list all milestones for a workload.' },
)

export type ListMilestonesInput = Static<typeof ListMilestonesInputSchema>

export const ListNotificationsMaxResultsSchema = Type.Integer({ minimum: 1, maximum: 50 })

export type ListNotificationsMaxResults = Static<typeof ListNotificationsMaxResultsSchema>

export const ListNotificationsInputSchema = Type.Object({
  WorkloadId: Type.Optional(WorkloadIdSchema),
  NextToken: Type.Optional(NextTokenSchema),
  MaxResults: Type.Optional(
    Type.Intersect([
      ListNotificationsMaxResultsSchema,
      Type.Any({ description: 'The maximum number of results to return for this request.' }),
    ]),
  ),
})

export type ListNotificationsInput = Static<typeof ListNotificationsInputSchema>

export const WorkloadNamePrefixSchema = Type.String({
  maxLength: 100,
  description:
    'An optional string added to the beginning of each workload name returned in the results.',
})

export type WorkloadNamePrefix = Static<typeof WorkloadNamePrefixSchema>

export const ListShareInvitationsMaxResultsSchema = Type.Integer({ minimum: 1, maximum: 50 })

export type ListShareInvitationsMaxResults = Static<typeof ListShareInvitationsMaxResultsSchema>

export const ListShareInvitationsInputSchema = Type.Object(
  {},
  { description: 'Input for List Share Invitations' },
)

export type ListShareInvitationsInput = Static<typeof ListShareInvitationsInputSchema>

export const ListTagsForResourceInputSchema = Type.Object({})

export type ListTagsForResourceInput = Static<typeof ListTagsForResourceInputSchema>

export const ListWorkloadSharesInputSchema = Type.Object(
  {},
  { description: 'Input for List Workload Share' },
)

export type ListWorkloadSharesInput = Static<typeof ListWorkloadSharesInputSchema>

export const ListWorkloadsMaxResultsSchema = Type.Integer({ minimum: 1, maximum: 50 })

export type ListWorkloadsMaxResults = Static<typeof ListWorkloadsMaxResultsSchema>

export const ListWorkloadsInputSchema = Type.Object(
  {
    WorkloadNamePrefix: Type.Optional(WorkloadNamePrefixSchema),
    NextToken: Type.Optional(NextTokenSchema),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListWorkloadsMaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return for this request.' }),
      ]),
    ),
  },
  { description: 'Input to list all workloads.' },
)

export type ListWorkloadsInput = Static<typeof ListWorkloadsInputSchema>

export const OrganizationSharingStatusSchema = Type.Union([
  Type.Literal('ENABLED'),
  Type.Literal('DISABLED'),
])

export type OrganizationSharingStatus = Static<typeof OrganizationSharingStatusSchema>

export const PillarNotesSchema = Type.Record(Type.String(), NotesSchema, {
  description: 'List of pillar notes of a lens review in a workload.',
})

export type PillarNotes = Static<typeof PillarNotesSchema>

export const ShareInvitationActionSchema = Type.Union(
  [Type.Literal('ACCEPT'), Type.Literal('REJECT')],
  { description: 'Share invitation action taken by contributor.' },
)

export type ShareInvitationAction = Static<typeof ShareInvitationActionSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceInputSchema = Type.Object({
  Tags: Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags for the resource.' })]),
})

export type TagResourceInput = Static<typeof TagResourceInputSchema>

export const UntagResourceInputSchema = Type.Object({})

export type UntagResourceInput = Static<typeof UntagResourceInputSchema>

export const UpdateAnswerInputSchema = Type.Object(
  {
    SelectedChoices: Type.Optional(SelectedChoicesSchema),
    ChoiceUpdates: Type.Optional(
      Type.Intersect([
        ChoiceUpdatesSchema,
        Type.Any({
          description:
            'A list of choices to update on a question in your workload. The String key corresponds to the choice ID to be updated.',
        }),
      ]),
    ),
    Notes: Type.Optional(NotesSchema),
    IsApplicable: Type.Optional(IsApplicableSchema),
    Reason: Type.Optional(
      Type.Intersect([
        AnswerReasonSchema,
        Type.Any({ description: 'The reason why a question is not applicable to your workload.' }),
      ]),
    ),
  },
  { description: 'Input to update answer.' },
)

export type UpdateAnswerInput = Static<typeof UpdateAnswerInputSchema>

export const UpdateGlobalSettingsInputSchema = Type.Object({
  OrganizationSharingStatus: Type.Optional(
    Type.Intersect([
      OrganizationSharingStatusSchema,
      Type.Any({ description: 'The status of organization sharing settings.' }),
    ]),
  ),
})

export type UpdateGlobalSettingsInput = Static<typeof UpdateGlobalSettingsInputSchema>

export const UpdateLensReviewInputSchema = Type.Object(
  { LensNotes: Type.Optional(NotesSchema), PillarNotes: Type.Optional(PillarNotesSchema) },
  { description: 'Input for update lens review.' },
)

export type UpdateLensReviewInput = Static<typeof UpdateLensReviewInputSchema>

export const UpdateShareInvitationInputSchema = Type.Object(
  { ShareInvitationAction: ShareInvitationActionSchema },
  { description: 'Input for Update Share Invitation' },
)

export type UpdateShareInvitationInput = Static<typeof UpdateShareInvitationInputSchema>

export const UpdateWorkloadInputSchema = Type.Object(
  {
    WorkloadName: Type.Optional(WorkloadNameSchema),
    Description: Type.Optional(WorkloadDescriptionSchema),
    Environment: Type.Optional(WorkloadEnvironmentSchema),
    AccountIds: Type.Optional(WorkloadAccountIdsSchema),
    AwsRegions: Type.Optional(WorkloadAwsRegionsSchema),
    NonAwsRegions: Type.Optional(WorkloadNonAwsRegionsSchema),
    PillarPriorities: Type.Optional(WorkloadPillarPrioritiesSchema),
    ArchitecturalDesign: Type.Optional(WorkloadArchitecturalDesignSchema),
    ReviewOwner: Type.Optional(WorkloadReviewOwnerSchema),
    IsReviewOwnerUpdateAcknowledged: Type.Optional(
      Type.Intersect([
        IsReviewOwnerUpdateAcknowledgedSchema,
        Type.Any({
          description:
            '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
        }),
      ]),
    ),
    IndustryType: Type.Optional(WorkloadIndustryTypeSchema),
    Industry: Type.Optional(WorkloadIndustrySchema),
    Notes: Type.Optional(NotesSchema),
    ImprovementStatus: Type.Optional(WorkloadImprovementStatusSchema),
    DiscoveryConfig: Type.Optional(
      Type.Intersect([
        WorkloadDiscoveryConfigSchema,
        Type.Any({
          description:
            'Well-Architected discovery configuration settings to associate to the workload.',
        }),
      ]),
    ),
    Applications: Type.Optional(
      Type.Intersect([
        WorkloadApplicationsSchema,
        Type.Any({
          description: 'List of AppRegistry application ARNs to associate to the workload.',
        }),
      ]),
    ),
  },
  { description: 'Input to update a workload.' },
)

export type UpdateWorkloadInput = Static<typeof UpdateWorkloadInputSchema>

export const UpdateWorkloadShareInputSchema = Type.Object(
  { PermissionType: PermissionTypeSchema },
  { description: 'Input for Update Workload Share' },
)

export type UpdateWorkloadShareInput = Static<typeof UpdateWorkloadShareInputSchema>

export const UpgradeLensReviewInputSchema = Type.Object({
  MilestoneName: MilestoneNameSchema,
  ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
})

export type UpgradeLensReviewInput = Static<typeof UpgradeLensReviewInputSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
