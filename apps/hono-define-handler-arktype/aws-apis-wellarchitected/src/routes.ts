import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const LensAliasSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe(
    '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
  )

export type LensAlias = typeof LensAliasSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ShareIdSchema = type('string')
  .and(/[0-9a-f]{32}/)
  .describe('The ID associated with the workload share.')

export type ShareId = typeof ShareIdSchema.infer

export const CreateLensShareOutputSchema = type({ 'ShareId?': ShareIdSchema })

export type CreateLensShareOutput = typeof CreateLensShareOutputSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const LensArnSchema = type('string')

export type LensArn = typeof LensArnSchema.infer

export const LensVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type LensVersion = typeof LensVersionSchema.infer

export const CreateLensVersionOutputSchema = type({
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'LensVersion?': type(LensVersionSchema).and(type('unknown').describe('The version of the lens.')),
})

export type CreateLensVersionOutput = typeof CreateLensVersionOutputSchema.infer

export const WorkloadIdSchema = type('string')
  .and(/[0-9a-f]{32}/)
  .describe(
    'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
  )

export type WorkloadId = typeof WorkloadIdSchema.infer

export const MilestoneNumberSchema = type('number.integer >= 1 & number.integer <= 100').describe(
  '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
)

export type MilestoneNumber = typeof MilestoneNumberSchema.infer

export const CreateMilestoneOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneNumber?': MilestoneNumberSchema,
}).describe('Output of a create milestone call.')

export type CreateMilestoneOutput = typeof CreateMilestoneOutputSchema.infer

export const WorkloadArnSchema = type('string').describe('The ARN for the workload.')

export type WorkloadArn = typeof WorkloadArnSchema.infer

export const CreateWorkloadOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'WorkloadArn?': WorkloadArnSchema,
}).describe('Output of a create workload call.')

export type CreateWorkloadOutput = typeof CreateWorkloadOutputSchema.infer

export const AwsAccountIdSchema = type('string')
  .and(/[0-9]{12}/)
  .describe('An Amazon Web Services account ID.')

export type AwsAccountId = typeof AwsAccountIdSchema.infer

export const AwsRegionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe(
    'An Amazon Web Services Region, for example, <code>us-west-2</code> or <code>ap-northeast-1</code>.',
  )

export type AwsRegion = typeof AwsRegionSchema.infer

export const WorkloadNonAwsRegionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))

export type WorkloadNonAwsRegion = typeof WorkloadNonAwsRegionSchema.infer

export const PillarIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe(
    '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
  )

export type PillarId = typeof PillarIdSchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TrustedAdvisorIntegrationStatusSchema = type("'ENABLED' | 'DISABLED'")

export type TrustedAdvisorIntegrationStatus = typeof TrustedAdvisorIntegrationStatusSchema.infer

export const ApplicationArnSchema = type('string')
  .and(/arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[a-z0-9]+/)
  .narrow((data, ctx) => [...data].length <= 2084 || ctx.mustBe('at most 2084 characters'))

export type ApplicationArn = typeof ApplicationArnSchema.infer

export const CreateWorkloadShareOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'ShareId?': ShareIdSchema,
}).describe('Input for Create Workload Share')

export type CreateWorkloadShareOutput = typeof CreateWorkloadShareOutputSchema.infer

export const LensJSONSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 500000 || ctx.mustBe('at most 500000 characters'))

export type LensJSON = typeof LensJSONSchema.infer

export const ExportLensOutputSchema = type({
  'LensJSON?': type(LensJSONSchema).and(
    type('unknown').describe('The JSON representation of a lens.'),
  ),
})

export type ExportLensOutput = typeof ExportLensOutputSchema.infer

export const QuestionIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe('The ID of the question.')

export type QuestionId = typeof QuestionIdSchema.infer

export const QuestionTitleSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .describe('The title of the question.')

export type QuestionTitle = typeof QuestionTitleSchema.infer

export const QuestionDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .describe('The description of the question.')

export type QuestionDescription = typeof QuestionDescriptionSchema.infer

export const ImprovementPlanUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe(
    '<p>The improvement plan URL for a question in an Amazon Web Services official lenses.</p> <p>This value is only available if the question has been answered.</p> <p>This value does not apply to custom lenses.</p>',
  )

export type ImprovementPlanUrl = typeof ImprovementPlanUrlSchema.infer

export const HelpfulResourceUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe(
    '<p>The helpful resource URL.</p> <p>For Amazon Web Services official lenses, this is the helpful resource URL for a question or choice.</p> <p>For custom lenses, this is the helpful resource URL for a question and is only provided if <code>HelpfulResourceDisplayText</code> was specified for the question.</p>',
  )

export type HelpfulResourceUrl = typeof HelpfulResourceUrlSchema.infer

export const DisplayTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type DisplayText = typeof DisplayTextSchema.infer

export const ChoiceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe('The ID of a choice.')

export type ChoiceId = typeof ChoiceIdSchema.infer

export const ChoiceTitleSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .describe('The title of a choice.')

export type ChoiceTitle = typeof ChoiceTitleSchema.infer

export const ChoiceDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .describe('The description of a choice.')

export type ChoiceDescription = typeof ChoiceDescriptionSchema.infer

export const ChoiceContentDisplayTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ChoiceContentDisplayText = typeof ChoiceContentDisplayTextSchema.infer

export const ChoiceContentUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ChoiceContentUrl = typeof ChoiceContentUrlSchema.infer

export const ChoiceContentSchema = type({
  'DisplayText?': type(ChoiceContentDisplayTextSchema).and(
    type('unknown').describe('The display text for the choice content.'),
  ),
  'Url?': type(ChoiceContentUrlSchema).and(
    type('unknown').describe('The URL for the choice content.'),
  ),
}).describe('The choice content.')

export type ChoiceContent = typeof ChoiceContentSchema.infer

export const AdditionalResourceTypeSchema = type("'HELPFUL_RESOURCE' | 'IMPROVEMENT_PLAN'")

export type AdditionalResourceType = typeof AdditionalResourceTypeSchema.infer

export const UrlsSchema = type(ChoiceContentSchema).array()

export type Urls = typeof UrlsSchema.infer

export const AdditionalResourcesSchema = type({
  'Type?': type(AdditionalResourceTypeSchema).and(
    type('unknown').describe('Type of additional resource for a custom lens.'),
  ),
  'Content?': type(UrlsSchema).and(
    type('unknown').describe(
      'The URLs for additional resources, either helpful resources or improvement plans, for a custom lens. Up to five additional URLs can be specified.',
    ),
  ),
}).describe(
  '<p>The choice level additional resources for a custom lens.</p> <p>This field does not apply to Amazon Web Services official lenses.</p>',
)

export type AdditionalResources = typeof AdditionalResourcesSchema.infer

export const AdditionalResourcesListSchema = type(AdditionalResourcesSchema).array()

export type AdditionalResourcesList = typeof AdditionalResourcesListSchema.infer

export const ChoiceSchema = type({
  'ChoiceId?': ChoiceIdSchema,
  'Title?': ChoiceTitleSchema,
  'Description?': ChoiceDescriptionSchema,
  'HelpfulResource?': type(ChoiceContentSchema).and(
    type('unknown').describe(
      '<p>The helpful resource (both text and URL) for a particular choice.</p> <p>This field only applies to custom lenses. Each choice can have only one helpful resource.</p>',
    ),
  ),
  'ImprovementPlan?': type(ChoiceContentSchema).and(
    type('unknown').describe(
      '<p>The improvement plan (both text and URL) for a particular choice.</p> <p>This field only applies to custom lenses. Each choice can have only one improvement plan.</p>',
    ),
  ),
  'AdditionalResources?': type(AdditionalResourcesListSchema).and(
    type('unknown').describe(
      '<p>The additional resources for a choice in a custom lens.</p> <p>A choice can have up to two additional resources: one of type <code>HELPFUL_RESOURCE</code>, one of type <code>IMPROVEMENT_PLAN</code>, or both.</p>',
    ),
  ),
}).describe('A choice available to answer question.')

export type Choice = typeof ChoiceSchema.infer

export const ChoicesSchema = type(ChoiceSchema)
  .array()
  .describe('List of choices available for a question.')

export type Choices = typeof ChoicesSchema.infer

export const SelectedChoicesSchema = type(ChoiceIdSchema)
  .array()
  .describe(
    '<p>List of selected choice IDs in a question answer.</p> <p>The values entered replace the previously selected choices.</p>',
  )

export type SelectedChoices = typeof SelectedChoicesSchema.infer

export const ChoiceStatusSchema = type("'SELECTED' | 'NOT_APPLICABLE' | 'UNSELECTED'")

export type ChoiceStatus = typeof ChoiceStatusSchema.infer

export const ChoiceReasonSchema = type(
  "'OUT_OF_SCOPE' | 'BUSINESS_PRIORITIES' | 'ARCHITECTURE_CONSTRAINTS' | 'OTHER' | 'NONE'",
)

export type ChoiceReason = typeof ChoiceReasonSchema.infer

export const ChoiceNotesSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
)

export type ChoiceNotes = typeof ChoiceNotesSchema.infer

export const ChoiceAnswerSchema = type({
  'ChoiceId?': ChoiceIdSchema,
  'Status?': type(ChoiceStatusSchema).and(type('unknown').describe('The status of a choice.')),
  'Reason?': type(ChoiceReasonSchema).and(
    type('unknown').describe(
      'The reason why a choice is non-applicable to a question in your workload.',
    ),
  ),
  'Notes?': type(ChoiceNotesSchema).and(
    type('unknown').describe('The notes associated with a choice.'),
  ),
}).describe('A choice that has been answered on a question in your workload.')

export type ChoiceAnswer = typeof ChoiceAnswerSchema.infer

export const ChoiceAnswersSchema = type(ChoiceAnswerSchema).array()

export type ChoiceAnswers = typeof ChoiceAnswersSchema.infer

export const IsApplicableSchema = type('boolean').describe(
  'Defines whether this question is applicable to a lens review.',
)

export type IsApplicable = typeof IsApplicableSchema.infer

export const RiskSchema = type(
  "'UNANSWERED' | 'HIGH' | 'MEDIUM' | 'NONE' | 'NOT_APPLICABLE'",
).describe('The risk for a given workload, lens review, pillar, or question.')

export type Risk = typeof RiskSchema.infer

export const NotesSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2084 || ctx.mustBe('at most 2084 characters'))
  .describe('The notes associated with the workload.')

export type Notes = typeof NotesSchema.infer

export const AnswerReasonSchema = type(
  "'OUT_OF_SCOPE' | 'BUSINESS_PRIORITIES' | 'ARCHITECTURE_CONSTRAINTS' | 'OTHER' | 'NONE'",
)

export type AnswerReason = typeof AnswerReasonSchema.infer

export const AnswerSchema = type({
  'QuestionId?': QuestionIdSchema,
  'PillarId?': PillarIdSchema,
  'QuestionTitle?': QuestionTitleSchema,
  'QuestionDescription?': QuestionDescriptionSchema,
  'ImprovementPlanUrl?': ImprovementPlanUrlSchema,
  'HelpfulResourceUrl?': HelpfulResourceUrlSchema,
  'HelpfulResourceDisplayText?': type(DisplayTextSchema).and(
    type('unknown').describe(
      '<p>The helpful resource text to be displayed for a custom lens.</p> <p>This field does not apply to Amazon Web Services official lenses.</p>',
    ),
  ),
  'Choices?': ChoicesSchema,
  'SelectedChoices?': SelectedChoicesSchema,
  'ChoiceAnswers?': type(ChoiceAnswersSchema).and(
    type('unknown').describe('A list of selected choices to a question in your workload.'),
  ),
  'IsApplicable?': IsApplicableSchema,
  'Risk?': RiskSchema,
  'Notes?': NotesSchema,
  'Reason?': type(AnswerReasonSchema).and(
    type('unknown').describe('The reason why the question is not applicable to your workload.'),
  ),
}).describe('An answer of the question.')

export type Answer = typeof AnswerSchema.infer

export const GetAnswerOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneNumber?': MilestoneNumberSchema,
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'Answer?': AnswerSchema,
}).describe('Output of a get answer call.')

export type GetAnswerOutput = typeof GetAnswerOutputSchema.infer

export const MetricTypeSchema = type("'WORKLOAD'")

export type MetricType = typeof MetricTypeSchema.infer

export const CountSchema = type('number.integer >= 0').describe(
  'A non-negative integer that denotes how many.',
)

export type Count = typeof CountSchema.infer

export const RiskCountsSchema = type({ '[string]': CountSchema }).describe(
  'A map from risk names to the count of how many questions have that rating.',
)

export type RiskCounts = typeof RiskCountsSchema.infer

export const WorkloadNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe(
    '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
  )

export type WorkloadName = typeof WorkloadNameSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('The date and time recorded.')

export type Timestamp = typeof TimestampSchema.infer

export const BestPracticeSchema = type({
  'ChoiceId?': ChoiceIdSchema,
  'ChoiceTitle?': ChoiceTitleSchema,
}).describe(
  'A best practice, or question choice, that has been identified as a risk in this question.',
)

export type BestPractice = typeof BestPracticeSchema.infer

export const BestPracticesSchema = type(BestPracticeSchema).array()

export type BestPractices = typeof BestPracticesSchema.infer

export const QuestionMetricSchema = type({
  'QuestionId?': QuestionIdSchema,
  'Risk?': RiskSchema,
  'BestPractices?': type(BestPracticesSchema).and(
    type('unknown').describe(
      'The best practices, or choices, that have been identified as contributing to risk in a question.',
    ),
  ),
}).describe('A metric for a particular question in the pillar. ')

export type QuestionMetric = typeof QuestionMetricSchema.infer

export const QuestionMetricsSchema = type(QuestionMetricSchema).array()

export type QuestionMetrics = typeof QuestionMetricsSchema.infer

export const PillarMetricSchema = type({
  'PillarId?': PillarIdSchema,
  'RiskCounts?': RiskCountsSchema,
  'Questions?': type(QuestionMetricsSchema).and(
    type('unknown').describe('The questions that have been identified as risks in the pillar.'),
  ),
}).describe('A metric for a particular pillar in a lens.')

export type PillarMetric = typeof PillarMetricSchema.infer

export const PillarMetricsSchema = type(PillarMetricSchema).array()

export type PillarMetrics = typeof PillarMetricsSchema.infer

export const LensMetricSchema = type({
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The lens ARN.')),
  'Pillars?': type(PillarMetricsSchema).and(
    type('unknown').describe('The metrics for the pillars in a lens.'),
  ),
  'RiskCounts?': RiskCountsSchema,
}).describe('A metric for a particular lens in a workload.')

export type LensMetric = typeof LensMetricSchema.infer

export const LensMetricsSchema = type(LensMetricSchema).array()

export type LensMetrics = typeof LensMetricsSchema.infer

export const LensesAppliedCountSchema = type('number.integer >= 0')

export type LensesAppliedCount = typeof LensesAppliedCountSchema.infer

export const ConsolidatedReportMetricSchema = type({
  'MetricType?': type(MetricTypeSchema).and(
    type('unknown').describe(
      'The metric type of a metric in the consolidated report. Currently only WORKLOAD metric types are supported.',
    ),
  ),
  'RiskCounts?': RiskCountsSchema,
  'WorkloadId?': WorkloadIdSchema,
  'WorkloadName?': WorkloadNameSchema,
  'WorkloadArn?': WorkloadArnSchema,
  'UpdatedAt?': TimestampSchema,
  'Lenses?': type(LensMetricsSchema).and(
    type('unknown').describe('The metrics for the lenses in the workload.'),
  ),
  'LensesAppliedCount?': type(LensesAppliedCountSchema).and(
    type('unknown').describe('The total number of lenses applied to the workload.'),
  ),
}).describe('A metric that contributes to the consolidated report.')

export type ConsolidatedReportMetric = typeof ConsolidatedReportMetricSchema.infer

export const ConsolidatedReportMetricsSchema = type(ConsolidatedReportMetricSchema).array()

export type ConsolidatedReportMetrics = typeof ConsolidatedReportMetricsSchema.infer

export const NextTokenSchema = type('string').describe(
  'The token to use to retrieve the next set of results.',
)

export type NextToken = typeof NextTokenSchema.infer

export const Base64StringSchema = type('string').describe(
  '<p>The Base64-encoded string representation of a lens review report.</p> <p>This data can be used to create a PDF file.</p> <p>Only returned by <a>GetConsolidatedReport</a> when <code>PDF</code> format is requested.</p>',
)

export type Base64String = typeof Base64StringSchema.infer

export const GetConsolidatedReportOutputSchema = type({
  'Metrics?': type(ConsolidatedReportMetricsSchema).and(
    type('unknown').describe(
      '<p>The metrics that make up the consolidated report.</p> <p>Only returned when <code>JSON</code> format is requested.</p>',
    ),
  ),
  'NextToken?': NextTokenSchema,
  'Base64String?': Base64StringSchema,
})

export type GetConsolidatedReportOutput = typeof GetConsolidatedReportOutputSchema.infer

export const LensNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe('The full name of the lens.')

export type LensName = typeof LensNameSchema.infer

export const LensDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .describe('The description of the lens.')

export type LensDescription = typeof LensDescriptionSchema.infer

export const LensOwnerSchema = type('string')

export type LensOwner = typeof LensOwnerSchema.infer

export const ShareInvitationIdSchema = type('string').and(/[0-9a-f]{32}/)

export type ShareInvitationId = typeof ShareInvitationIdSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const LensSchema = type({
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN of a lens.')),
  'LensVersion?': type(LensVersionSchema).and(type('unknown').describe('The version of a lens.')),
  'Name?': LensNameSchema,
  'Description?': LensDescriptionSchema,
  'Owner?': type(LensOwnerSchema).and(
    type('unknown').describe('The Amazon Web Services account ID that owns the lens.'),
  ),
  'ShareInvitationId?': type(ShareInvitationIdSchema).and(
    type('unknown').describe('The ID assigned to the share invitation.'),
  ),
  'Tags?': type(TagMapSchema).and(type('unknown').describe('The tags assigned to the lens.')),
}).describe('A lens return object.')

export type Lens = typeof LensSchema.infer

export const GetLensOutputSchema = type({
  'Lens?': type(LensSchema).and(type('unknown').describe('A lens return object.')),
})

export type GetLensOutput = typeof GetLensOutputSchema.infer

export const LensStatusSchema = type(
  "'CURRENT' | 'NOT_CURRENT' | 'DEPRECATED' | 'DELETED' | 'UNSHARED'",
)

export type LensStatus = typeof LensStatusSchema.infer

export const PillarNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe('The name of the pillar.')

export type PillarName = typeof PillarNameSchema.infer

export const PillarReviewSummarySchema = type({
  'PillarId?': PillarIdSchema,
  'PillarName?': PillarNameSchema,
  'Notes?': NotesSchema,
  'RiskCounts?': RiskCountsSchema,
}).describe('A pillar review summary of a lens review.')

export type PillarReviewSummary = typeof PillarReviewSummarySchema.infer

export const PillarReviewSummariesSchema = type(PillarReviewSummarySchema)
  .array()
  .describe('List of pillar review summaries of lens review in a workload.')

export type PillarReviewSummaries = typeof PillarReviewSummariesSchema.infer

export const LensReviewSchema = type({
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'LensVersion?': type(LensVersionSchema).and(type('unknown').describe('The version of the lens.')),
  'LensName?': LensNameSchema,
  'LensStatus?': type(LensStatusSchema).and(type('unknown').describe('The status of the lens.')),
  'PillarReviewSummaries?': PillarReviewSummariesSchema,
  'UpdatedAt?': TimestampSchema,
  'Notes?': NotesSchema,
  'RiskCounts?': RiskCountsSchema,
  'NextToken?': NextTokenSchema,
}).describe('A lens review of a question.')

export type LensReview = typeof LensReviewSchema.infer

export const GetLensReviewOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneNumber?': MilestoneNumberSchema,
  'LensReview?': LensReviewSchema,
}).describe('Output of a get lens review call.')

export type GetLensReviewOutput = typeof GetLensReviewOutputSchema.infer

export const LensReviewReportSchema = type({
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'Base64String?': Base64StringSchema,
}).describe('A report of a lens review.')

export type LensReviewReport = typeof LensReviewReportSchema.infer

export const GetLensReviewReportOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneNumber?': MilestoneNumberSchema,
  'LensReviewReport?': LensReviewReportSchema,
}).describe('Output of a get lens review report call.')

export type GetLensReviewReportOutput = typeof GetLensReviewReportOutputSchema.infer

export const DifferenceStatusSchema = type("'UPDATED' | 'NEW' | 'DELETED'")

export type DifferenceStatus = typeof DifferenceStatusSchema.infer

export const QuestionDifferenceSchema = type({
  'QuestionId?': QuestionIdSchema,
  'QuestionTitle?': QuestionTitleSchema,
  'DifferenceStatus?': type(DifferenceStatusSchema).and(
    type('unknown').describe('Indicates the type of change to the question.'),
  ),
}).describe('A question difference return object.')

export type QuestionDifference = typeof QuestionDifferenceSchema.infer

export const QuestionDifferencesSchema = type(QuestionDifferenceSchema).array()

export type QuestionDifferences = typeof QuestionDifferencesSchema.infer

export const PillarDifferenceSchema = type({
  'PillarId?': PillarIdSchema,
  'PillarName?': PillarNameSchema,
  'DifferenceStatus?': type(DifferenceStatusSchema).and(
    type('unknown').describe('Indicates the type of change to the pillar.'),
  ),
  'QuestionDifferences?': type(QuestionDifferencesSchema).and(
    type('unknown').describe('List of question differences.'),
  ),
}).describe('A pillar difference return object.')

export type PillarDifference = typeof PillarDifferenceSchema.infer

export const PillarDifferencesSchema = type(PillarDifferenceSchema).array()

export type PillarDifferences = typeof PillarDifferencesSchema.infer

export const VersionDifferencesSchema = type({
  'PillarDifferences?': type(PillarDifferencesSchema).and(
    type('unknown').describe('The differences between the base and latest versions of the lens.'),
  ),
}).describe('The differences between the base and latest versions of the lens.')

export type VersionDifferences = typeof VersionDifferencesSchema.infer

export const GetLensVersionDifferenceOutputSchema = type({
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'BaseLensVersion?': type(LensVersionSchema).and(
    type('unknown').describe('The base version of the lens.'),
  ),
  'TargetLensVersion?': type(LensVersionSchema).and(
    type('unknown').describe('The target lens version for the lens.'),
  ),
  'LatestLensVersion?': type(LensVersionSchema).and(
    type('unknown').describe('The latest version of the lens.'),
  ),
  'VersionDifferences?': VersionDifferencesSchema,
})

export type GetLensVersionDifferenceOutput = typeof GetLensVersionDifferenceOutputSchema.infer

export const MilestoneNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe(
    '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
  )

export type MilestoneName = typeof MilestoneNameSchema.infer

export const WorkloadDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
  .describe('The description for the workload.')

export type WorkloadDescription = typeof WorkloadDescriptionSchema.infer

export const WorkloadEnvironmentSchema = type("'PRODUCTION' | 'PREPRODUCTION'").describe(
  'The environment for the workload.',
)

export type WorkloadEnvironment = typeof WorkloadEnvironmentSchema.infer

export const WorkloadAccountIdsSchema = type(type(AwsAccountIdSchema).array())
  .and(type('unknown[] <= 100'))
  .describe('The list of Amazon Web Services account IDs associated with the workload.')

export type WorkloadAccountIds = typeof WorkloadAccountIdsSchema.infer

export const WorkloadAwsRegionsSchema = type(type(AwsRegionSchema).array())
  .and(type('unknown[] <= 50'))
  .describe(
    'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
  )

export type WorkloadAwsRegions = typeof WorkloadAwsRegionsSchema.infer

export const WorkloadNonAwsRegionsSchema = type(type(WorkloadNonAwsRegionSchema).array())
  .and(type('unknown[] <= 5'))
  .describe(' The list of non-Amazon Web Services Regions associated with the workload.')

export type WorkloadNonAwsRegions = typeof WorkloadNonAwsRegionsSchema.infer

export const WorkloadArchitecturalDesignSchema = type('string')
  .and(/^(|(https?|ftp):\/\/[^\s\/$.?#].[^\s]*)$/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe('The URL of the architectural design for the workload.')

export type WorkloadArchitecturalDesign = typeof WorkloadArchitecturalDesignSchema.infer

export const WorkloadReviewOwnerSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe(
    'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
  )

export type WorkloadReviewOwner = typeof WorkloadReviewOwnerSchema.infer

export const IsReviewOwnerUpdateAcknowledgedSchema = type('boolean')

export type IsReviewOwnerUpdateAcknowledged = typeof IsReviewOwnerUpdateAcknowledgedSchema.infer

export const WorkloadIndustryTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe(
    '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
  )

export type WorkloadIndustryType = typeof WorkloadIndustryTypeSchema.infer

export const WorkloadIndustrySchema = type('string')
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe('The industry for the workload.')

export type WorkloadIndustry = typeof WorkloadIndustrySchema.infer

export const WorkloadImprovementStatusSchema = type(
  "'NOT_APPLICABLE' | 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETE' | 'RISK_ACKNOWLEDGED'",
).describe('The improvement status for a workload.')

export type WorkloadImprovementStatus = typeof WorkloadImprovementStatusSchema.infer

export const WorkloadPillarPrioritiesSchema = type(PillarIdSchema)
  .array()
  .describe(
    'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
  )

export type WorkloadPillarPriorities = typeof WorkloadPillarPrioritiesSchema.infer

export const WorkloadLensesSchema = type(LensAliasSchema)
  .array()
  .describe(
    'The list of lenses associated with the workload. Each lens is identified by its <a>LensSummary$LensAlias</a>.',
  )

export type WorkloadLenses = typeof WorkloadLensesSchema.infer

export const WorkloadDiscoveryConfigSchema = type({
  'TrustedAdvisorIntegrationStatus?': type(TrustedAdvisorIntegrationStatusSchema).and(
    type('unknown').describe(
      'Discovery integration status in respect to Trusted Advisor for the workload.',
    ),
  ),
}).describe('Discovery configuration associated to the workload.')

export type WorkloadDiscoveryConfig = typeof WorkloadDiscoveryConfigSchema.infer

export const WorkloadApplicationsSchema = type(type(ApplicationArnSchema).array()).and(
  type('unknown[] <= 1'),
)

export type WorkloadApplications = typeof WorkloadApplicationsSchema.infer

export const WorkloadSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'WorkloadArn?': WorkloadArnSchema,
  'WorkloadName?': WorkloadNameSchema,
  'Description?': WorkloadDescriptionSchema,
  'Environment?': WorkloadEnvironmentSchema,
  'UpdatedAt?': TimestampSchema,
  'AccountIds?': WorkloadAccountIdsSchema,
  'AwsRegions?': WorkloadAwsRegionsSchema,
  'NonAwsRegions?': WorkloadNonAwsRegionsSchema,
  'ArchitecturalDesign?': WorkloadArchitecturalDesignSchema,
  'ReviewOwner?': WorkloadReviewOwnerSchema,
  'ReviewRestrictionDate?': TimestampSchema,
  'IsReviewOwnerUpdateAcknowledged?': type(IsReviewOwnerUpdateAcknowledgedSchema).and(
    type('unknown').describe(
      '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
    ),
  ),
  'IndustryType?': WorkloadIndustryTypeSchema,
  'Industry?': WorkloadIndustrySchema,
  'Notes?': NotesSchema,
  'ImprovementStatus?': WorkloadImprovementStatusSchema,
  'RiskCounts?': RiskCountsSchema,
  'PillarPriorities?': WorkloadPillarPrioritiesSchema,
  'Lenses?': WorkloadLensesSchema,
  'Owner?': AwsAccountIdSchema,
  'ShareInvitationId?': type(ShareInvitationIdSchema).and(
    type('unknown').describe('The ID assigned to the share invitation.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags associated with the workload.'),
  ),
  'DiscoveryConfig?': type(WorkloadDiscoveryConfigSchema).and(
    type('unknown').describe('Discovery configuration associated to the workload.'),
  ),
  'Applications?': type(WorkloadApplicationsSchema).and(
    type('unknown').describe('List of AppRegistry application ARNs associated to the workload.'),
  ),
}).describe('A workload return object.')

export type Workload = typeof WorkloadSchema.infer

export const MilestoneSchema = type({
  'MilestoneNumber?': MilestoneNumberSchema,
  'MilestoneName?': MilestoneNameSchema,
  'RecordedAt?': TimestampSchema,
  'Workload?': WorkloadSchema,
}).describe('A milestone return object.')

export type Milestone = typeof MilestoneSchema.infer

export const GetMilestoneOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'Milestone?': MilestoneSchema,
}).describe('Output of a get milestone call.')

export type GetMilestoneOutput = typeof GetMilestoneOutputSchema.infer

export const GetWorkloadOutputSchema = type({ 'Workload?': WorkloadSchema }).describe(
  'Output of a get workload call.',
)

export type GetWorkloadOutput = typeof GetWorkloadOutputSchema.infer

export const ImportLensStatusSchema = type("'IN_PROGRESS' | 'COMPLETE' | 'ERROR'")

export type ImportLensStatus = typeof ImportLensStatusSchema.infer

export const ImportLensOutputSchema = type({
  'LensArn?': type(LensArnSchema).and(
    type('unknown').describe('The ARN for the lens that was created or updated.'),
  ),
  'Status?': type(ImportLensStatusSchema).and(
    type('unknown').describe('The status of the imported lens.'),
  ),
})

export type ImportLensOutput = typeof ImportLensOutputSchema.infer

export const ChoiceAnswerSummarySchema = type({
  'ChoiceId?': ChoiceIdSchema,
  'Status?': type(ChoiceStatusSchema).and(type('unknown').describe('The status of a choice.')),
  'Reason?': type(ChoiceReasonSchema).and(
    type('unknown').describe(
      'The reason why a choice is non-applicable to a question in your workload.',
    ),
  ),
}).describe('A choice summary that has been answered on a question in your workload.')

export type ChoiceAnswerSummary = typeof ChoiceAnswerSummarySchema.infer

export const ChoiceAnswerSummariesSchema = type(ChoiceAnswerSummarySchema).array()

export type ChoiceAnswerSummaries = typeof ChoiceAnswerSummariesSchema.infer

export const AnswerSummarySchema = type({
  'QuestionId?': QuestionIdSchema,
  'PillarId?': PillarIdSchema,
  'QuestionTitle?': QuestionTitleSchema,
  'Choices?': ChoicesSchema,
  'SelectedChoices?': SelectedChoicesSchema,
  'ChoiceAnswerSummaries?': type(ChoiceAnswerSummariesSchema).and(
    type('unknown').describe('A list of selected choices to a question in your workload.'),
  ),
  'IsApplicable?': IsApplicableSchema,
  'Risk?': RiskSchema,
  'Reason?': type(AnswerReasonSchema).and(
    type('unknown').describe(
      'The reason why a choice is non-applicable to a question in your workload.',
    ),
  ),
}).describe('An answer summary of a lens review in a workload.')

export type AnswerSummary = typeof AnswerSummarySchema.infer

export const AnswerSummariesSchema = type(AnswerSummarySchema)
  .array()
  .describe('List of answer summaries of lens review in a workload.')

export type AnswerSummaries = typeof AnswerSummariesSchema.infer

export const ListAnswersOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneNumber?': MilestoneNumberSchema,
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'AnswerSummaries?': AnswerSummariesSchema,
  'NextToken?': NextTokenSchema,
}).describe('Output of a list answers call.')

export type ListAnswersOutput = typeof ListAnswersOutputSchema.infer

export const CheckIdSchema = type('string')

export type CheckId = typeof CheckIdSchema.infer

export const CheckNameSchema = type('string')

export type CheckName = typeof CheckNameSchema.infer

export const CheckDescriptionSchema = type('string')

export type CheckDescription = typeof CheckDescriptionSchema.infer

export const CheckProviderSchema = type("'TRUSTED_ADVISOR'")

export type CheckProvider = typeof CheckProviderSchema.infer

export const CheckStatusSchema = type(
  "'OKAY' | 'WARNING' | 'ERROR' | 'NOT_AVAILABLE' | 'FETCH_FAILED'",
)

export type CheckStatus = typeof CheckStatusSchema.infer

export const FlaggedResourcesSchema = type('number.integer >= 1 & number.integer <= 9999')

export type FlaggedResources = typeof FlaggedResourcesSchema.infer

export const CheckFailureReasonSchema = type(
  "'ASSUME_ROLE_ERROR' | 'ACCESS_DENIED' | 'UNKNOWN_ERROR' | 'PREMIUM_SUPPORT_REQUIRED'",
)

export type CheckFailureReason = typeof CheckFailureReasonSchema.infer

export const CheckDetailSchema = type({
  'Id?': type(CheckIdSchema).and(type('unknown').describe('Trusted Advisor check ID.')),
  'Name?': type(CheckNameSchema).and(type('unknown').describe('Trusted Advisor check name.')),
  'Description?': type(CheckDescriptionSchema).and(
    type('unknown').describe('Trusted Advisor check description.'),
  ),
  'Provider?': type(CheckProviderSchema).and(
    type('unknown').describe('Provider of the check related to the best practice.'),
  ),
  'LensArn?': type(LensArnSchema).and(
    type('unknown').describe('Well-Architected Lens ARN associated to the check.'),
  ),
  'PillarId?': PillarIdSchema,
  'QuestionId?': QuestionIdSchema,
  'ChoiceId?': ChoiceIdSchema,
  'Status?': type(CheckStatusSchema).and(
    type('unknown').describe('Status associated to the check.'),
  ),
  'AccountId?': AwsAccountIdSchema,
  'FlaggedResources?': type(FlaggedResourcesSchema).and(
    type('unknown').describe('Count of flagged resources associated to the check.'),
  ),
  'Reason?': type(CheckFailureReasonSchema).and(
    type('unknown').describe('Reason associated to the check.'),
  ),
  'UpdatedAt?': TimestampSchema,
}).describe(
  'Account details for a Well-Architected best practice in relation to Trusted Advisor checks.',
)

export type CheckDetail = typeof CheckDetailSchema.infer

export const CheckDetailsSchema = type(CheckDetailSchema).array()

export type CheckDetails = typeof CheckDetailsSchema.infer

export const ListCheckDetailsOutputSchema = type({
  'CheckDetails?': type(CheckDetailsSchema).and(
    type('unknown').describe(
      'The details about the Trusted Advisor checks related to the Well-Architected best practice.',
    ),
  ),
  'NextToken?': NextTokenSchema,
})

export type ListCheckDetailsOutput = typeof ListCheckDetailsOutputSchema.infer

export const CheckStatusCountSchema = type('number.integer >= 1 & number.integer <= 101')

export type CheckStatusCount = typeof CheckStatusCountSchema.infer

export const AccountSummarySchema = type({ '[string]': CheckStatusCountSchema }).describe(
  'Account summary for a Well-Architected best practice in relation to Trusted Advisor checks.',
)

export type AccountSummary = typeof AccountSummarySchema.infer

export const CheckSummarySchema = type({
  'Id?': type(CheckIdSchema).and(type('unknown').describe('Trusted Advisor check ID.')),
  'Name?': type(CheckNameSchema).and(type('unknown').describe('Trusted Advisor check name.')),
  'Provider?': type(CheckProviderSchema).and(
    type('unknown').describe('Provider of the check related to the best practice.'),
  ),
  'Description?': type(CheckDescriptionSchema).and(
    type('unknown').describe('Trusted Advisor check description.'),
  ),
  'UpdatedAt?': TimestampSchema,
  'LensArn?': type(LensArnSchema).and(
    type('unknown').describe('Well-Architected Lens ARN associated to the check.'),
  ),
  'PillarId?': PillarIdSchema,
  'QuestionId?': QuestionIdSchema,
  'ChoiceId?': ChoiceIdSchema,
  'Status?': type(CheckStatusSchema).and(
    type('unknown').describe('Status associated to the check.'),
  ),
  'AccountSummary?': type(AccountSummarySchema).and(
    type('unknown').describe('Account summary associated to the check.'),
  ),
}).describe('Trusted Advisor check summary.')

export type CheckSummary = typeof CheckSummarySchema.infer

export const CheckSummariesSchema = type(CheckSummarySchema).array()

export type CheckSummaries = typeof CheckSummariesSchema.infer

export const ListCheckSummariesOutputSchema = type({
  'CheckSummaries?': type(CheckSummariesSchema).and(
    type('unknown').describe(
      'List of Trusted Advisor summaries related to the Well-Architected best practice.',
    ),
  ),
  'NextToken?': NextTokenSchema,
})

export type ListCheckSummariesOutput = typeof ListCheckSummariesOutputSchema.infer

export const ChoiceImprovementPlanSchema = type({
  'ChoiceId?': ChoiceIdSchema,
  'DisplayText?': type(DisplayTextSchema).and(
    type('unknown').describe('The display text for the improvement plan.'),
  ),
  'ImprovementPlanUrl?': ImprovementPlanUrlSchema,
}).describe('The choice level improvement plan.')

export type ChoiceImprovementPlan = typeof ChoiceImprovementPlanSchema.infer

export const ChoiceImprovementPlansSchema = type(ChoiceImprovementPlanSchema).array()

export type ChoiceImprovementPlans = typeof ChoiceImprovementPlansSchema.infer

export const ImprovementSummarySchema = type({
  'QuestionId?': QuestionIdSchema,
  'PillarId?': PillarIdSchema,
  'QuestionTitle?': QuestionTitleSchema,
  'Risk?': RiskSchema,
  'ImprovementPlanUrl?': ImprovementPlanUrlSchema,
  'ImprovementPlans?': type(ChoiceImprovementPlansSchema).and(
    type('unknown').describe('The improvement plan details.'),
  ),
}).describe('An improvement summary of a lens review in a workload.')

export type ImprovementSummary = typeof ImprovementSummarySchema.infer

export const ImprovementSummariesSchema = type(ImprovementSummarySchema)
  .array()
  .describe('List of improvement summaries of lens review in a workload.')

export type ImprovementSummaries = typeof ImprovementSummariesSchema.infer

export const ListLensReviewImprovementsOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneNumber?': MilestoneNumberSchema,
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'ImprovementSummaries?': ImprovementSummariesSchema,
  'NextToken?': NextTokenSchema,
}).describe('Output of a list lens review improvements call.')

export type ListLensReviewImprovementsOutput = typeof ListLensReviewImprovementsOutputSchema.infer

export const LensReviewSummarySchema = type({
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'LensVersion?': type(LensVersionSchema).and(type('unknown').describe('The version of the lens.')),
  'LensName?': LensNameSchema,
  'LensStatus?': type(LensStatusSchema).and(type('unknown').describe('The status of the lens.')),
  'UpdatedAt?': TimestampSchema,
  'RiskCounts?': RiskCountsSchema,
}).describe('A lens review summary of a workload.')

export type LensReviewSummary = typeof LensReviewSummarySchema.infer

export const LensReviewSummariesSchema = type(LensReviewSummarySchema)
  .array()
  .describe('List of lens summaries of lens reviews of a workload.')

export type LensReviewSummaries = typeof LensReviewSummariesSchema.infer

export const ListLensReviewsOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneNumber?': MilestoneNumberSchema,
  'LensReviewSummaries?': LensReviewSummariesSchema,
  'NextToken?': NextTokenSchema,
}).describe('Output of a list lens reviews call.')

export type ListLensReviewsOutput = typeof ListLensReviewsOutputSchema.infer

export const SharedWithSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe(
    'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
  )

export type SharedWith = typeof SharedWithSchema.infer

export const ShareStatusSchema = type(
  "'ACCEPTED' | 'REJECTED' | 'PENDING' | 'REVOKED' | 'EXPIRED' | 'ASSOCIATING' | 'ASSOCIATED' | 'FAILED'",
).describe('The status of a workload share.')

export type ShareStatus = typeof ShareStatusSchema.infer

export const StatusMessageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type StatusMessage = typeof StatusMessageSchema.infer

export const LensShareSummarySchema = type({
  'ShareId?': ShareIdSchema,
  'SharedWith?': SharedWithSchema,
  'Status?': ShareStatusSchema,
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('Optional message to compliment the Status field.'),
  ),
}).describe('A lens share summary return object.')

export type LensShareSummary = typeof LensShareSummarySchema.infer

export const LensShareSummariesSchema = type(LensShareSummarySchema).array()

export type LensShareSummaries = typeof LensShareSummariesSchema.infer

export const ListLensSharesOutputSchema = type({
  'LensShareSummaries?': type(LensShareSummariesSchema).and(
    type('unknown').describe('A list of lens share summaries.'),
  ),
  'NextToken?': NextTokenSchema,
})

export type ListLensSharesOutput = typeof ListLensSharesOutputSchema.infer

export const LensTypeSchema = type("'AWS_OFFICIAL' | 'CUSTOM_SHARED' | 'CUSTOM_SELF'")

export type LensType = typeof LensTypeSchema.infer

export const LensSummarySchema = type({
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN of the lens.')),
  'LensAlias?': LensAliasSchema,
  'LensName?': LensNameSchema,
  'LensType?': type(LensTypeSchema).and(type('unknown').describe('The type of the lens.')),
  'Description?': LensDescriptionSchema,
  'CreatedAt?': TimestampSchema,
  'UpdatedAt?': TimestampSchema,
  'LensVersion?': type(LensVersionSchema).and(type('unknown').describe('The version of the lens.')),
  'Owner?': AwsAccountIdSchema,
  'LensStatus?': type(LensStatusSchema).and(type('unknown').describe('The status of the lens.')),
}).describe('A lens summary of a lens.')

export type LensSummary = typeof LensSummarySchema.infer

export const LensSummariesSchema = type(LensSummarySchema)
  .array()
  .describe('List of lens summaries of available lenses.')

export type LensSummaries = typeof LensSummariesSchema.infer

export const ListLensesOutputSchema = type({
  'LensSummaries?': LensSummariesSchema,
  'NextToken?': NextTokenSchema,
}).describe('Output of a list lenses call.')

export type ListLensesOutput = typeof ListLensesOutputSchema.infer

export const WorkloadSummarySchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'WorkloadArn?': WorkloadArnSchema,
  'WorkloadName?': WorkloadNameSchema,
  'Owner?': AwsAccountIdSchema,
  'UpdatedAt?': TimestampSchema,
  'Lenses?': WorkloadLensesSchema,
  'RiskCounts?': RiskCountsSchema,
  'ImprovementStatus?': WorkloadImprovementStatusSchema,
}).describe('A workload summary return object.')

export type WorkloadSummary = typeof WorkloadSummarySchema.infer

export const MilestoneSummarySchema = type({
  'MilestoneNumber?': MilestoneNumberSchema,
  'MilestoneName?': MilestoneNameSchema,
  'RecordedAt?': TimestampSchema,
  'WorkloadSummary?': WorkloadSummarySchema,
}).describe('A milestone summary return object.')

export type MilestoneSummary = typeof MilestoneSummarySchema.infer

export const MilestoneSummariesSchema = type(MilestoneSummarySchema)
  .array()
  .describe('A list of milestone summaries.')

export type MilestoneSummaries = typeof MilestoneSummariesSchema.infer

export const ListMilestonesOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneSummaries?': MilestoneSummariesSchema,
  'NextToken?': NextTokenSchema,
}).describe('Output of a list milestones call.')

export type ListMilestonesOutput = typeof ListMilestonesOutputSchema.infer

export const NotificationTypeSchema = type("'LENS_VERSION_UPGRADED' | 'LENS_VERSION_DEPRECATED'")

export type NotificationType = typeof NotificationTypeSchema.infer

export const LensUpgradeSummarySchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'WorkloadName?': WorkloadNameSchema,
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'CurrentLensVersion?': type(LensVersionSchema).and(
    type('unknown').describe('The current version of the lens.'),
  ),
  'LatestLensVersion?': type(LensVersionSchema).and(
    type('unknown').describe('The latest version of the lens.'),
  ),
}).describe('Lens upgrade summary return object.')

export type LensUpgradeSummary = typeof LensUpgradeSummarySchema.infer

export const NotificationSummarySchema = type({
  'Type?': type(NotificationTypeSchema).and(type('unknown').describe('The type of notification.')),
  'LensUpgradeSummary?': type(LensUpgradeSummarySchema).and(
    type('unknown').describe('Summary of lens upgrade.'),
  ),
}).describe('A notification summary return object.')

export type NotificationSummary = typeof NotificationSummarySchema.infer

export const NotificationSummariesSchema = type(NotificationSummarySchema).array()

export type NotificationSummaries = typeof NotificationSummariesSchema.infer

export const ListNotificationsOutputSchema = type({
  'NotificationSummaries?': type(NotificationSummariesSchema).and(
    type('unknown').describe('List of lens notification summaries in a workload.'),
  ),
  'NextToken?': NextTokenSchema,
})

export type ListNotificationsOutput = typeof ListNotificationsOutputSchema.infer

export const PermissionTypeSchema = type("'READONLY' | 'CONTRIBUTOR'").describe(
  'Permission granted on a workload share.',
)

export type PermissionType = typeof PermissionTypeSchema.infer

export const ShareResourceTypeSchema = type("'WORKLOAD' | 'LENS'")

export type ShareResourceType = typeof ShareResourceTypeSchema.infer

export const ShareInvitationSummarySchema = type({
  'ShareInvitationId?': type(ShareInvitationIdSchema).and(
    type('unknown').describe('The ID assigned to the share invitation.'),
  ),
  'SharedBy?': AwsAccountIdSchema,
  'SharedWith?': SharedWithSchema,
  'PermissionType?': PermissionTypeSchema,
  'ShareResourceType?': type(ShareResourceTypeSchema).and(
    type('unknown').describe('The resource type of the share invitation.'),
  ),
  'WorkloadName?': WorkloadNameSchema,
  'WorkloadId?': WorkloadIdSchema,
  'LensName?': LensNameSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
}).describe('A share invitation summary return object.')

export type ShareInvitationSummary = typeof ShareInvitationSummarySchema.infer

export const ShareInvitationSummariesSchema = type(ShareInvitationSummarySchema).array()

export type ShareInvitationSummaries = typeof ShareInvitationSummariesSchema.infer

export const ListShareInvitationsOutputSchema = type({
  'ShareInvitationSummaries?': type(ShareInvitationSummariesSchema).and(
    type('unknown').describe('List of share invitation summaries in a workload.'),
  ),
  'NextToken?': NextTokenSchema,
}).describe('Input for List Share Invitations')

export type ListShareInvitationsOutput = typeof ListShareInvitationsOutputSchema.infer

export const ListTagsForResourceOutputSchema = type({
  'Tags?': type(TagMapSchema).and(type('unknown').describe('The tags for the resource.')),
})

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutputSchema.infer

export const WorkloadShareSummarySchema = type({
  'ShareId?': ShareIdSchema,
  'SharedWith?': SharedWithSchema,
  'PermissionType?': PermissionTypeSchema,
  'Status?': ShareStatusSchema,
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('Optional message to compliment the Status field.'),
  ),
}).describe('A workload share summary return object.')

export type WorkloadShareSummary = typeof WorkloadShareSummarySchema.infer

export const WorkloadShareSummariesSchema = type(WorkloadShareSummarySchema)
  .array()
  .describe('A list of workload share summaries.')

export type WorkloadShareSummaries = typeof WorkloadShareSummariesSchema.infer

export const ListWorkloadSharesOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'WorkloadShareSummaries?': WorkloadShareSummariesSchema,
  'NextToken?': NextTokenSchema,
}).describe('Input for List Workload Share')

export type ListWorkloadSharesOutput = typeof ListWorkloadSharesOutputSchema.infer

export const WorkloadSummariesSchema = type(WorkloadSummarySchema)
  .array()
  .describe('A list of workload summaries.')

export type WorkloadSummaries = typeof WorkloadSummariesSchema.infer

export const ListWorkloadsOutputSchema = type({
  'WorkloadSummaries?': WorkloadSummariesSchema,
  'NextToken?': NextTokenSchema,
}).describe('Output of a list workloads call.')

export type ListWorkloadsOutput = typeof ListWorkloadsOutputSchema.infer

export const TagResourceOutputSchema = type({})

export type TagResourceOutput = typeof TagResourceOutputSchema.infer

export const UntagResourceOutputSchema = type({})

export type UntagResourceOutput = typeof UntagResourceOutputSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateAnswerOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'Answer?': AnswerSchema,
}).describe('Output of a update answer call.')

export type UpdateAnswerOutput = typeof UpdateAnswerOutputSchema.infer

export const ChoiceUpdateSchema = type({
  Status: type(ChoiceStatusSchema).and(type('unknown').describe('The status of a choice.')),
  'Reason?': type(ChoiceReasonSchema).and(
    type('unknown').describe(
      'The reason why a choice is non-applicable to a question in your workload.',
    ),
  ),
  'Notes?': type(ChoiceNotesSchema).and(
    type('unknown').describe('The notes associated with a choice.'),
  ),
}).describe('A list of choices to be updated.')

export type ChoiceUpdate = typeof ChoiceUpdateSchema.infer

export const UpdateLensReviewOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'LensReview?': LensReviewSchema,
}).describe('Output of a update lens review call.')

export type UpdateLensReviewOutput = typeof UpdateLensReviewOutputSchema.infer

export const ShareInvitationSchema = type({
  'ShareInvitationId?': type(ShareInvitationIdSchema).and(
    type('unknown').describe('The ID assigned to the share invitation.'),
  ),
  'ShareResourceType?': type(ShareResourceTypeSchema).and(
    type('unknown').describe('The resource type of the share invitation.'),
  ),
  'WorkloadId?': WorkloadIdSchema,
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
}).describe('The share invitation.')

export type ShareInvitation = typeof ShareInvitationSchema.infer

export const UpdateShareInvitationOutputSchema = type({
  'ShareInvitation?': type(ShareInvitationSchema).and(
    type('unknown').describe('The updated workload or custom lens share invitation.'),
  ),
})

export type UpdateShareInvitationOutput = typeof UpdateShareInvitationOutputSchema.infer

export const UpdateWorkloadOutputSchema = type({ 'Workload?': WorkloadSchema }).describe(
  'Output of an update workload call.',
)

export type UpdateWorkloadOutput = typeof UpdateWorkloadOutputSchema.infer

export const WorkloadShareSchema = type({
  'ShareId?': ShareIdSchema,
  'SharedBy?': AwsAccountIdSchema,
  'SharedWith?': SharedWithSchema,
  'PermissionType?': PermissionTypeSchema,
  'Status?': ShareStatusSchema,
  'WorkloadName?': WorkloadNameSchema,
  'WorkloadId?': WorkloadIdSchema,
}).describe('A workload share return object.')

export type WorkloadShare = typeof WorkloadShareSchema.infer

export const UpdateWorkloadShareOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'WorkloadShare?': WorkloadShareSchema,
}).describe('Input for Update Workload Share')

export type UpdateWorkloadShareOutput = typeof UpdateWorkloadShareOutputSchema.infer

export const LensAliasesSchema = type(type(LensAliasSchema).array())
  .and(type('unknown[] >= 1'))
  .describe(
    '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
  )

export type LensAliases = typeof LensAliasesSchema.infer

export const AssociateLensesInputSchema = type({ LensAliases: LensAliasesSchema }).describe(
  'Input to associate lens reviews.',
)

export type AssociateLensesInput = typeof AssociateLensesInputSchema.infer

export const ChoiceUpdatesSchema = type({ '[string]': ChoiceUpdateSchema })

export type ChoiceUpdates = typeof ChoiceUpdatesSchema.infer

export const ClientRequestTokenSchema = type('string').describe(
  '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
)

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const CreateLensShareInputSchema = type({
  SharedWith: SharedWithSchema,
  ClientRequestToken: ClientRequestTokenSchema,
})

export type CreateLensShareInput = typeof CreateLensShareInputSchema.infer

export const IsMajorVersionSchema = type('boolean')

export type IsMajorVersion = typeof IsMajorVersionSchema.infer

export const CreateLensVersionInputSchema = type({
  LensVersion: type(LensVersionSchema).and(
    type('unknown').describe('The version of the lens being created.'),
  ),
  'IsMajorVersion?': type(IsMajorVersionSchema).and(
    type('unknown').describe('Set to true if this new major lens version.'),
  ),
  ClientRequestToken: ClientRequestTokenSchema,
})

export type CreateLensVersionInput = typeof CreateLensVersionInputSchema.infer

export const CreateMilestoneInputSchema = type({
  MilestoneName: MilestoneNameSchema,
  ClientRequestToken: ClientRequestTokenSchema,
}).describe('Input for milestone creation.')

export type CreateMilestoneInput = typeof CreateMilestoneInputSchema.infer

export const CreateWorkloadInputSchema = type({
  WorkloadName: WorkloadNameSchema,
  Description: WorkloadDescriptionSchema,
  Environment: WorkloadEnvironmentSchema,
  'AccountIds?': WorkloadAccountIdsSchema,
  'AwsRegions?': WorkloadAwsRegionsSchema,
  'NonAwsRegions?': WorkloadNonAwsRegionsSchema,
  'PillarPriorities?': WorkloadPillarPrioritiesSchema,
  'ArchitecturalDesign?': WorkloadArchitecturalDesignSchema,
  'ReviewOwner?': WorkloadReviewOwnerSchema,
  'IndustryType?': WorkloadIndustryTypeSchema,
  'Industry?': WorkloadIndustrySchema,
  Lenses: WorkloadLensesSchema,
  'Notes?': NotesSchema,
  ClientRequestToken: ClientRequestTokenSchema,
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags to be associated with the workload.'),
  ),
  'DiscoveryConfig?': type(WorkloadDiscoveryConfigSchema).and(
    type('unknown').describe(
      'Well-Architected discovery configuration settings associated to the workload.',
    ),
  ),
  'Applications?': type(WorkloadApplicationsSchema).and(
    type('unknown').describe('List of AppRegistry application ARNs associated to the workload.'),
  ),
}).describe('Input for workload creation.')

export type CreateWorkloadInput = typeof CreateWorkloadInputSchema.infer

export const CreateWorkloadShareInputSchema = type({
  SharedWith: SharedWithSchema,
  PermissionType: PermissionTypeSchema,
  ClientRequestToken: ClientRequestTokenSchema,
}).describe('Input for Create Workload Share')

export type CreateWorkloadShareInput = typeof CreateWorkloadShareInputSchema.infer

export const LensStatusTypeSchema = type("'ALL' | 'DRAFT' | 'PUBLISHED'")

export type LensStatusType = typeof LensStatusTypeSchema.infer

export const DeleteLensInputSchema = type({})

export type DeleteLensInput = typeof DeleteLensInputSchema.infer

export const DeleteLensShareInputSchema = type({})

export type DeleteLensShareInput = typeof DeleteLensShareInputSchema.infer

export const DeleteWorkloadInputSchema = type({}).describe('Input for workload deletion.')

export type DeleteWorkloadInput = typeof DeleteWorkloadInputSchema.infer

export const DeleteWorkloadShareInputSchema = type({}).describe('Input for Delete Workload Share')

export type DeleteWorkloadShareInput = typeof DeleteWorkloadShareInputSchema.infer

export const DisassociateLensesInputSchema = type({ LensAliases: LensAliasesSchema }).describe(
  'Input to disassociate lens reviews.',
)

export type DisassociateLensesInput = typeof DisassociateLensesInputSchema.infer

export const ExportLensInputSchema = type({})

export type ExportLensInput = typeof ExportLensInputSchema.infer

export const GetAnswerInputSchema = type({}).describe('Input to get answer.')

export type GetAnswerInput = typeof GetAnswerInputSchema.infer

export const ReportFormatSchema = type("'PDF' | 'JSON'")

export type ReportFormat = typeof ReportFormatSchema.infer

export const IncludeSharedResourcesSchema = type('boolean')

export type IncludeSharedResources = typeof IncludeSharedResourcesSchema.infer

export const GetConsolidatedReportMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 15',
)

export type GetConsolidatedReportMaxResults = typeof GetConsolidatedReportMaxResultsSchema.infer

export const GetConsolidatedReportInputSchema = type({})

export type GetConsolidatedReportInput = typeof GetConsolidatedReportInputSchema.infer

export const GetLensInputSchema = type({})

export type GetLensInput = typeof GetLensInputSchema.infer

export const GetLensReviewInputSchema = type({}).describe('Input to get lens review.')

export type GetLensReviewInput = typeof GetLensReviewInputSchema.infer

export const GetLensReviewReportInputSchema = type({}).describe('Input to get lens review report.')

export type GetLensReviewReportInput = typeof GetLensReviewReportInputSchema.infer

export const GetLensVersionDifferenceInputSchema = type({})

export type GetLensVersionDifferenceInput = typeof GetLensVersionDifferenceInputSchema.infer

export const GetMilestoneInputSchema = type({}).describe('Input to get a milestone.')

export type GetMilestoneInput = typeof GetMilestoneInputSchema.infer

export const GetWorkloadInputSchema = type({}).describe('Input to get a workload.')

export type GetWorkloadInput = typeof GetWorkloadInputSchema.infer

export const ImportLensInputSchema = type({
  'LensAlias?': LensAliasSchema,
  JSONString: type(LensJSONSchema).and(
    type('unknown').describe('The JSON representation of a lens.'),
  ),
  ClientRequestToken: ClientRequestTokenSchema,
  'Tags?': type(TagMapSchema).and(type('unknown').describe('Tags to associate to a lens.')),
})

export type ImportLensInput = typeof ImportLensInputSchema.infer

export const LensNamePrefixSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
)

export type LensNamePrefix = typeof LensNamePrefixSchema.infer

export const ListAnswersMaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type ListAnswersMaxResults = typeof ListAnswersMaxResultsSchema.infer

export const ListAnswersInputSchema = type({}).describe('Input to list answers.')

export type ListAnswersInput = typeof ListAnswersInputSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 50').describe(
  'The maximum number of results to return for this request.',
)

export type MaxResults = typeof MaxResultsSchema.infer

export const ListCheckDetailsInputSchema = type({
  'NextToken?': NextTokenSchema,
  'MaxResults?': MaxResultsSchema,
  LensArn: type(LensArnSchema).and(type('unknown').describe('Well-Architected Lens ARN.')),
  PillarId: PillarIdSchema,
  QuestionId: QuestionIdSchema,
  ChoiceId: ChoiceIdSchema,
})

export type ListCheckDetailsInput = typeof ListCheckDetailsInputSchema.infer

export const ListCheckSummariesInputSchema = type({
  'NextToken?': NextTokenSchema,
  'MaxResults?': MaxResultsSchema,
  LensArn: type(LensArnSchema).and(type('unknown').describe('Well-Architected Lens ARN.')),
  PillarId: PillarIdSchema,
  QuestionId: QuestionIdSchema,
  ChoiceId: ChoiceIdSchema,
})

export type ListCheckSummariesInput = typeof ListCheckSummariesInputSchema.infer

export const ListLensReviewImprovementsMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type ListLensReviewImprovementsMaxResults =
  typeof ListLensReviewImprovementsMaxResultsSchema.infer

export const ListLensReviewImprovementsInputSchema = type({}).describe(
  'Input to list lens review improvements.',
)

export type ListLensReviewImprovementsInput = typeof ListLensReviewImprovementsInputSchema.infer

export const ListLensReviewsInputSchema = type({}).describe('Input to list lens reviews.')

export type ListLensReviewsInput = typeof ListLensReviewsInputSchema.infer

export const SharedWithPrefixSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
)

export type SharedWithPrefix = typeof SharedWithPrefixSchema.infer

export const ListWorkloadSharesMaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type ListWorkloadSharesMaxResults = typeof ListWorkloadSharesMaxResultsSchema.infer

export const ListLensSharesInputSchema = type({})

export type ListLensSharesInput = typeof ListLensSharesInputSchema.infer

export const ListLensesInputSchema = type({}).describe('Input to list lenses.')

export type ListLensesInput = typeof ListLensesInputSchema.infer

export const ListMilestonesInputSchema = type({
  'NextToken?': NextTokenSchema,
  'MaxResults?': MaxResultsSchema,
}).describe('Input to list all milestones for a workload.')

export type ListMilestonesInput = typeof ListMilestonesInputSchema.infer

export const ListNotificationsMaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type ListNotificationsMaxResults = typeof ListNotificationsMaxResultsSchema.infer

export const ListNotificationsInputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'NextToken?': NextTokenSchema,
  'MaxResults?': type(ListNotificationsMaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return for this request.'),
  ),
})

export type ListNotificationsInput = typeof ListNotificationsInputSchema.infer

export const WorkloadNamePrefixSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe(
    'An optional string added to the beginning of each workload name returned in the results.',
  )

export type WorkloadNamePrefix = typeof WorkloadNamePrefixSchema.infer

export const ListShareInvitationsMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 50',
)

export type ListShareInvitationsMaxResults = typeof ListShareInvitationsMaxResultsSchema.infer

export const ListShareInvitationsInputSchema = type({}).describe('Input for List Share Invitations')

export type ListShareInvitationsInput = typeof ListShareInvitationsInputSchema.infer

export const ListTagsForResourceInputSchema = type({})

export type ListTagsForResourceInput = typeof ListTagsForResourceInputSchema.infer

export const ListWorkloadSharesInputSchema = type({}).describe('Input for List Workload Share')

export type ListWorkloadSharesInput = typeof ListWorkloadSharesInputSchema.infer

export const ListWorkloadsMaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type ListWorkloadsMaxResults = typeof ListWorkloadsMaxResultsSchema.infer

export const ListWorkloadsInputSchema = type({
  'WorkloadNamePrefix?': WorkloadNamePrefixSchema,
  'NextToken?': NextTokenSchema,
  'MaxResults?': type(ListWorkloadsMaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return for this request.'),
  ),
}).describe('Input to list all workloads.')

export type ListWorkloadsInput = typeof ListWorkloadsInputSchema.infer

export const OrganizationSharingStatusSchema = type("'ENABLED' | 'DISABLED'")

export type OrganizationSharingStatus = typeof OrganizationSharingStatusSchema.infer

export const PillarNotesSchema = type({ '[string]': NotesSchema }).describe(
  'List of pillar notes of a lens review in a workload.',
)

export type PillarNotes = typeof PillarNotesSchema.infer

export const ShareInvitationActionSchema = type("'ACCEPT' | 'REJECT'").describe(
  'Share invitation action taken by contributor.',
)

export type ShareInvitationAction = typeof ShareInvitationActionSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceInputSchema = type({
  Tags: type(TagMapSchema).and(type('unknown').describe('The tags for the resource.')),
})

export type TagResourceInput = typeof TagResourceInputSchema.infer

export const UntagResourceInputSchema = type({})

export type UntagResourceInput = typeof UntagResourceInputSchema.infer

export const UpdateAnswerInputSchema = type({
  'SelectedChoices?': SelectedChoicesSchema,
  'ChoiceUpdates?': type(ChoiceUpdatesSchema).and(
    type('unknown').describe(
      'A list of choices to update on a question in your workload. The String key corresponds to the choice ID to be updated.',
    ),
  ),
  'Notes?': NotesSchema,
  'IsApplicable?': IsApplicableSchema,
  'Reason?': type(AnswerReasonSchema).and(
    type('unknown').describe('The reason why a question is not applicable to your workload.'),
  ),
}).describe('Input to update answer.')

export type UpdateAnswerInput = typeof UpdateAnswerInputSchema.infer

export const UpdateGlobalSettingsInputSchema = type({
  'OrganizationSharingStatus?': type(OrganizationSharingStatusSchema).and(
    type('unknown').describe('The status of organization sharing settings.'),
  ),
})

export type UpdateGlobalSettingsInput = typeof UpdateGlobalSettingsInputSchema.infer

export const UpdateLensReviewInputSchema = type({
  'LensNotes?': NotesSchema,
  'PillarNotes?': PillarNotesSchema,
}).describe('Input for update lens review.')

export type UpdateLensReviewInput = typeof UpdateLensReviewInputSchema.infer

export const UpdateShareInvitationInputSchema = type({
  ShareInvitationAction: ShareInvitationActionSchema,
}).describe('Input for Update Share Invitation')

export type UpdateShareInvitationInput = typeof UpdateShareInvitationInputSchema.infer

export const UpdateWorkloadInputSchema = type({
  'WorkloadName?': WorkloadNameSchema,
  'Description?': WorkloadDescriptionSchema,
  'Environment?': WorkloadEnvironmentSchema,
  'AccountIds?': WorkloadAccountIdsSchema,
  'AwsRegions?': WorkloadAwsRegionsSchema,
  'NonAwsRegions?': WorkloadNonAwsRegionsSchema,
  'PillarPriorities?': WorkloadPillarPrioritiesSchema,
  'ArchitecturalDesign?': WorkloadArchitecturalDesignSchema,
  'ReviewOwner?': WorkloadReviewOwnerSchema,
  'IsReviewOwnerUpdateAcknowledged?': type(IsReviewOwnerUpdateAcknowledgedSchema).and(
    type('unknown').describe(
      '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
    ),
  ),
  'IndustryType?': WorkloadIndustryTypeSchema,
  'Industry?': WorkloadIndustrySchema,
  'Notes?': NotesSchema,
  'ImprovementStatus?': WorkloadImprovementStatusSchema,
  'DiscoveryConfig?': type(WorkloadDiscoveryConfigSchema).and(
    type('unknown').describe(
      'Well-Architected discovery configuration settings to associate to the workload.',
    ),
  ),
  'Applications?': type(WorkloadApplicationsSchema).and(
    type('unknown').describe('List of AppRegistry application ARNs to associate to the workload.'),
  ),
}).describe('Input to update a workload.')

export type UpdateWorkloadInput = typeof UpdateWorkloadInputSchema.infer

export const UpdateWorkloadShareInputSchema = type({
  PermissionType: PermissionTypeSchema,
}).describe('Input for Update Workload Share')

export type UpdateWorkloadShareInput = typeof UpdateWorkloadShareInputSchema.infer

export const UpgradeLensReviewInputSchema = type({
  MilestoneName: MilestoneNameSchema,
  'ClientRequestToken?': ClientRequestTokenSchema,
})

export type UpgradeLensReviewInput = typeof UpgradeLensReviewInputSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const patchWorkloadsWorkloadIdAssociateLensesHandler = defineHandler({
  param: {
    '~standard': type({
      WorkloadId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      LensAliases: type(type(LensAliasSchema).array())
        .and(type('unknown[] >= 1'))
        .describe(
          '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
        ),
    })['~standard'],
  },
})

export const postWorkloadsWorkloadIdMilestonesHandler = defineHandler({
  param: {
    '~standard': type({
      WorkloadId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      MilestoneName: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
        ),
      ClientRequestToken: type('string').describe(
        '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateMilestoneOutputSchema['~standard'] },
})

export const postWorkloadsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      WorkloadName: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
        ),
      Description: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
        .describe('The description for the workload.'),
      Environment: type("'PRODUCTION' | 'PREPRODUCTION'").describe(
        'The environment for the workload.',
      ),
      'AccountIds?': type(type(AwsAccountIdSchema).array())
        .and(type('unknown[] <= 100'))
        .describe('The list of Amazon Web Services account IDs associated with the workload.'),
      'AwsRegions?': type(type(AwsRegionSchema).array())
        .and(type('unknown[] <= 50'))
        .describe(
          'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
        ),
      'NonAwsRegions?': type(type(WorkloadNonAwsRegionSchema).array())
        .and(type('unknown[] <= 5'))
        .describe(' The list of non-Amazon Web Services Regions associated with the workload.'),
      'PillarPriorities?': type(PillarIdSchema)
        .array()
        .describe(
          'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
        ),
      'ArchitecturalDesign?': type('string')
        .and(/^(|(https?|ftp):\/\/[^\s\/$.?#].[^\s]*)$/)
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The URL of the architectural design for the workload.'),
      'ReviewOwner?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
        ),
      'IndustryType?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
        ),
      'Industry?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The industry for the workload.'),
      Lenses: type(LensAliasSchema)
        .array()
        .describe(
          'The list of lenses associated with the workload. Each lens is identified by its <a>LensSummary$LensAlias</a>.',
        ),
      'Notes?': type('string')
        .narrow((data, ctx) => [...data].length <= 2084 || ctx.mustBe('at most 2084 characters'))
        .describe('The notes associated with the workload.'),
      ClientRequestToken: type('string').describe(
        '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
      ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags to be associated with the workload.',
      ),
      'DiscoveryConfig?': type({
        'TrustedAdvisorIntegrationStatus?': type(TrustedAdvisorIntegrationStatusSchema).and(
          type('unknown').describe(
            'Discovery integration status in respect to Trusted Advisor for the workload.',
          ),
        ),
      }).describe('Discovery configuration associated to the workload.'),
      'Applications?': type(type(ApplicationArnSchema).array())
        .and(type('unknown[] <= 1'))
        .describe('List of AppRegistry application ARNs associated to the workload.'),
    })['~standard'],
  },
  response: { '~standard': CreateWorkloadOutputSchema['~standard'] },
})

export const getWorkloadsWorkloadIdSharesHandler = defineHandler({
  param: {
    '~standard': type({
      WorkloadId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'SharedWithPrefix?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'NextToken?': type('string').describe(
        'The token to use to retrieve the next set of results.',
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'Status?': type(
        "'ACCEPTED' | 'REJECTED' | 'PENDING' | 'REVOKED' | 'EXPIRED' | 'ASSOCIATING' | 'ASSOCIATED' | 'FAILED'",
      ).describe('The status of a workload share.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListWorkloadSharesOutputSchema['~standard'] },
})

export const postWorkloadsWorkloadIdSharesHandler = defineHandler({
  param: {
    '~standard': type({
      WorkloadId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      SharedWith: type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
        ),
      PermissionType: type("'READONLY' | 'CONTRIBUTOR'").describe(
        'Permission granted on a workload share.',
      ),
      ClientRequestToken: type('string').describe(
        '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateWorkloadShareOutputSchema['~standard'] },
})

export const deleteWorkloadsWorkloadIdClientRequestTokenHandler = defineHandler({
  param: {
    '~standard': type({
      WorkloadId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      ClientRequestToken: type('string').describe(
        '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const deleteWorkloadsWorkloadIdSharesShareIdClientRequestTokenHandler = defineHandler({
  param: {
    '~standard': type({
      ShareId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe('The ID associated with the workload share.'),
      WorkloadId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      ClientRequestToken: type('string').describe(
        '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchWorkloadsWorkloadIdDisassociateLensesHandler = defineHandler({
  param: {
    '~standard': type({
      WorkloadId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      LensAliases: type(type(LensAliasSchema).array())
        .and(type('unknown[] >= 1'))
        .describe(
          '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
        ),
    })['~standard'],
  },
})

export const getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdHandler = defineHandler({
  param: {
    '~standard': type({
      WorkloadId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
      LensAlias: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        ),
      QuestionId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The ID of the question.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'MilestoneNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe(
          '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetAnswerOutputSchema['~standard'] },
})

export const patchWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdHandler = defineHandler({
  param: {
    '~standard': type({
      WorkloadId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
      LensAlias: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        ),
      QuestionId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The ID of the question.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'SelectedChoices?': type(ChoiceIdSchema)
        .array()
        .describe(
          '<p>List of selected choice IDs in a question answer.</p> <p>The values entered replace the previously selected choices.</p>',
        ),
      'ChoiceUpdates?': type({ '[string]': ChoiceUpdateSchema }).describe(
        'A list of choices to update on a question in your workload. The String key corresponds to the choice ID to be updated.',
      ),
      'Notes?': type('string')
        .narrow((data, ctx) => [...data].length <= 2084 || ctx.mustBe('at most 2084 characters'))
        .describe('The notes associated with the workload.'),
      'IsApplicable?': type('boolean').describe(
        'Defines whether this question is applicable to a lens review.',
      ),
      'Reason?': type(
        "'OUT_OF_SCOPE' | 'BUSINESS_PRIORITIES' | 'ARCHITECTURE_CONSTRAINTS' | 'OTHER' | 'NONE'",
      ).describe('The reason why a question is not applicable to your workload.'),
    })['~standard'],
  },
  response: { '~standard': UpdateAnswerOutputSchema['~standard'] },
})

export const getWorkloadsWorkloadIdLensReviewsLensAliasHandler = defineHandler({
  param: {
    '~standard': type({
      WorkloadId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
      LensAlias: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'MilestoneNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe(
          '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetLensReviewOutputSchema['~standard'] },
})

export const patchWorkloadsWorkloadIdLensReviewsLensAliasHandler = defineHandler({
  param: {
    '~standard': type({
      WorkloadId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
      LensAlias: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'LensNotes?': type('string')
        .narrow((data, ctx) => [...data].length <= 2084 || ctx.mustBe('at most 2084 characters'))
        .describe('The notes associated with the workload.'),
      'PillarNotes?': type({ '[string]': NotesSchema }).describe(
        'List of pillar notes of a lens review in a workload.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateLensReviewOutputSchema['~standard'] },
})

export const getWorkloadsWorkloadIdLensReviewsLensAliasReportHandler = defineHandler({
  param: {
    '~standard': type({
      WorkloadId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
      LensAlias: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'MilestoneNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe(
          '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetLensReviewReportOutputSchema['~standard'] },
})

export const getWorkloadsWorkloadIdMilestonesMilestoneNumberHandler = defineHandler({
  param: {
    '~standard': type({
      WorkloadId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
      MilestoneNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe(
          '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetMilestoneOutputSchema['~standard'] },
})

export const getWorkloadsWorkloadIdHandler = defineHandler({
  param: {
    '~standard': type({
      WorkloadId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetWorkloadOutputSchema['~standard'] },
})

export const patchWorkloadsWorkloadIdHandler = defineHandler({
  param: {
    '~standard': type({
      WorkloadId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'WorkloadName?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
        ),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
        .describe('The description for the workload.'),
      'Environment?': type("'PRODUCTION' | 'PREPRODUCTION'").describe(
        'The environment for the workload.',
      ),
      'AccountIds?': type(type(AwsAccountIdSchema).array())
        .and(type('unknown[] <= 100'))
        .describe('The list of Amazon Web Services account IDs associated with the workload.'),
      'AwsRegions?': type(type(AwsRegionSchema).array())
        .and(type('unknown[] <= 50'))
        .describe(
          'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
        ),
      'NonAwsRegions?': type(type(WorkloadNonAwsRegionSchema).array())
        .and(type('unknown[] <= 5'))
        .describe(' The list of non-Amazon Web Services Regions associated with the workload.'),
      'PillarPriorities?': type(PillarIdSchema)
        .array()
        .describe(
          'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
        ),
      'ArchitecturalDesign?': type('string')
        .and(/^(|(https?|ftp):\/\/[^\s\/$.?#].[^\s]*)$/)
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The URL of the architectural design for the workload.'),
      'ReviewOwner?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
        ),
      'IsReviewOwnerUpdateAcknowledged?': type('boolean').describe(
        '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
      ),
      'IndustryType?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
        ),
      'Industry?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The industry for the workload.'),
      'Notes?': type('string')
        .narrow((data, ctx) => [...data].length <= 2084 || ctx.mustBe('at most 2084 characters'))
        .describe('The notes associated with the workload.'),
      'ImprovementStatus?': type(
        "'NOT_APPLICABLE' | 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETE' | 'RISK_ACKNOWLEDGED'",
      ).describe('The improvement status for a workload.'),
      'DiscoveryConfig?': type({
        'TrustedAdvisorIntegrationStatus?': type(TrustedAdvisorIntegrationStatusSchema).and(
          type('unknown').describe(
            'Discovery integration status in respect to Trusted Advisor for the workload.',
          ),
        ),
      }).describe('Discovery configuration associated to the workload.'),
      'Applications?': type(type(ApplicationArnSchema).array())
        .and(type('unknown[] <= 1'))
        .describe('List of AppRegistry application ARNs to associate to the workload.'),
    })['~standard'],
  },
  response: { '~standard': UpdateWorkloadOutputSchema['~standard'] },
})

export const getWorkloadsWorkloadIdLensReviewsLensAliasAnswersHandler = defineHandler({
  param: {
    '~standard': type({
      WorkloadId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
      LensAlias: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'PillarId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
        ),
      'MilestoneNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe(
          '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
        ),
      'NextToken?': type('string').describe(
        'The token to use to retrieve the next set of results.',
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAnswersOutputSchema['~standard'] },
})

export const postWorkloadsWorkloadIdChecksHandler = defineHandler({
  param: {
    '~standard': type({
      WorkloadId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'NextToken?': type('string').describe(
        'The token to use to retrieve the next set of results.',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
        'The maximum number of results to return for this request.',
      ),
      LensArn: type('string').describe('Well-Architected Lens ARN.'),
      PillarId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
        ),
      QuestionId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The ID of the question.'),
      ChoiceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The ID of a choice.'),
    })['~standard'],
  },
  response: { '~standard': ListCheckDetailsOutputSchema['~standard'] },
})

export const postWorkloadsWorkloadIdCheckSummariesHandler = defineHandler({
  param: {
    '~standard': type({
      WorkloadId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'NextToken?': type('string').describe(
        'The token to use to retrieve the next set of results.',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
        'The maximum number of results to return for this request.',
      ),
      LensArn: type('string').describe('Well-Architected Lens ARN.'),
      PillarId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
        ),
      QuestionId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The ID of the question.'),
      ChoiceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The ID of a choice.'),
    })['~standard'],
  },
  response: { '~standard': ListCheckSummariesOutputSchema['~standard'] },
})

export const getWorkloadsWorkloadIdLensReviewsLensAliasImprovementsHandler = defineHandler({
  param: {
    '~standard': type({
      WorkloadId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
      LensAlias: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'PillarId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
        ),
      'MilestoneNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe(
          '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
        ),
      'NextToken?': type('string').describe(
        'The token to use to retrieve the next set of results.',
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLensReviewImprovementsOutputSchema['~standard'] },
})

export const getWorkloadsWorkloadIdLensReviewsHandler = defineHandler({
  param: {
    '~standard': type({
      WorkloadId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'MilestoneNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe(
          '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
        ),
      'NextToken?': type('string').describe(
        'The token to use to retrieve the next set of results.',
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50')
        .describe('The maximum number of results to return for this request.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLensReviewsOutputSchema['~standard'] },
})

export const postWorkloadsWorkloadIdMilestonesSummariesHandler = defineHandler({
  param: {
    '~standard': type({
      WorkloadId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'NextToken?': type('string').describe(
        'The token to use to retrieve the next set of results.',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
        'The maximum number of results to return for this request.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListMilestonesOutputSchema['~standard'] },
})

export const patchWorkloadsWorkloadIdSharesShareIdHandler = defineHandler({
  param: {
    '~standard': type({
      ShareId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe('The ID associated with the workload share.'),
      WorkloadId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      PermissionType: type("'READONLY' | 'CONTRIBUTOR'").describe(
        'Permission granted on a workload share.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateWorkloadShareOutputSchema['~standard'] },
})

export const putWorkloadsWorkloadIdLensReviewsLensAliasUpgradeHandler = defineHandler({
  param: {
    '~standard': type({
      WorkloadId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
      LensAlias: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      MilestoneName: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
        ),
      'ClientRequestToken?': type('string').describe(
        '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
      ),
    })['~standard'],
  },
})

export const getLensesLensAliasSharesHandler = defineHandler({
  param: {
    '~standard': type({
      LensAlias: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'SharedWithPrefix?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'NextToken?': type('string').describe(
        'The token to use to retrieve the next set of results.',
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'Status?': type(
        "'ACCEPTED' | 'REJECTED' | 'PENDING' | 'REVOKED' | 'EXPIRED' | 'ASSOCIATING' | 'ASSOCIATED' | 'FAILED'",
      ).describe('The status of a workload share.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLensSharesOutputSchema['~standard'] },
})

export const postLensesLensAliasSharesHandler = defineHandler({
  param: {
    '~standard': type({
      LensAlias: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      SharedWith: type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
        ),
      ClientRequestToken: type('string').describe(
        '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateLensShareOutputSchema['~standard'] },
})

export const postLensesLensAliasVersionsHandler = defineHandler({
  param: {
    '~standard': type({
      LensAlias: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      LensVersion: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe('The version of the lens being created.'),
      'IsMajorVersion?': type('boolean').describe('Set to true if this new major lens version.'),
      ClientRequestToken: type('string').describe(
        '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateLensVersionOutputSchema['~standard'] },
})

export const deleteLensesLensAliasClientRequestTokenLensStatusHandler = defineHandler({
  param: {
    '~standard': type({
      LensAlias: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      ClientRequestToken: type('string').describe(
        '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
      ),
      LensStatus: "'ALL' | 'DRAFT' | 'PUBLISHED'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const deleteLensesLensAliasSharesShareIdClientRequestTokenHandler = defineHandler({
  param: {
    '~standard': type({
      ShareId: type('string')
        .and(/[0-9a-f]{32}/)
        .describe('The ID associated with the workload share.'),
      LensAlias: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      ClientRequestToken: type('string').describe(
        '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getLensesLensAliasExportHandler = defineHandler({
  param: {
    '~standard': type({
      LensAlias: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'LensVersion?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ExportLensOutputSchema['~standard'] },
})

export const getLensesLensAliasHandler = defineHandler({
  param: {
    '~standard': type({
      LensAlias: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'LensVersion?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetLensOutputSchema['~standard'] },
})

export const getLensesLensAliasVersionDifferenceHandler = defineHandler({
  param: {
    '~standard': type({
      LensAlias: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'BaseLensVersion?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      'TargetLensVersion?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetLensVersionDifferenceOutputSchema['~standard'] },
})

export const getLensesHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': type('string').describe(
        'The token to use to retrieve the next set of results.',
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50')
        .describe('The maximum number of results to return for this request.'),
      'LensType?': "'AWS_OFFICIAL' | 'CUSTOM_SHARED' | 'CUSTOM_SELF'",
      'LensStatus?': "'ALL' | 'DRAFT' | 'PUBLISHED'",
      'LensName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The full name of the lens.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLensesOutputSchema['~standard'] },
})

export const getConsolidatedReportFormatHandler = defineHandler({
  query: {
    '~standard': type({
      Format: "'PDF' | 'JSON'",
      'IncludeSharedResources?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'NextToken?': type('string').describe(
        'The token to use to retrieve the next set of results.',
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 15'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetConsolidatedReportOutputSchema['~standard'] },
})

export const putImportLensHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'LensAlias?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        ),
      JSONString: type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow(
          (data, ctx) => [...data].length <= 500000 || ctx.mustBe('at most 500000 characters'),
        )
        .describe('The JSON representation of a lens.'),
      ClientRequestToken: type('string').describe(
        '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
      ),
      'Tags?': type({ '[string]': TagValueSchema }).describe('Tags to associate to a lens.'),
    })['~standard'],
  },
  response: { '~standard': ImportLensOutputSchema['~standard'] },
})

export const postNotificationsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'WorkloadId?': type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
      'NextToken?': type('string').describe(
        'The token to use to retrieve the next set of results.',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
        'The maximum number of results to return for this request.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListNotificationsOutputSchema['~standard'] },
})

export const getShareInvitationsHandler = defineHandler({
  query: {
    '~standard': type({
      'WorkloadNamePrefix?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'An optional string added to the beginning of each workload name returned in the results.',
        ),
      'LensNamePrefix?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'ShareResourceType?': "'WORKLOAD' | 'LENS'",
      'NextToken?': type('string').describe(
        'The token to use to retrieve the next set of results.',
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListShareInvitationsOutputSchema['~standard'] },
})

export const patchShareInvitationsShareInvitationIdHandler = defineHandler({
  param: {
    '~standard': type({ ShareInvitationId: type('string').and(/[0-9a-f]{32}/) })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      ShareInvitationAction: type("'ACCEPT' | 'REJECT'").describe(
        'Share invitation action taken by contributor.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateShareInvitationOutputSchema['~standard'] },
})

export const getTagsWorkloadArnHandler = defineHandler({
  param: {
    '~standard': type({ WorkloadArn: type('string').describe('The ARN for the workload.') })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceOutputSchema['~standard'] },
})

export const postTagsWorkloadArnHandler = defineHandler({
  param: {
    '~standard': type({ WorkloadArn: type('string').describe('The ARN for the workload.') })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Tags: type({ '[string]': TagValueSchema }).describe('The tags for the resource.'),
    })['~standard'],
  },
  response: { '~standard': TagResourceOutputSchema['~standard'] },
})

export const deleteTagsWorkloadArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({ WorkloadArn: type('string').describe('The ARN for the workload.') })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50')),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceOutputSchema['~standard'] },
})

export const postWorkloadsSummariesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'WorkloadNamePrefix?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'An optional string added to the beginning of each workload name returned in the results.',
        ),
      'NextToken?': type('string').describe(
        'The token to use to retrieve the next set of results.',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
        'The maximum number of results to return for this request.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListWorkloadsOutputSchema['~standard'] },
})

export const patchGlobalSettingsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'OrganizationSharingStatus?': type("'ENABLED' | 'DISABLED'").describe(
        'The status of organization sharing settings.',
      ),
    })['~standard'],
  },
})
