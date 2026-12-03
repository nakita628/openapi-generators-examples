import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const LensAliasSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe(
    '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
  )
  .configure({ ref: 'LensAlias' })

export type LensAlias = typeof LensAliasSchema.infer

export const ValidationExceptionSchema = type('unknown').configure({ ref: 'ValidationException' })

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown').configure({ ref: 'ConflictException' })

export type ConflictException = typeof ConflictExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown').configure({
  ref: 'InternalServerException',
})

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown').configure({
  ref: 'AccessDeniedException',
})

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown').configure({ ref: 'ThrottlingException' })

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ShareIdSchema = type('string')
  .and(/[0-9a-f]{32}/)
  .describe('The ID associated with the workload share.')
  .configure({ ref: 'ShareId' })

export type ShareId = typeof ShareIdSchema.infer

export const CreateLensShareOutputSchema = type({ 'ShareId?': ShareIdSchema }).configure({
  ref: 'CreateLensShareOutput',
})

export type CreateLensShareOutput = typeof CreateLensShareOutputSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown').configure({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const LensArnSchema = type('string').configure({ ref: 'LensArn' })

export type LensArn = typeof LensArnSchema.infer

export const LensVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
  .configure({ ref: 'LensVersion' })

export type LensVersion = typeof LensVersionSchema.infer

export const CreateLensVersionOutputSchema = type({
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'LensVersion?': type(LensVersionSchema).and(type('unknown').describe('The version of the lens.')),
}).configure({ ref: 'CreateLensVersionOutput' })

export type CreateLensVersionOutput = typeof CreateLensVersionOutputSchema.infer

export const WorkloadIdSchema = type('string')
  .and(/[0-9a-f]{32}/)
  .describe(
    'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
  )
  .configure({ ref: 'WorkloadId' })

export type WorkloadId = typeof WorkloadIdSchema.infer

export const MilestoneNumberSchema = type('number.integer >= 1 & number.integer <= 100')
  .describe('<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>')
  .configure({ ref: 'MilestoneNumber' })

export type MilestoneNumber = typeof MilestoneNumberSchema.infer

export const CreateMilestoneOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneNumber?': MilestoneNumberSchema,
})
  .describe('Output of a create milestone call.')
  .configure({ ref: 'CreateMilestoneOutput' })

export type CreateMilestoneOutput = typeof CreateMilestoneOutputSchema.infer

export const WorkloadArnSchema = type('string')
  .describe('The ARN for the workload.')
  .configure({ ref: 'WorkloadArn' })

export type WorkloadArn = typeof WorkloadArnSchema.infer

export const CreateWorkloadOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'WorkloadArn?': WorkloadArnSchema,
})
  .describe('Output of a create workload call.')
  .configure({ ref: 'CreateWorkloadOutput' })

export type CreateWorkloadOutput = typeof CreateWorkloadOutputSchema.infer

export const AwsAccountIdSchema = type('string')
  .and(/[0-9]{12}/)
  .describe('An Amazon Web Services account ID.')
  .configure({ ref: 'AwsAccountId' })

export type AwsAccountId = typeof AwsAccountIdSchema.infer

export const AwsRegionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe(
    'An Amazon Web Services Region, for example, <code>us-west-2</code> or <code>ap-northeast-1</code>.',
  )
  .configure({ ref: 'AwsRegion' })

export type AwsRegion = typeof AwsRegionSchema.infer

export const WorkloadNonAwsRegionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
  .configure({ ref: 'WorkloadNonAwsRegion' })

export type WorkloadNonAwsRegion = typeof WorkloadNonAwsRegionSchema.infer

export const PillarIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe(
    '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
  )
  .configure({ ref: 'PillarId' })

export type PillarId = typeof PillarIdSchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TrustedAdvisorIntegrationStatusSchema = type("'ENABLED' | 'DISABLED'").configure({
  ref: 'TrustedAdvisorIntegrationStatus',
})

export type TrustedAdvisorIntegrationStatus = typeof TrustedAdvisorIntegrationStatusSchema.infer

export const ApplicationArnSchema = type('string')
  .and(/arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[a-z0-9]+/)
  .narrow((data, ctx) => [...data].length <= 2084 || ctx.mustBe('at most 2084 characters'))
  .configure({ ref: 'ApplicationArn' })

export type ApplicationArn = typeof ApplicationArnSchema.infer

export const CreateWorkloadShareOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'ShareId?': ShareIdSchema,
})
  .describe('Input for Create Workload Share')
  .configure({ ref: 'CreateWorkloadShareOutput' })

export type CreateWorkloadShareOutput = typeof CreateWorkloadShareOutputSchema.infer

export const LensJSONSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 500000 || ctx.mustBe('at most 500000 characters'))
  .configure({ ref: 'LensJSON' })

export type LensJSON = typeof LensJSONSchema.infer

export const ExportLensOutputSchema = type({
  'LensJSON?': type(LensJSONSchema).and(
    type('unknown').describe('The JSON representation of a lens.'),
  ),
}).configure({ ref: 'ExportLensOutput' })

export type ExportLensOutput = typeof ExportLensOutputSchema.infer

export const QuestionIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe('The ID of the question.')
  .configure({ ref: 'QuestionId' })

export type QuestionId = typeof QuestionIdSchema.infer

export const QuestionTitleSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .describe('The title of the question.')
  .configure({ ref: 'QuestionTitle' })

export type QuestionTitle = typeof QuestionTitleSchema.infer

export const QuestionDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .describe('The description of the question.')
  .configure({ ref: 'QuestionDescription' })

export type QuestionDescription = typeof QuestionDescriptionSchema.infer

export const ImprovementPlanUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe(
    '<p>The improvement plan URL for a question in an Amazon Web Services official lenses.</p> <p>This value is only available if the question has been answered.</p> <p>This value does not apply to custom lenses.</p>',
  )
  .configure({ ref: 'ImprovementPlanUrl' })

export type ImprovementPlanUrl = typeof ImprovementPlanUrlSchema.infer

export const HelpfulResourceUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe(
    '<p>The helpful resource URL.</p> <p>For Amazon Web Services official lenses, this is the helpful resource URL for a question or choice.</p> <p>For custom lenses, this is the helpful resource URL for a question and is only provided if <code>HelpfulResourceDisplayText</code> was specified for the question.</p>',
  )
  .configure({ ref: 'HelpfulResourceUrl' })

export type HelpfulResourceUrl = typeof HelpfulResourceUrlSchema.infer

export const DisplayTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'DisplayText' })

export type DisplayText = typeof DisplayTextSchema.infer

export const ChoiceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe('The ID of a choice.')
  .configure({ ref: 'ChoiceId' })

export type ChoiceId = typeof ChoiceIdSchema.infer

export const ChoiceTitleSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .describe('The title of a choice.')
  .configure({ ref: 'ChoiceTitle' })

export type ChoiceTitle = typeof ChoiceTitleSchema.infer

export const ChoiceDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .describe('The description of a choice.')
  .configure({ ref: 'ChoiceDescription' })

export type ChoiceDescription = typeof ChoiceDescriptionSchema.infer

export const ChoiceContentDisplayTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'ChoiceContentDisplayText' })

export type ChoiceContentDisplayText = typeof ChoiceContentDisplayTextSchema.infer

export const ChoiceContentUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'ChoiceContentUrl' })

export type ChoiceContentUrl = typeof ChoiceContentUrlSchema.infer

export const ChoiceContentSchema = type({
  'DisplayText?': type(ChoiceContentDisplayTextSchema).and(
    type('unknown').describe('The display text for the choice content.'),
  ),
  'Url?': type(ChoiceContentUrlSchema).and(
    type('unknown').describe('The URL for the choice content.'),
  ),
})
  .describe('The choice content.')
  .configure({ ref: 'ChoiceContent' })

export type ChoiceContent = typeof ChoiceContentSchema.infer

export const AdditionalResourceTypeSchema = type(
  "'HELPFUL_RESOURCE' | 'IMPROVEMENT_PLAN'",
).configure({ ref: 'AdditionalResourceType' })

export type AdditionalResourceType = typeof AdditionalResourceTypeSchema.infer

export const UrlsSchema = type(ChoiceContentSchema).array().configure({ ref: 'Urls' })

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
})
  .describe(
    '<p>The choice level additional resources for a custom lens.</p> <p>This field does not apply to Amazon Web Services official lenses.</p>',
  )
  .configure({ ref: 'AdditionalResources' })

export type AdditionalResources = typeof AdditionalResourcesSchema.infer

export const AdditionalResourcesListSchema = type(AdditionalResourcesSchema)
  .array()
  .configure({ ref: 'AdditionalResourcesList' })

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
})
  .describe('A choice available to answer question.')
  .configure({ ref: 'Choice' })

export type Choice = typeof ChoiceSchema.infer

export const ChoicesSchema = type(ChoiceSchema)
  .array()
  .describe('List of choices available for a question.')
  .configure({ ref: 'Choices' })

export type Choices = typeof ChoicesSchema.infer

export const SelectedChoicesSchema = type(ChoiceIdSchema)
  .array()
  .describe(
    '<p>List of selected choice IDs in a question answer.</p> <p>The values entered replace the previously selected choices.</p>',
  )
  .configure({ ref: 'SelectedChoices' })

export type SelectedChoices = typeof SelectedChoicesSchema.infer

export const ChoiceStatusSchema = type("'SELECTED' | 'NOT_APPLICABLE' | 'UNSELECTED'").configure({
  ref: 'ChoiceStatus',
})

export type ChoiceStatus = typeof ChoiceStatusSchema.infer

export const ChoiceReasonSchema = type(
  "'OUT_OF_SCOPE' | 'BUSINESS_PRIORITIES' | 'ARCHITECTURE_CONSTRAINTS' | 'OTHER' | 'NONE'",
).configure({ ref: 'ChoiceReason' })

export type ChoiceReason = typeof ChoiceReasonSchema.infer

export const ChoiceNotesSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
  .configure({ ref: 'ChoiceNotes' })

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
})
  .describe('A choice that has been answered on a question in your workload.')
  .configure({ ref: 'ChoiceAnswer' })

export type ChoiceAnswer = typeof ChoiceAnswerSchema.infer

export const ChoiceAnswersSchema = type(ChoiceAnswerSchema)
  .array()
  .configure({ ref: 'ChoiceAnswers' })

export type ChoiceAnswers = typeof ChoiceAnswersSchema.infer

export const IsApplicableSchema = type('boolean')
  .describe('Defines whether this question is applicable to a lens review.')
  .configure({ ref: 'IsApplicable' })

export type IsApplicable = typeof IsApplicableSchema.infer

export const RiskSchema = type("'UNANSWERED' | 'HIGH' | 'MEDIUM' | 'NONE' | 'NOT_APPLICABLE'")
  .describe('The risk for a given workload, lens review, pillar, or question.')
  .configure({ ref: 'Risk' })

export type Risk = typeof RiskSchema.infer

export const NotesSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2084 || ctx.mustBe('at most 2084 characters'))
  .describe('The notes associated with the workload.')
  .configure({ ref: 'Notes' })

export type Notes = typeof NotesSchema.infer

export const AnswerReasonSchema = type(
  "'OUT_OF_SCOPE' | 'BUSINESS_PRIORITIES' | 'ARCHITECTURE_CONSTRAINTS' | 'OTHER' | 'NONE'",
).configure({ ref: 'AnswerReason' })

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
})
  .describe('An answer of the question.')
  .configure({ ref: 'Answer' })

export type Answer = typeof AnswerSchema.infer

export const GetAnswerOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneNumber?': MilestoneNumberSchema,
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'Answer?': AnswerSchema,
})
  .describe('Output of a get answer call.')
  .configure({ ref: 'GetAnswerOutput' })

export type GetAnswerOutput = typeof GetAnswerOutputSchema.infer

export const MetricTypeSchema = type("'WORKLOAD'").configure({ ref: 'MetricType' })

export type MetricType = typeof MetricTypeSchema.infer

export const CountSchema = type('number.integer >= 0')
  .describe('A non-negative integer that denotes how many.')
  .configure({ ref: 'Count' })

export type Count = typeof CountSchema.infer

export const RiskCountsSchema = type({ '[string]': CountSchema })
  .describe('A map from risk names to the count of how many questions have that rating.')
  .configure({ ref: 'RiskCounts' })

export type RiskCounts = typeof RiskCountsSchema.infer

export const WorkloadNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe(
    '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
  )
  .configure({ ref: 'WorkloadName' })

export type WorkloadName = typeof WorkloadNameSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe('The date and time recorded.')
  .configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const BestPracticeSchema = type({
  'ChoiceId?': ChoiceIdSchema,
  'ChoiceTitle?': ChoiceTitleSchema,
})
  .describe(
    'A best practice, or question choice, that has been identified as a risk in this question.',
  )
  .configure({ ref: 'BestPractice' })

export type BestPractice = typeof BestPracticeSchema.infer

export const BestPracticesSchema = type(BestPracticeSchema)
  .array()
  .configure({ ref: 'BestPractices' })

export type BestPractices = typeof BestPracticesSchema.infer

export const QuestionMetricSchema = type({
  'QuestionId?': QuestionIdSchema,
  'Risk?': RiskSchema,
  'BestPractices?': type(BestPracticesSchema).and(
    type('unknown').describe(
      'The best practices, or choices, that have been identified as contributing to risk in a question.',
    ),
  ),
})
  .describe('A metric for a particular question in the pillar. ')
  .configure({ ref: 'QuestionMetric' })

export type QuestionMetric = typeof QuestionMetricSchema.infer

export const QuestionMetricsSchema = type(QuestionMetricSchema)
  .array()
  .configure({ ref: 'QuestionMetrics' })

export type QuestionMetrics = typeof QuestionMetricsSchema.infer

export const PillarMetricSchema = type({
  'PillarId?': PillarIdSchema,
  'RiskCounts?': RiskCountsSchema,
  'Questions?': type(QuestionMetricsSchema).and(
    type('unknown').describe('The questions that have been identified as risks in the pillar.'),
  ),
})
  .describe('A metric for a particular pillar in a lens.')
  .configure({ ref: 'PillarMetric' })

export type PillarMetric = typeof PillarMetricSchema.infer

export const PillarMetricsSchema = type(PillarMetricSchema)
  .array()
  .configure({ ref: 'PillarMetrics' })

export type PillarMetrics = typeof PillarMetricsSchema.infer

export const LensMetricSchema = type({
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The lens ARN.')),
  'Pillars?': type(PillarMetricsSchema).and(
    type('unknown').describe('The metrics for the pillars in a lens.'),
  ),
  'RiskCounts?': RiskCountsSchema,
})
  .describe('A metric for a particular lens in a workload.')
  .configure({ ref: 'LensMetric' })

export type LensMetric = typeof LensMetricSchema.infer

export const LensMetricsSchema = type(LensMetricSchema).array().configure({ ref: 'LensMetrics' })

export type LensMetrics = typeof LensMetricsSchema.infer

export const LensesAppliedCountSchema = type('number.integer >= 0').configure({
  ref: 'LensesAppliedCount',
})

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
})
  .describe('A metric that contributes to the consolidated report.')
  .configure({ ref: 'ConsolidatedReportMetric' })

export type ConsolidatedReportMetric = typeof ConsolidatedReportMetricSchema.infer

export const ConsolidatedReportMetricsSchema = type(ConsolidatedReportMetricSchema)
  .array()
  .configure({ ref: 'ConsolidatedReportMetrics' })

export type ConsolidatedReportMetrics = typeof ConsolidatedReportMetricsSchema.infer

export const NextTokenSchema = type('string')
  .describe('The token to use to retrieve the next set of results.')
  .configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const Base64StringSchema = type('string')
  .describe(
    '<p>The Base64-encoded string representation of a lens review report.</p> <p>This data can be used to create a PDF file.</p> <p>Only returned by <a>GetConsolidatedReport</a> when <code>PDF</code> format is requested.</p>',
  )
  .configure({ ref: 'Base64String' })

export type Base64String = typeof Base64StringSchema.infer

export const GetConsolidatedReportOutputSchema = type({
  'Metrics?': type(ConsolidatedReportMetricsSchema).and(
    type('unknown').describe(
      '<p>The metrics that make up the consolidated report.</p> <p>Only returned when <code>JSON</code> format is requested.</p>',
    ),
  ),
  'NextToken?': NextTokenSchema,
  'Base64String?': Base64StringSchema,
}).configure({ ref: 'GetConsolidatedReportOutput' })

export type GetConsolidatedReportOutput = typeof GetConsolidatedReportOutputSchema.infer

export const LensNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe('The full name of the lens.')
  .configure({ ref: 'LensName' })

export type LensName = typeof LensNameSchema.infer

export const LensDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .describe('The description of the lens.')
  .configure({ ref: 'LensDescription' })

export type LensDescription = typeof LensDescriptionSchema.infer

export const LensOwnerSchema = type('string').configure({ ref: 'LensOwner' })

export type LensOwner = typeof LensOwnerSchema.infer

export const ShareInvitationIdSchema = type('string')
  .and(/[0-9a-f]{32}/)
  .configure({ ref: 'ShareInvitationId' })

export type ShareInvitationId = typeof ShareInvitationIdSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema }).configure({ ref: 'TagMap' })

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
})
  .describe('A lens return object.')
  .configure({ ref: 'Lens' })

export type Lens = typeof LensSchema.infer

export const GetLensOutputSchema = type({
  'Lens?': type(LensSchema).and(type('unknown').describe('A lens return object.')),
}).configure({ ref: 'GetLensOutput' })

export type GetLensOutput = typeof GetLensOutputSchema.infer

export const LensStatusSchema = type(
  "'CURRENT' | 'NOT_CURRENT' | 'DEPRECATED' | 'DELETED' | 'UNSHARED'",
).configure({ ref: 'LensStatus' })

export type LensStatus = typeof LensStatusSchema.infer

export const PillarNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe('The name of the pillar.')
  .configure({ ref: 'PillarName' })

export type PillarName = typeof PillarNameSchema.infer

export const PillarReviewSummarySchema = type({
  'PillarId?': PillarIdSchema,
  'PillarName?': PillarNameSchema,
  'Notes?': NotesSchema,
  'RiskCounts?': RiskCountsSchema,
})
  .describe('A pillar review summary of a lens review.')
  .configure({ ref: 'PillarReviewSummary' })

export type PillarReviewSummary = typeof PillarReviewSummarySchema.infer

export const PillarReviewSummariesSchema = type(PillarReviewSummarySchema)
  .array()
  .describe('List of pillar review summaries of lens review in a workload.')
  .configure({ ref: 'PillarReviewSummaries' })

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
})
  .describe('A lens review of a question.')
  .configure({ ref: 'LensReview' })

export type LensReview = typeof LensReviewSchema.infer

export const GetLensReviewOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneNumber?': MilestoneNumberSchema,
  'LensReview?': LensReviewSchema,
})
  .describe('Output of a get lens review call.')
  .configure({ ref: 'GetLensReviewOutput' })

export type GetLensReviewOutput = typeof GetLensReviewOutputSchema.infer

export const LensReviewReportSchema = type({
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'Base64String?': Base64StringSchema,
})
  .describe('A report of a lens review.')
  .configure({ ref: 'LensReviewReport' })

export type LensReviewReport = typeof LensReviewReportSchema.infer

export const GetLensReviewReportOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneNumber?': MilestoneNumberSchema,
  'LensReviewReport?': LensReviewReportSchema,
})
  .describe('Output of a get lens review report call.')
  .configure({ ref: 'GetLensReviewReportOutput' })

export type GetLensReviewReportOutput = typeof GetLensReviewReportOutputSchema.infer

export const DifferenceStatusSchema = type("'UPDATED' | 'NEW' | 'DELETED'").configure({
  ref: 'DifferenceStatus',
})

export type DifferenceStatus = typeof DifferenceStatusSchema.infer

export const QuestionDifferenceSchema = type({
  'QuestionId?': QuestionIdSchema,
  'QuestionTitle?': QuestionTitleSchema,
  'DifferenceStatus?': type(DifferenceStatusSchema).and(
    type('unknown').describe('Indicates the type of change to the question.'),
  ),
})
  .describe('A question difference return object.')
  .configure({ ref: 'QuestionDifference' })

export type QuestionDifference = typeof QuestionDifferenceSchema.infer

export const QuestionDifferencesSchema = type(QuestionDifferenceSchema)
  .array()
  .configure({ ref: 'QuestionDifferences' })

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
})
  .describe('A pillar difference return object.')
  .configure({ ref: 'PillarDifference' })

export type PillarDifference = typeof PillarDifferenceSchema.infer

export const PillarDifferencesSchema = type(PillarDifferenceSchema)
  .array()
  .configure({ ref: 'PillarDifferences' })

export type PillarDifferences = typeof PillarDifferencesSchema.infer

export const VersionDifferencesSchema = type({
  'PillarDifferences?': type(PillarDifferencesSchema).and(
    type('unknown').describe('The differences between the base and latest versions of the lens.'),
  ),
})
  .describe('The differences between the base and latest versions of the lens.')
  .configure({ ref: 'VersionDifferences' })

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
}).configure({ ref: 'GetLensVersionDifferenceOutput' })

export type GetLensVersionDifferenceOutput = typeof GetLensVersionDifferenceOutputSchema.infer

export const MilestoneNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe(
    '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
  )
  .configure({ ref: 'MilestoneName' })

export type MilestoneName = typeof MilestoneNameSchema.infer

export const WorkloadDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
  .describe('The description for the workload.')
  .configure({ ref: 'WorkloadDescription' })

export type WorkloadDescription = typeof WorkloadDescriptionSchema.infer

export const WorkloadEnvironmentSchema = type("'PRODUCTION' | 'PREPRODUCTION'")
  .describe('The environment for the workload.')
  .configure({ ref: 'WorkloadEnvironment' })

export type WorkloadEnvironment = typeof WorkloadEnvironmentSchema.infer

export const WorkloadAccountIdsSchema = type(type(AwsAccountIdSchema).array())
  .and(type('unknown[] <= 100'))
  .describe('The list of Amazon Web Services account IDs associated with the workload.')
  .configure({ ref: 'WorkloadAccountIds' })

export type WorkloadAccountIds = typeof WorkloadAccountIdsSchema.infer

export const WorkloadAwsRegionsSchema = type(type(AwsRegionSchema).array())
  .and(type('unknown[] <= 50'))
  .describe(
    'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
  )
  .configure({ ref: 'WorkloadAwsRegions' })

export type WorkloadAwsRegions = typeof WorkloadAwsRegionsSchema.infer

export const WorkloadNonAwsRegionsSchema = type(type(WorkloadNonAwsRegionSchema).array())
  .and(type('unknown[] <= 5'))
  .describe(' The list of non-Amazon Web Services Regions associated with the workload.')
  .configure({ ref: 'WorkloadNonAwsRegions' })

export type WorkloadNonAwsRegions = typeof WorkloadNonAwsRegionsSchema.infer

export const WorkloadArchitecturalDesignSchema = type('string')
  .and(/^(|(https?|ftp):\/\/[^\s\/$.?#].[^\s]*)$/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe('The URL of the architectural design for the workload.')
  .configure({ ref: 'WorkloadArchitecturalDesign' })

export type WorkloadArchitecturalDesign = typeof WorkloadArchitecturalDesignSchema.infer

export const WorkloadReviewOwnerSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe(
    'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
  )
  .configure({ ref: 'WorkloadReviewOwner' })

export type WorkloadReviewOwner = typeof WorkloadReviewOwnerSchema.infer

export const IsReviewOwnerUpdateAcknowledgedSchema = type('boolean').configure({
  ref: 'IsReviewOwnerUpdateAcknowledged',
})

export type IsReviewOwnerUpdateAcknowledged = typeof IsReviewOwnerUpdateAcknowledgedSchema.infer

export const WorkloadIndustryTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe(
    '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
  )
  .configure({ ref: 'WorkloadIndustryType' })

export type WorkloadIndustryType = typeof WorkloadIndustryTypeSchema.infer

export const WorkloadIndustrySchema = type('string')
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe('The industry for the workload.')
  .configure({ ref: 'WorkloadIndustry' })

export type WorkloadIndustry = typeof WorkloadIndustrySchema.infer

export const WorkloadImprovementStatusSchema = type(
  "'NOT_APPLICABLE' | 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETE' | 'RISK_ACKNOWLEDGED'",
)
  .describe('The improvement status for a workload.')
  .configure({ ref: 'WorkloadImprovementStatus' })

export type WorkloadImprovementStatus = typeof WorkloadImprovementStatusSchema.infer

export const WorkloadPillarPrioritiesSchema = type(PillarIdSchema)
  .array()
  .describe(
    'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
  )
  .configure({ ref: 'WorkloadPillarPriorities' })

export type WorkloadPillarPriorities = typeof WorkloadPillarPrioritiesSchema.infer

export const WorkloadLensesSchema = type(LensAliasSchema)
  .array()
  .describe(
    'The list of lenses associated with the workload. Each lens is identified by its <a>LensSummary$LensAlias</a>.',
  )
  .configure({ ref: 'WorkloadLenses' })

export type WorkloadLenses = typeof WorkloadLensesSchema.infer

export const WorkloadDiscoveryConfigSchema = type({
  'TrustedAdvisorIntegrationStatus?': type(TrustedAdvisorIntegrationStatusSchema).and(
    type('unknown').describe(
      'Discovery integration status in respect to Trusted Advisor for the workload.',
    ),
  ),
})
  .describe('Discovery configuration associated to the workload.')
  .configure({ ref: 'WorkloadDiscoveryConfig' })

export type WorkloadDiscoveryConfig = typeof WorkloadDiscoveryConfigSchema.infer

export const WorkloadApplicationsSchema = type(type(ApplicationArnSchema).array())
  .and(type('unknown[] <= 1'))
  .configure({ ref: 'WorkloadApplications' })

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
})
  .describe('A workload return object.')
  .configure({ ref: 'Workload' })

export type Workload = typeof WorkloadSchema.infer

export const MilestoneSchema = type({
  'MilestoneNumber?': MilestoneNumberSchema,
  'MilestoneName?': MilestoneNameSchema,
  'RecordedAt?': TimestampSchema,
  'Workload?': WorkloadSchema,
})
  .describe('A milestone return object.')
  .configure({ ref: 'Milestone' })

export type Milestone = typeof MilestoneSchema.infer

export const GetMilestoneOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'Milestone?': MilestoneSchema,
})
  .describe('Output of a get milestone call.')
  .configure({ ref: 'GetMilestoneOutput' })

export type GetMilestoneOutput = typeof GetMilestoneOutputSchema.infer

export const GetWorkloadOutputSchema = type({ 'Workload?': WorkloadSchema })
  .describe('Output of a get workload call.')
  .configure({ ref: 'GetWorkloadOutput' })

export type GetWorkloadOutput = typeof GetWorkloadOutputSchema.infer

export const ImportLensStatusSchema = type("'IN_PROGRESS' | 'COMPLETE' | 'ERROR'").configure({
  ref: 'ImportLensStatus',
})

export type ImportLensStatus = typeof ImportLensStatusSchema.infer

export const ImportLensOutputSchema = type({
  'LensArn?': type(LensArnSchema).and(
    type('unknown').describe('The ARN for the lens that was created or updated.'),
  ),
  'Status?': type(ImportLensStatusSchema).and(
    type('unknown').describe('The status of the imported lens.'),
  ),
}).configure({ ref: 'ImportLensOutput' })

export type ImportLensOutput = typeof ImportLensOutputSchema.infer

export const ChoiceAnswerSummarySchema = type({
  'ChoiceId?': ChoiceIdSchema,
  'Status?': type(ChoiceStatusSchema).and(type('unknown').describe('The status of a choice.')),
  'Reason?': type(ChoiceReasonSchema).and(
    type('unknown').describe(
      'The reason why a choice is non-applicable to a question in your workload.',
    ),
  ),
})
  .describe('A choice summary that has been answered on a question in your workload.')
  .configure({ ref: 'ChoiceAnswerSummary' })

export type ChoiceAnswerSummary = typeof ChoiceAnswerSummarySchema.infer

export const ChoiceAnswerSummariesSchema = type(ChoiceAnswerSummarySchema)
  .array()
  .configure({ ref: 'ChoiceAnswerSummaries' })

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
})
  .describe('An answer summary of a lens review in a workload.')
  .configure({ ref: 'AnswerSummary' })

export type AnswerSummary = typeof AnswerSummarySchema.infer

export const AnswerSummariesSchema = type(AnswerSummarySchema)
  .array()
  .describe('List of answer summaries of lens review in a workload.')
  .configure({ ref: 'AnswerSummaries' })

export type AnswerSummaries = typeof AnswerSummariesSchema.infer

export const ListAnswersOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneNumber?': MilestoneNumberSchema,
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'AnswerSummaries?': AnswerSummariesSchema,
  'NextToken?': NextTokenSchema,
})
  .describe('Output of a list answers call.')
  .configure({ ref: 'ListAnswersOutput' })

export type ListAnswersOutput = typeof ListAnswersOutputSchema.infer

export const CheckIdSchema = type('string').configure({ ref: 'CheckId' })

export type CheckId = typeof CheckIdSchema.infer

export const CheckNameSchema = type('string').configure({ ref: 'CheckName' })

export type CheckName = typeof CheckNameSchema.infer

export const CheckDescriptionSchema = type('string').configure({ ref: 'CheckDescription' })

export type CheckDescription = typeof CheckDescriptionSchema.infer

export const CheckProviderSchema = type("'TRUSTED_ADVISOR'").configure({ ref: 'CheckProvider' })

export type CheckProvider = typeof CheckProviderSchema.infer

export const CheckStatusSchema = type(
  "'OKAY' | 'WARNING' | 'ERROR' | 'NOT_AVAILABLE' | 'FETCH_FAILED'",
).configure({ ref: 'CheckStatus' })

export type CheckStatus = typeof CheckStatusSchema.infer

export const FlaggedResourcesSchema = type(
  'number.integer >= 1 & number.integer <= 9999',
).configure({ ref: 'FlaggedResources' })

export type FlaggedResources = typeof FlaggedResourcesSchema.infer

export const CheckFailureReasonSchema = type(
  "'ASSUME_ROLE_ERROR' | 'ACCESS_DENIED' | 'UNKNOWN_ERROR' | 'PREMIUM_SUPPORT_REQUIRED'",
).configure({ ref: 'CheckFailureReason' })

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
})
  .describe(
    'Account details for a Well-Architected best practice in relation to Trusted Advisor checks.',
  )
  .configure({ ref: 'CheckDetail' })

export type CheckDetail = typeof CheckDetailSchema.infer

export const CheckDetailsSchema = type(CheckDetailSchema).array().configure({ ref: 'CheckDetails' })

export type CheckDetails = typeof CheckDetailsSchema.infer

export const ListCheckDetailsOutputSchema = type({
  'CheckDetails?': type(CheckDetailsSchema).and(
    type('unknown').describe(
      'The details about the Trusted Advisor checks related to the Well-Architected best practice.',
    ),
  ),
  'NextToken?': NextTokenSchema,
}).configure({ ref: 'ListCheckDetailsOutput' })

export type ListCheckDetailsOutput = typeof ListCheckDetailsOutputSchema.infer

export const CheckStatusCountSchema = type('number.integer >= 1 & number.integer <= 101').configure(
  { ref: 'CheckStatusCount' },
)

export type CheckStatusCount = typeof CheckStatusCountSchema.infer

export const AccountSummarySchema = type({ '[string]': CheckStatusCountSchema })
  .describe(
    'Account summary for a Well-Architected best practice in relation to Trusted Advisor checks.',
  )
  .configure({ ref: 'AccountSummary' })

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
})
  .describe('Trusted Advisor check summary.')
  .configure({ ref: 'CheckSummary' })

export type CheckSummary = typeof CheckSummarySchema.infer

export const CheckSummariesSchema = type(CheckSummarySchema)
  .array()
  .configure({ ref: 'CheckSummaries' })

export type CheckSummaries = typeof CheckSummariesSchema.infer

export const ListCheckSummariesOutputSchema = type({
  'CheckSummaries?': type(CheckSummariesSchema).and(
    type('unknown').describe(
      'List of Trusted Advisor summaries related to the Well-Architected best practice.',
    ),
  ),
  'NextToken?': NextTokenSchema,
}).configure({ ref: 'ListCheckSummariesOutput' })

export type ListCheckSummariesOutput = typeof ListCheckSummariesOutputSchema.infer

export const ChoiceImprovementPlanSchema = type({
  'ChoiceId?': ChoiceIdSchema,
  'DisplayText?': type(DisplayTextSchema).and(
    type('unknown').describe('The display text for the improvement plan.'),
  ),
  'ImprovementPlanUrl?': ImprovementPlanUrlSchema,
})
  .describe('The choice level improvement plan.')
  .configure({ ref: 'ChoiceImprovementPlan' })

export type ChoiceImprovementPlan = typeof ChoiceImprovementPlanSchema.infer

export const ChoiceImprovementPlansSchema = type(ChoiceImprovementPlanSchema)
  .array()
  .configure({ ref: 'ChoiceImprovementPlans' })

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
})
  .describe('An improvement summary of a lens review in a workload.')
  .configure({ ref: 'ImprovementSummary' })

export type ImprovementSummary = typeof ImprovementSummarySchema.infer

export const ImprovementSummariesSchema = type(ImprovementSummarySchema)
  .array()
  .describe('List of improvement summaries of lens review in a workload.')
  .configure({ ref: 'ImprovementSummaries' })

export type ImprovementSummaries = typeof ImprovementSummariesSchema.infer

export const ListLensReviewImprovementsOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneNumber?': MilestoneNumberSchema,
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'ImprovementSummaries?': ImprovementSummariesSchema,
  'NextToken?': NextTokenSchema,
})
  .describe('Output of a list lens review improvements call.')
  .configure({ ref: 'ListLensReviewImprovementsOutput' })

export type ListLensReviewImprovementsOutput = typeof ListLensReviewImprovementsOutputSchema.infer

export const LensReviewSummarySchema = type({
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'LensVersion?': type(LensVersionSchema).and(type('unknown').describe('The version of the lens.')),
  'LensName?': LensNameSchema,
  'LensStatus?': type(LensStatusSchema).and(type('unknown').describe('The status of the lens.')),
  'UpdatedAt?': TimestampSchema,
  'RiskCounts?': RiskCountsSchema,
})
  .describe('A lens review summary of a workload.')
  .configure({ ref: 'LensReviewSummary' })

export type LensReviewSummary = typeof LensReviewSummarySchema.infer

export const LensReviewSummariesSchema = type(LensReviewSummarySchema)
  .array()
  .describe('List of lens summaries of lens reviews of a workload.')
  .configure({ ref: 'LensReviewSummaries' })

export type LensReviewSummaries = typeof LensReviewSummariesSchema.infer

export const ListLensReviewsOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneNumber?': MilestoneNumberSchema,
  'LensReviewSummaries?': LensReviewSummariesSchema,
  'NextToken?': NextTokenSchema,
})
  .describe('Output of a list lens reviews call.')
  .configure({ ref: 'ListLensReviewsOutput' })

export type ListLensReviewsOutput = typeof ListLensReviewsOutputSchema.infer

export const SharedWithSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe(
    'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
  )
  .configure({ ref: 'SharedWith' })

export type SharedWith = typeof SharedWithSchema.infer

export const ShareStatusSchema = type(
  "'ACCEPTED' | 'REJECTED' | 'PENDING' | 'REVOKED' | 'EXPIRED' | 'ASSOCIATING' | 'ASSOCIATED' | 'FAILED'",
)
  .describe('The status of a workload share.')
  .configure({ ref: 'ShareStatus' })

export type ShareStatus = typeof ShareStatusSchema.infer

export const StatusMessageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'StatusMessage' })

export type StatusMessage = typeof StatusMessageSchema.infer

export const LensShareSummarySchema = type({
  'ShareId?': ShareIdSchema,
  'SharedWith?': SharedWithSchema,
  'Status?': ShareStatusSchema,
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('Optional message to compliment the Status field.'),
  ),
})
  .describe('A lens share summary return object.')
  .configure({ ref: 'LensShareSummary' })

export type LensShareSummary = typeof LensShareSummarySchema.infer

export const LensShareSummariesSchema = type(LensShareSummarySchema)
  .array()
  .configure({ ref: 'LensShareSummaries' })

export type LensShareSummaries = typeof LensShareSummariesSchema.infer

export const ListLensSharesOutputSchema = type({
  'LensShareSummaries?': type(LensShareSummariesSchema).and(
    type('unknown').describe('A list of lens share summaries.'),
  ),
  'NextToken?': NextTokenSchema,
}).configure({ ref: 'ListLensSharesOutput' })

export type ListLensSharesOutput = typeof ListLensSharesOutputSchema.infer

export const LensTypeSchema = type("'AWS_OFFICIAL' | 'CUSTOM_SHARED' | 'CUSTOM_SELF'").configure({
  ref: 'LensType',
})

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
})
  .describe('A lens summary of a lens.')
  .configure({ ref: 'LensSummary' })

export type LensSummary = typeof LensSummarySchema.infer

export const LensSummariesSchema = type(LensSummarySchema)
  .array()
  .describe('List of lens summaries of available lenses.')
  .configure({ ref: 'LensSummaries' })

export type LensSummaries = typeof LensSummariesSchema.infer

export const ListLensesOutputSchema = type({
  'LensSummaries?': LensSummariesSchema,
  'NextToken?': NextTokenSchema,
})
  .describe('Output of a list lenses call.')
  .configure({ ref: 'ListLensesOutput' })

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
})
  .describe('A workload summary return object.')
  .configure({ ref: 'WorkloadSummary' })

export type WorkloadSummary = typeof WorkloadSummarySchema.infer

export const MilestoneSummarySchema = type({
  'MilestoneNumber?': MilestoneNumberSchema,
  'MilestoneName?': MilestoneNameSchema,
  'RecordedAt?': TimestampSchema,
  'WorkloadSummary?': WorkloadSummarySchema,
})
  .describe('A milestone summary return object.')
  .configure({ ref: 'MilestoneSummary' })

export type MilestoneSummary = typeof MilestoneSummarySchema.infer

export const MilestoneSummariesSchema = type(MilestoneSummarySchema)
  .array()
  .describe('A list of milestone summaries.')
  .configure({ ref: 'MilestoneSummaries' })

export type MilestoneSummaries = typeof MilestoneSummariesSchema.infer

export const ListMilestonesOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneSummaries?': MilestoneSummariesSchema,
  'NextToken?': NextTokenSchema,
})
  .describe('Output of a list milestones call.')
  .configure({ ref: 'ListMilestonesOutput' })

export type ListMilestonesOutput = typeof ListMilestonesOutputSchema.infer

export const NotificationTypeSchema = type(
  "'LENS_VERSION_UPGRADED' | 'LENS_VERSION_DEPRECATED'",
).configure({ ref: 'NotificationType' })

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
})
  .describe('Lens upgrade summary return object.')
  .configure({ ref: 'LensUpgradeSummary' })

export type LensUpgradeSummary = typeof LensUpgradeSummarySchema.infer

export const NotificationSummarySchema = type({
  'Type?': type(NotificationTypeSchema).and(type('unknown').describe('The type of notification.')),
  'LensUpgradeSummary?': type(LensUpgradeSummarySchema).and(
    type('unknown').describe('Summary of lens upgrade.'),
  ),
})
  .describe('A notification summary return object.')
  .configure({ ref: 'NotificationSummary' })

export type NotificationSummary = typeof NotificationSummarySchema.infer

export const NotificationSummariesSchema = type(NotificationSummarySchema)
  .array()
  .configure({ ref: 'NotificationSummaries' })

export type NotificationSummaries = typeof NotificationSummariesSchema.infer

export const ListNotificationsOutputSchema = type({
  'NotificationSummaries?': type(NotificationSummariesSchema).and(
    type('unknown').describe('List of lens notification summaries in a workload.'),
  ),
  'NextToken?': NextTokenSchema,
}).configure({ ref: 'ListNotificationsOutput' })

export type ListNotificationsOutput = typeof ListNotificationsOutputSchema.infer

export const PermissionTypeSchema = type("'READONLY' | 'CONTRIBUTOR'")
  .describe('Permission granted on a workload share.')
  .configure({ ref: 'PermissionType' })

export type PermissionType = typeof PermissionTypeSchema.infer

export const ShareResourceTypeSchema = type("'WORKLOAD' | 'LENS'").configure({
  ref: 'ShareResourceType',
})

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
})
  .describe('A share invitation summary return object.')
  .configure({ ref: 'ShareInvitationSummary' })

export type ShareInvitationSummary = typeof ShareInvitationSummarySchema.infer

export const ShareInvitationSummariesSchema = type(ShareInvitationSummarySchema)
  .array()
  .configure({ ref: 'ShareInvitationSummaries' })

export type ShareInvitationSummaries = typeof ShareInvitationSummariesSchema.infer

export const ListShareInvitationsOutputSchema = type({
  'ShareInvitationSummaries?': type(ShareInvitationSummariesSchema).and(
    type('unknown').describe('List of share invitation summaries in a workload.'),
  ),
  'NextToken?': NextTokenSchema,
})
  .describe('Input for List Share Invitations')
  .configure({ ref: 'ListShareInvitationsOutput' })

export type ListShareInvitationsOutput = typeof ListShareInvitationsOutputSchema.infer

export const ListTagsForResourceOutputSchema = type({
  'Tags?': type(TagMapSchema).and(type('unknown').describe('The tags for the resource.')),
}).configure({ ref: 'ListTagsForResourceOutput' })

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutputSchema.infer

export const WorkloadShareSummarySchema = type({
  'ShareId?': ShareIdSchema,
  'SharedWith?': SharedWithSchema,
  'PermissionType?': PermissionTypeSchema,
  'Status?': ShareStatusSchema,
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('Optional message to compliment the Status field.'),
  ),
})
  .describe('A workload share summary return object.')
  .configure({ ref: 'WorkloadShareSummary' })

export type WorkloadShareSummary = typeof WorkloadShareSummarySchema.infer

export const WorkloadShareSummariesSchema = type(WorkloadShareSummarySchema)
  .array()
  .describe('A list of workload share summaries.')
  .configure({ ref: 'WorkloadShareSummaries' })

export type WorkloadShareSummaries = typeof WorkloadShareSummariesSchema.infer

export const ListWorkloadSharesOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'WorkloadShareSummaries?': WorkloadShareSummariesSchema,
  'NextToken?': NextTokenSchema,
})
  .describe('Input for List Workload Share')
  .configure({ ref: 'ListWorkloadSharesOutput' })

export type ListWorkloadSharesOutput = typeof ListWorkloadSharesOutputSchema.infer

export const WorkloadSummariesSchema = type(WorkloadSummarySchema)
  .array()
  .describe('A list of workload summaries.')
  .configure({ ref: 'WorkloadSummaries' })

export type WorkloadSummaries = typeof WorkloadSummariesSchema.infer

export const ListWorkloadsOutputSchema = type({
  'WorkloadSummaries?': WorkloadSummariesSchema,
  'NextToken?': NextTokenSchema,
})
  .describe('Output of a list workloads call.')
  .configure({ ref: 'ListWorkloadsOutput' })

export type ListWorkloadsOutput = typeof ListWorkloadsOutputSchema.infer

export const TagResourceOutputSchema = type({}).configure({ ref: 'TagResourceOutput' })

export type TagResourceOutput = typeof TagResourceOutputSchema.infer

export const UntagResourceOutputSchema = type({}).configure({ ref: 'UntagResourceOutput' })

export type UntagResourceOutput = typeof UntagResourceOutputSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const UpdateAnswerOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'Answer?': AnswerSchema,
})
  .describe('Output of a update answer call.')
  .configure({ ref: 'UpdateAnswerOutput' })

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
})
  .describe('A list of choices to be updated.')
  .configure({ ref: 'ChoiceUpdate' })

export type ChoiceUpdate = typeof ChoiceUpdateSchema.infer

export const UpdateLensReviewOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'LensReview?': LensReviewSchema,
})
  .describe('Output of a update lens review call.')
  .configure({ ref: 'UpdateLensReviewOutput' })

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
})
  .describe('The share invitation.')
  .configure({ ref: 'ShareInvitation' })

export type ShareInvitation = typeof ShareInvitationSchema.infer

export const UpdateShareInvitationOutputSchema = type({
  'ShareInvitation?': type(ShareInvitationSchema).and(
    type('unknown').describe('The updated workload or custom lens share invitation.'),
  ),
}).configure({ ref: 'UpdateShareInvitationOutput' })

export type UpdateShareInvitationOutput = typeof UpdateShareInvitationOutputSchema.infer

export const UpdateWorkloadOutputSchema = type({ 'Workload?': WorkloadSchema })
  .describe('Output of an update workload call.')
  .configure({ ref: 'UpdateWorkloadOutput' })

export type UpdateWorkloadOutput = typeof UpdateWorkloadOutputSchema.infer

export const WorkloadShareSchema = type({
  'ShareId?': ShareIdSchema,
  'SharedBy?': AwsAccountIdSchema,
  'SharedWith?': SharedWithSchema,
  'PermissionType?': PermissionTypeSchema,
  'Status?': ShareStatusSchema,
  'WorkloadName?': WorkloadNameSchema,
  'WorkloadId?': WorkloadIdSchema,
})
  .describe('A workload share return object.')
  .configure({ ref: 'WorkloadShare' })

export type WorkloadShare = typeof WorkloadShareSchema.infer

export const UpdateWorkloadShareOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'WorkloadShare?': WorkloadShareSchema,
})
  .describe('Input for Update Workload Share')
  .configure({ ref: 'UpdateWorkloadShareOutput' })

export type UpdateWorkloadShareOutput = typeof UpdateWorkloadShareOutputSchema.infer

export const LensAliasesSchema = type(type(LensAliasSchema).array())
  .and(type('unknown[] >= 1'))
  .describe(
    '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
  )
  .configure({ ref: 'LensAliases' })

export type LensAliases = typeof LensAliasesSchema.infer

export const AssociateLensesInputSchema = type({ LensAliases: LensAliasesSchema })
  .describe('Input to associate lens reviews.')
  .configure({ ref: 'AssociateLensesInput' })

export type AssociateLensesInput = typeof AssociateLensesInputSchema.infer

export const ChoiceUpdatesSchema = type({ '[string]': ChoiceUpdateSchema }).configure({
  ref: 'ChoiceUpdates',
})

export type ChoiceUpdates = typeof ChoiceUpdatesSchema.infer

export const ClientRequestTokenSchema = type('string')
  .describe(
    '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
  )
  .configure({ ref: 'ClientRequestToken' })

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const CreateLensShareInputSchema = type({
  SharedWith: SharedWithSchema,
  ClientRequestToken: ClientRequestTokenSchema,
}).configure({ ref: 'CreateLensShareInput' })

export type CreateLensShareInput = typeof CreateLensShareInputSchema.infer

export const IsMajorVersionSchema = type('boolean').configure({ ref: 'IsMajorVersion' })

export type IsMajorVersion = typeof IsMajorVersionSchema.infer

export const CreateLensVersionInputSchema = type({
  LensVersion: type(LensVersionSchema).and(
    type('unknown').describe('The version of the lens being created.'),
  ),
  'IsMajorVersion?': type(IsMajorVersionSchema).and(
    type('unknown').describe('Set to true if this new major lens version.'),
  ),
  ClientRequestToken: ClientRequestTokenSchema,
}).configure({ ref: 'CreateLensVersionInput' })

export type CreateLensVersionInput = typeof CreateLensVersionInputSchema.infer

export const CreateMilestoneInputSchema = type({
  MilestoneName: MilestoneNameSchema,
  ClientRequestToken: ClientRequestTokenSchema,
})
  .describe('Input for milestone creation.')
  .configure({ ref: 'CreateMilestoneInput' })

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
})
  .describe('Input for workload creation.')
  .configure({ ref: 'CreateWorkloadInput' })

export type CreateWorkloadInput = typeof CreateWorkloadInputSchema.infer

export const CreateWorkloadShareInputSchema = type({
  SharedWith: SharedWithSchema,
  PermissionType: PermissionTypeSchema,
  ClientRequestToken: ClientRequestTokenSchema,
})
  .describe('Input for Create Workload Share')
  .configure({ ref: 'CreateWorkloadShareInput' })

export type CreateWorkloadShareInput = typeof CreateWorkloadShareInputSchema.infer

export const LensStatusTypeSchema = type("'ALL' | 'DRAFT' | 'PUBLISHED'").configure({
  ref: 'LensStatusType',
})

export type LensStatusType = typeof LensStatusTypeSchema.infer

export const DeleteLensInputSchema = type({}).configure({ ref: 'DeleteLensInput' })

export type DeleteLensInput = typeof DeleteLensInputSchema.infer

export const DeleteLensShareInputSchema = type({}).configure({ ref: 'DeleteLensShareInput' })

export type DeleteLensShareInput = typeof DeleteLensShareInputSchema.infer

export const DeleteWorkloadInputSchema = type({})
  .describe('Input for workload deletion.')
  .configure({ ref: 'DeleteWorkloadInput' })

export type DeleteWorkloadInput = typeof DeleteWorkloadInputSchema.infer

export const DeleteWorkloadShareInputSchema = type({})
  .describe('Input for Delete Workload Share')
  .configure({ ref: 'DeleteWorkloadShareInput' })

export type DeleteWorkloadShareInput = typeof DeleteWorkloadShareInputSchema.infer

export const DisassociateLensesInputSchema = type({ LensAliases: LensAliasesSchema })
  .describe('Input to disassociate lens reviews.')
  .configure({ ref: 'DisassociateLensesInput' })

export type DisassociateLensesInput = typeof DisassociateLensesInputSchema.infer

export const ExportLensInputSchema = type({}).configure({ ref: 'ExportLensInput' })

export type ExportLensInput = typeof ExportLensInputSchema.infer

export const GetAnswerInputSchema = type({})
  .describe('Input to get answer.')
  .configure({ ref: 'GetAnswerInput' })

export type GetAnswerInput = typeof GetAnswerInputSchema.infer

export const ReportFormatSchema = type("'PDF' | 'JSON'").configure({ ref: 'ReportFormat' })

export type ReportFormat = typeof ReportFormatSchema.infer

export const IncludeSharedResourcesSchema = type('boolean').configure({
  ref: 'IncludeSharedResources',
})

export type IncludeSharedResources = typeof IncludeSharedResourcesSchema.infer

export const GetConsolidatedReportMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 15',
).configure({ ref: 'GetConsolidatedReportMaxResults' })

export type GetConsolidatedReportMaxResults = typeof GetConsolidatedReportMaxResultsSchema.infer

export const GetConsolidatedReportInputSchema = type({}).configure({
  ref: 'GetConsolidatedReportInput',
})

export type GetConsolidatedReportInput = typeof GetConsolidatedReportInputSchema.infer

export const GetLensInputSchema = type({}).configure({ ref: 'GetLensInput' })

export type GetLensInput = typeof GetLensInputSchema.infer

export const GetLensReviewInputSchema = type({})
  .describe('Input to get lens review.')
  .configure({ ref: 'GetLensReviewInput' })

export type GetLensReviewInput = typeof GetLensReviewInputSchema.infer

export const GetLensReviewReportInputSchema = type({})
  .describe('Input to get lens review report.')
  .configure({ ref: 'GetLensReviewReportInput' })

export type GetLensReviewReportInput = typeof GetLensReviewReportInputSchema.infer

export const GetLensVersionDifferenceInputSchema = type({}).configure({
  ref: 'GetLensVersionDifferenceInput',
})

export type GetLensVersionDifferenceInput = typeof GetLensVersionDifferenceInputSchema.infer

export const GetMilestoneInputSchema = type({})
  .describe('Input to get a milestone.')
  .configure({ ref: 'GetMilestoneInput' })

export type GetMilestoneInput = typeof GetMilestoneInputSchema.infer

export const GetWorkloadInputSchema = type({})
  .describe('Input to get a workload.')
  .configure({ ref: 'GetWorkloadInput' })

export type GetWorkloadInput = typeof GetWorkloadInputSchema.infer

export const ImportLensInputSchema = type({
  'LensAlias?': LensAliasSchema,
  JSONString: type(LensJSONSchema).and(
    type('unknown').describe('The JSON representation of a lens.'),
  ),
  ClientRequestToken: ClientRequestTokenSchema,
  'Tags?': type(TagMapSchema).and(type('unknown').describe('Tags to associate to a lens.')),
}).configure({ ref: 'ImportLensInput' })

export type ImportLensInput = typeof ImportLensInputSchema.infer

export const LensNamePrefixSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'LensNamePrefix' })

export type LensNamePrefix = typeof LensNamePrefixSchema.infer

export const ListAnswersMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 50',
).configure({ ref: 'ListAnswersMaxResults' })

export type ListAnswersMaxResults = typeof ListAnswersMaxResultsSchema.infer

export const ListAnswersInputSchema = type({})
  .describe('Input to list answers.')
  .configure({ ref: 'ListAnswersInput' })

export type ListAnswersInput = typeof ListAnswersInputSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')
  .describe('The maximum number of results to return for this request.')
  .configure({ ref: 'MaxResults' })

export type MaxResults = typeof MaxResultsSchema.infer

export const ListCheckDetailsInputSchema = type({
  'NextToken?': NextTokenSchema,
  'MaxResults?': MaxResultsSchema,
  LensArn: type(LensArnSchema).and(type('unknown').describe('Well-Architected Lens ARN.')),
  PillarId: PillarIdSchema,
  QuestionId: QuestionIdSchema,
  ChoiceId: ChoiceIdSchema,
}).configure({ ref: 'ListCheckDetailsInput' })

export type ListCheckDetailsInput = typeof ListCheckDetailsInputSchema.infer

export const ListCheckSummariesInputSchema = type({
  'NextToken?': NextTokenSchema,
  'MaxResults?': MaxResultsSchema,
  LensArn: type(LensArnSchema).and(type('unknown').describe('Well-Architected Lens ARN.')),
  PillarId: PillarIdSchema,
  QuestionId: QuestionIdSchema,
  ChoiceId: ChoiceIdSchema,
}).configure({ ref: 'ListCheckSummariesInput' })

export type ListCheckSummariesInput = typeof ListCheckSummariesInputSchema.infer

export const ListLensReviewImprovementsMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'ListLensReviewImprovementsMaxResults' })

export type ListLensReviewImprovementsMaxResults =
  typeof ListLensReviewImprovementsMaxResultsSchema.infer

export const ListLensReviewImprovementsInputSchema = type({})
  .describe('Input to list lens review improvements.')
  .configure({ ref: 'ListLensReviewImprovementsInput' })

export type ListLensReviewImprovementsInput = typeof ListLensReviewImprovementsInputSchema.infer

export const ListLensReviewsInputSchema = type({})
  .describe('Input to list lens reviews.')
  .configure({ ref: 'ListLensReviewsInput' })

export type ListLensReviewsInput = typeof ListLensReviewsInputSchema.infer

export const SharedWithPrefixSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'SharedWithPrefix' })

export type SharedWithPrefix = typeof SharedWithPrefixSchema.infer

export const ListWorkloadSharesMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 50',
).configure({ ref: 'ListWorkloadSharesMaxResults' })

export type ListWorkloadSharesMaxResults = typeof ListWorkloadSharesMaxResultsSchema.infer

export const ListLensSharesInputSchema = type({}).configure({ ref: 'ListLensSharesInput' })

export type ListLensSharesInput = typeof ListLensSharesInputSchema.infer

export const ListLensesInputSchema = type({})
  .describe('Input to list lenses.')
  .configure({ ref: 'ListLensesInput' })

export type ListLensesInput = typeof ListLensesInputSchema.infer

export const ListMilestonesInputSchema = type({
  'NextToken?': NextTokenSchema,
  'MaxResults?': MaxResultsSchema,
})
  .describe('Input to list all milestones for a workload.')
  .configure({ ref: 'ListMilestonesInput' })

export type ListMilestonesInput = typeof ListMilestonesInputSchema.infer

export const ListNotificationsMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 50',
).configure({ ref: 'ListNotificationsMaxResults' })

export type ListNotificationsMaxResults = typeof ListNotificationsMaxResultsSchema.infer

export const ListNotificationsInputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'NextToken?': NextTokenSchema,
  'MaxResults?': type(ListNotificationsMaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return for this request.'),
  ),
}).configure({ ref: 'ListNotificationsInput' })

export type ListNotificationsInput = typeof ListNotificationsInputSchema.infer

export const WorkloadNamePrefixSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe(
    'An optional string added to the beginning of each workload name returned in the results.',
  )
  .configure({ ref: 'WorkloadNamePrefix' })

export type WorkloadNamePrefix = typeof WorkloadNamePrefixSchema.infer

export const ListShareInvitationsMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 50',
).configure({ ref: 'ListShareInvitationsMaxResults' })

export type ListShareInvitationsMaxResults = typeof ListShareInvitationsMaxResultsSchema.infer

export const ListShareInvitationsInputSchema = type({})
  .describe('Input for List Share Invitations')
  .configure({ ref: 'ListShareInvitationsInput' })

export type ListShareInvitationsInput = typeof ListShareInvitationsInputSchema.infer

export const ListTagsForResourceInputSchema = type({}).configure({
  ref: 'ListTagsForResourceInput',
})

export type ListTagsForResourceInput = typeof ListTagsForResourceInputSchema.infer

export const ListWorkloadSharesInputSchema = type({})
  .describe('Input for List Workload Share')
  .configure({ ref: 'ListWorkloadSharesInput' })

export type ListWorkloadSharesInput = typeof ListWorkloadSharesInputSchema.infer

export const ListWorkloadsMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 50',
).configure({ ref: 'ListWorkloadsMaxResults' })

export type ListWorkloadsMaxResults = typeof ListWorkloadsMaxResultsSchema.infer

export const ListWorkloadsInputSchema = type({
  'WorkloadNamePrefix?': WorkloadNamePrefixSchema,
  'NextToken?': NextTokenSchema,
  'MaxResults?': type(ListWorkloadsMaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return for this request.'),
  ),
})
  .describe('Input to list all workloads.')
  .configure({ ref: 'ListWorkloadsInput' })

export type ListWorkloadsInput = typeof ListWorkloadsInputSchema.infer

export const OrganizationSharingStatusSchema = type("'ENABLED' | 'DISABLED'").configure({
  ref: 'OrganizationSharingStatus',
})

export type OrganizationSharingStatus = typeof OrganizationSharingStatusSchema.infer

export const PillarNotesSchema = type({ '[string]': NotesSchema })
  .describe('List of pillar notes of a lens review in a workload.')
  .configure({ ref: 'PillarNotes' })

export type PillarNotes = typeof PillarNotesSchema.infer

export const ShareInvitationActionSchema = type("'ACCEPT' | 'REJECT'")
  .describe('Share invitation action taken by contributor.')
  .configure({ ref: 'ShareInvitationAction' })

export type ShareInvitationAction = typeof ShareInvitationActionSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceInputSchema = type({
  Tags: type(TagMapSchema).and(type('unknown').describe('The tags for the resource.')),
}).configure({ ref: 'TagResourceInput' })

export type TagResourceInput = typeof TagResourceInputSchema.infer

export const UntagResourceInputSchema = type({}).configure({ ref: 'UntagResourceInput' })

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
})
  .describe('Input to update answer.')
  .configure({ ref: 'UpdateAnswerInput' })

export type UpdateAnswerInput = typeof UpdateAnswerInputSchema.infer

export const UpdateGlobalSettingsInputSchema = type({
  'OrganizationSharingStatus?': type(OrganizationSharingStatusSchema).and(
    type('unknown').describe('The status of organization sharing settings.'),
  ),
}).configure({ ref: 'UpdateGlobalSettingsInput' })

export type UpdateGlobalSettingsInput = typeof UpdateGlobalSettingsInputSchema.infer

export const UpdateLensReviewInputSchema = type({
  'LensNotes?': NotesSchema,
  'PillarNotes?': PillarNotesSchema,
})
  .describe('Input for update lens review.')
  .configure({ ref: 'UpdateLensReviewInput' })

export type UpdateLensReviewInput = typeof UpdateLensReviewInputSchema.infer

export const UpdateShareInvitationInputSchema = type({
  ShareInvitationAction: ShareInvitationActionSchema,
})
  .describe('Input for Update Share Invitation')
  .configure({ ref: 'UpdateShareInvitationInput' })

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
})
  .describe('Input to update a workload.')
  .configure({ ref: 'UpdateWorkloadInput' })

export type UpdateWorkloadInput = typeof UpdateWorkloadInputSchema.infer

export const UpdateWorkloadShareInputSchema = type({ PermissionType: PermissionTypeSchema })
  .describe('Input for Update Workload Share')
  .configure({ ref: 'UpdateWorkloadShareInput' })

export type UpdateWorkloadShareInput = typeof UpdateWorkloadShareInputSchema.infer

export const UpgradeLensReviewInputSchema = type({
  MilestoneName: MilestoneNameSchema,
  'ClientRequestToken?': ClientRequestTokenSchema,
}).configure({ ref: 'UpgradeLensReviewInput' })

export type UpgradeLensReviewInput = typeof UpgradeLensReviewInputSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
