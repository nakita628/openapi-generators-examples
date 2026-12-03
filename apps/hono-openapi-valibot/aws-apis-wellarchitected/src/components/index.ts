import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const LensAliasSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
    v.description(
      '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'LensAlias' }),
)

export type LensAlias = v.InferOutput<typeof LensAliasSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ShareIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
    v.description('The ID associated with the workload share.'),
  ),
  v.metadata({ ref: 'ShareId' }),
)

export type ShareId = v.InferOutput<typeof ShareIdSchema>

export const CreateLensShareOutputSchema = v.pipe(
  v.partial(v.object({ ShareId: ShareIdSchema })),
  v.metadata({ ref: 'CreateLensShareOutput' }),
)

export type CreateLensShareOutput = v.InferOutput<typeof CreateLensShareOutputSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const LensArnSchema = v.pipe(v.string(), v.metadata({ ref: 'LensArn' }))

export type LensArn = v.InferOutput<typeof LensArnSchema>

export const LensVersionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
  v.metadata({ ref: 'LensVersion' }),
)

export type LensVersion = v.InferOutput<typeof LensVersionSchema>

export const CreateLensVersionOutputSchema = v.pipe(
  v.partial(
    v.object({
      LensArn: v.intersect([
        LensArnSchema,
        v.pipe(v.any(), v.description('The ARN for the lens.')),
      ]),
      LensVersion: v.intersect([
        LensVersionSchema,
        v.pipe(v.any(), v.description('The version of the lens.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateLensVersionOutput' }),
)

export type CreateLensVersionOutput = v.InferOutput<typeof CreateLensVersionOutputSchema>

export const WorkloadIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
    v.description(
      'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
    ),
  ),
  v.metadata({ ref: 'WorkloadId' }),
)

export type WorkloadId = v.InferOutput<typeof WorkloadIdSchema>

export const MilestoneNumberSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
    v.description(
      '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
    ),
  ),
  v.metadata({ ref: 'MilestoneNumber' }),
)

export type MilestoneNumber = v.InferOutput<typeof MilestoneNumberSchema>

export const CreateMilestoneOutputSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ WorkloadId: WorkloadIdSchema, MilestoneNumber: MilestoneNumberSchema })),
    v.description('Output of a create milestone call.'),
  ),
  v.metadata({ ref: 'CreateMilestoneOutput' }),
)

export type CreateMilestoneOutput = v.InferOutput<typeof CreateMilestoneOutputSchema>

export const WorkloadArnSchema = v.pipe(
  v.pipe(v.string(), v.description('The ARN for the workload.')),
  v.metadata({ ref: 'WorkloadArn' }),
)

export type WorkloadArn = v.InferOutput<typeof WorkloadArnSchema>

export const CreateWorkloadOutputSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ WorkloadId: WorkloadIdSchema, WorkloadArn: WorkloadArnSchema })),
    v.description('Output of a create workload call.'),
  ),
  v.metadata({ ref: 'CreateWorkloadOutput' }),
)

export type CreateWorkloadOutput = v.InferOutput<typeof CreateWorkloadOutputSchema>

export const AwsAccountIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/[0-9]{12}/)),
    v.description('An Amazon Web Services account ID.'),
  ),
  v.metadata({ ref: 'AwsAccountId' }),
)

export type AwsAccountId = v.InferOutput<typeof AwsAccountIdSchema>

export const AwsRegionSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(100)),
    v.description(
      'An Amazon Web Services Region, for example, <code>us-west-2</code> or <code>ap-northeast-1</code>.',
    ),
  ),
  v.metadata({ ref: 'AwsRegion' }),
)

export type AwsRegion = v.InferOutput<typeof AwsRegionSchema>

export const WorkloadNonAwsRegionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(25)),
  v.metadata({ ref: 'WorkloadNonAwsRegion' }),
)

export type WorkloadNonAwsRegion = v.InferOutput<typeof WorkloadNonAwsRegionSchema>

export const PillarIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'PillarId' }),
)

export type PillarId = v.InferOutput<typeof PillarIdSchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TrustedAdvisorIntegrationStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'TrustedAdvisorIntegrationStatus' }),
)

export type TrustedAdvisorIntegrationStatus = v.InferOutput<
  typeof TrustedAdvisorIntegrationStatusSchema
>

export const ApplicationArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[a-z0-9]+/,
    ),
    v.maxCodePoints(2084),
  ),
  v.metadata({ ref: 'ApplicationArn' }),
)

export type ApplicationArn = v.InferOutput<typeof ApplicationArnSchema>

export const CreateWorkloadShareOutputSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ WorkloadId: WorkloadIdSchema, ShareId: ShareIdSchema })),
    v.description('Input for Create Workload Share'),
  ),
  v.metadata({ ref: 'CreateWorkloadShareOutput' }),
)

export type CreateWorkloadShareOutput = v.InferOutput<typeof CreateWorkloadShareOutputSchema>

export const LensJSONSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(500000)),
  v.metadata({ ref: 'LensJSON' }),
)

export type LensJSON = v.InferOutput<typeof LensJSONSchema>

export const ExportLensOutputSchema = v.pipe(
  v.partial(
    v.object({
      LensJSON: v.intersect([
        LensJSONSchema,
        v.pipe(v.any(), v.description('The JSON representation of a lens.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ExportLensOutput' }),
)

export type ExportLensOutput = v.InferOutput<typeof ExportLensOutputSchema>

export const QuestionIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
    v.description('The ID of the question.'),
  ),
  v.metadata({ ref: 'QuestionId' }),
)

export type QuestionId = v.InferOutput<typeof QuestionIdSchema>

export const QuestionTitleSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
    v.description('The title of the question.'),
  ),
  v.metadata({ ref: 'QuestionTitle' }),
)

export type QuestionTitle = v.InferOutput<typeof QuestionTitleSchema>

export const QuestionDescriptionSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
    v.description('The description of the question.'),
  ),
  v.metadata({ ref: 'QuestionDescription' }),
)

export type QuestionDescription = v.InferOutput<typeof QuestionDescriptionSchema>

export const ImprovementPlanUrlSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
    v.description(
      '<p>The improvement plan URL for a question in an Amazon Web Services official lenses.</p> <p>This value is only available if the question has been answered.</p> <p>This value does not apply to custom lenses.</p>',
    ),
  ),
  v.metadata({ ref: 'ImprovementPlanUrl' }),
)

export type ImprovementPlanUrl = v.InferOutput<typeof ImprovementPlanUrlSchema>

export const HelpfulResourceUrlSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
    v.description(
      '<p>The helpful resource URL.</p> <p>For Amazon Web Services official lenses, this is the helpful resource URL for a question or choice.</p> <p>For custom lenses, this is the helpful resource URL for a question and is only provided if <code>HelpfulResourceDisplayText</code> was specified for the question.</p>',
    ),
  ),
  v.metadata({ ref: 'HelpfulResourceUrl' }),
)

export type HelpfulResourceUrl = v.InferOutput<typeof HelpfulResourceUrlSchema>

export const DisplayTextSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'DisplayText' }),
)

export type DisplayText = v.InferOutput<typeof DisplayTextSchema>

export const ChoiceIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description('The ID of a choice.'),
  ),
  v.metadata({ ref: 'ChoiceId' }),
)

export type ChoiceId = v.InferOutput<typeof ChoiceIdSchema>

export const ChoiceTitleSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
    v.description('The title of a choice.'),
  ),
  v.metadata({ ref: 'ChoiceTitle' }),
)

export type ChoiceTitle = v.InferOutput<typeof ChoiceTitleSchema>

export const ChoiceDescriptionSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
    v.description('The description of a choice.'),
  ),
  v.metadata({ ref: 'ChoiceDescription' }),
)

export type ChoiceDescription = v.InferOutput<typeof ChoiceDescriptionSchema>

export const ChoiceContentDisplayTextSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ChoiceContentDisplayText' }),
)

export type ChoiceContentDisplayText = v.InferOutput<typeof ChoiceContentDisplayTextSchema>

export const ChoiceContentUrlSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ChoiceContentUrl' }),
)

export type ChoiceContentUrl = v.InferOutput<typeof ChoiceContentUrlSchema>

export const ChoiceContentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DisplayText: v.intersect([
          ChoiceContentDisplayTextSchema,
          v.pipe(v.any(), v.description('The display text for the choice content.')),
        ]),
        Url: v.intersect([
          ChoiceContentUrlSchema,
          v.pipe(v.any(), v.description('The URL for the choice content.')),
        ]),
      }),
    ),
    v.description('The choice content.'),
  ),
  v.metadata({ ref: 'ChoiceContent' }),
)

export type ChoiceContent = v.InferOutput<typeof ChoiceContentSchema>

export const AdditionalResourceTypeSchema = v.pipe(
  v.picklist(['HELPFUL_RESOURCE', 'IMPROVEMENT_PLAN']),
  v.metadata({ ref: 'AdditionalResourceType' }),
)

export type AdditionalResourceType = v.InferOutput<typeof AdditionalResourceTypeSchema>

export const UrlsSchema = v.pipe(v.array(ChoiceContentSchema), v.metadata({ ref: 'Urls' }))

export type Urls = v.InferOutput<typeof UrlsSchema>

export const AdditionalResourcesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          AdditionalResourceTypeSchema,
          v.pipe(v.any(), v.description('Type of additional resource for a custom lens.')),
        ]),
        Content: v.intersect([
          UrlsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The URLs for additional resources, either helpful resources or improvement plans, for a custom lens. Up to five additional URLs can be specified.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The choice level additional resources for a custom lens.</p> <p>This field does not apply to Amazon Web Services official lenses.</p>',
    ),
  ),
  v.metadata({ ref: 'AdditionalResources' }),
)

export type AdditionalResources = v.InferOutput<typeof AdditionalResourcesSchema>

export const AdditionalResourcesListSchema = v.pipe(
  v.array(AdditionalResourcesSchema),
  v.metadata({ ref: 'AdditionalResourcesList' }),
)

export type AdditionalResourcesList = v.InferOutput<typeof AdditionalResourcesListSchema>

export const ChoiceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ChoiceId: ChoiceIdSchema,
        Title: ChoiceTitleSchema,
        Description: ChoiceDescriptionSchema,
        HelpfulResource: v.intersect([
          ChoiceContentSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The helpful resource (both text and URL) for a particular choice.</p> <p>This field only applies to custom lenses. Each choice can have only one helpful resource.</p>',
            ),
          ),
        ]),
        ImprovementPlan: v.intersect([
          ChoiceContentSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The improvement plan (both text and URL) for a particular choice.</p> <p>This field only applies to custom lenses. Each choice can have only one improvement plan.</p>',
            ),
          ),
        ]),
        AdditionalResources: v.intersect([
          AdditionalResourcesListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The additional resources for a choice in a custom lens.</p> <p>A choice can have up to two additional resources: one of type <code>HELPFUL_RESOURCE</code>, one of type <code>IMPROVEMENT_PLAN</code>, or both.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('A choice available to answer question.'),
  ),
  v.metadata({ ref: 'Choice' }),
)

export type Choice = v.InferOutput<typeof ChoiceSchema>

export const ChoicesSchema = v.pipe(
  v.pipe(v.array(ChoiceSchema), v.description('List of choices available for a question.')),
  v.metadata({ ref: 'Choices' }),
)

export type Choices = v.InferOutput<typeof ChoicesSchema>

export const SelectedChoicesSchema = v.pipe(
  v.pipe(
    v.array(ChoiceIdSchema),
    v.description(
      '<p>List of selected choice IDs in a question answer.</p> <p>The values entered replace the previously selected choices.</p>',
    ),
  ),
  v.metadata({ ref: 'SelectedChoices' }),
)

export type SelectedChoices = v.InferOutput<typeof SelectedChoicesSchema>

export const ChoiceStatusSchema = v.pipe(
  v.picklist(['SELECTED', 'NOT_APPLICABLE', 'UNSELECTED']),
  v.metadata({ ref: 'ChoiceStatus' }),
)

export type ChoiceStatus = v.InferOutput<typeof ChoiceStatusSchema>

export const ChoiceReasonSchema = v.pipe(
  v.picklist(['OUT_OF_SCOPE', 'BUSINESS_PRIORITIES', 'ARCHITECTURE_CONSTRAINTS', 'OTHER', 'NONE']),
  v.metadata({ ref: 'ChoiceReason' }),
)

export type ChoiceReason = v.InferOutput<typeof ChoiceReasonSchema>

export const ChoiceNotesSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(250)),
  v.metadata({ ref: 'ChoiceNotes' }),
)

export type ChoiceNotes = v.InferOutput<typeof ChoiceNotesSchema>

export const ChoiceAnswerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ChoiceId: ChoiceIdSchema,
        Status: v.intersect([
          ChoiceStatusSchema,
          v.pipe(v.any(), v.description('The status of a choice.')),
        ]),
        Reason: v.intersect([
          ChoiceReasonSchema,
          v.pipe(
            v.any(),
            v.description(
              'The reason why a choice is non-applicable to a question in your workload.',
            ),
          ),
        ]),
        Notes: v.intersect([
          ChoiceNotesSchema,
          v.pipe(v.any(), v.description('The notes associated with a choice.')),
        ]),
      }),
    ),
    v.description('A choice that has been answered on a question in your workload.'),
  ),
  v.metadata({ ref: 'ChoiceAnswer' }),
)

export type ChoiceAnswer = v.InferOutput<typeof ChoiceAnswerSchema>

export const ChoiceAnswersSchema = v.pipe(
  v.array(ChoiceAnswerSchema),
  v.metadata({ ref: 'ChoiceAnswers' }),
)

export type ChoiceAnswers = v.InferOutput<typeof ChoiceAnswersSchema>

export const IsApplicableSchema = v.pipe(
  v.pipe(
    v.boolean(),
    v.description('Defines whether this question is applicable to a lens review.'),
  ),
  v.metadata({ ref: 'IsApplicable' }),
)

export type IsApplicable = v.InferOutput<typeof IsApplicableSchema>

export const RiskSchema = v.pipe(
  v.pipe(
    v.picklist(['UNANSWERED', 'HIGH', 'MEDIUM', 'NONE', 'NOT_APPLICABLE']),
    v.description('The risk for a given workload, lens review, pillar, or question.'),
  ),
  v.metadata({ ref: 'Risk' }),
)

export type Risk = v.InferOutput<typeof RiskSchema>

export const NotesSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(2084)),
    v.description('The notes associated with the workload.'),
  ),
  v.metadata({ ref: 'Notes' }),
)

export type Notes = v.InferOutput<typeof NotesSchema>

export const AnswerReasonSchema = v.pipe(
  v.picklist(['OUT_OF_SCOPE', 'BUSINESS_PRIORITIES', 'ARCHITECTURE_CONSTRAINTS', 'OTHER', 'NONE']),
  v.metadata({ ref: 'AnswerReason' }),
)

export type AnswerReason = v.InferOutput<typeof AnswerReasonSchema>

export const AnswerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        QuestionId: QuestionIdSchema,
        PillarId: PillarIdSchema,
        QuestionTitle: QuestionTitleSchema,
        QuestionDescription: QuestionDescriptionSchema,
        ImprovementPlanUrl: ImprovementPlanUrlSchema,
        HelpfulResourceUrl: HelpfulResourceUrlSchema,
        HelpfulResourceDisplayText: v.intersect([
          DisplayTextSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The helpful resource text to be displayed for a custom lens.</p> <p>This field does not apply to Amazon Web Services official lenses.</p>',
            ),
          ),
        ]),
        Choices: ChoicesSchema,
        SelectedChoices: SelectedChoicesSchema,
        ChoiceAnswers: v.intersect([
          ChoiceAnswersSchema,
          v.pipe(
            v.any(),
            v.description('A list of selected choices to a question in your workload.'),
          ),
        ]),
        IsApplicable: IsApplicableSchema,
        Risk: RiskSchema,
        Notes: NotesSchema,
        Reason: v.intersect([
          AnswerReasonSchema,
          v.pipe(
            v.any(),
            v.description('The reason why the question is not applicable to your workload.'),
          ),
        ]),
      }),
    ),
    v.description('An answer of the question.'),
  ),
  v.metadata({ ref: 'Answer' }),
)

export type Answer = v.InferOutput<typeof AnswerSchema>

export const GetAnswerOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WorkloadId: WorkloadIdSchema,
        MilestoneNumber: MilestoneNumberSchema,
        LensAlias: LensAliasSchema,
        LensArn: v.intersect([
          LensArnSchema,
          v.pipe(v.any(), v.description('The ARN for the lens.')),
        ]),
        Answer: AnswerSchema,
      }),
    ),
    v.description('Output of a get answer call.'),
  ),
  v.metadata({ ref: 'GetAnswerOutput' }),
)

export type GetAnswerOutput = v.InferOutput<typeof GetAnswerOutputSchema>

export const MetricTypeSchema = v.pipe(v.literal('WORKLOAD'), v.metadata({ ref: 'MetricType' }))

export type MetricType = v.InferOutput<typeof MetricTypeSchema>

export const CountSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.description('A non-negative integer that denotes how many.'),
  ),
  v.metadata({ ref: 'Count' }),
)

export type Count = v.InferOutput<typeof CountSchema>

export const RiskCountsSchema = v.pipe(
  v.pipe(
    v.record(v.string(), CountSchema),
    v.description('A map from risk names to the count of how many questions have that rating.'),
  ),
  v.metadata({ ref: 'RiskCounts' }),
)

export type RiskCounts = v.InferOutput<typeof RiskCountsSchema>

export const WorkloadNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(100)),
    v.description(
      '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
    ),
  ),
  v.metadata({ ref: 'WorkloadName' }),
)

export type WorkloadName = v.InferOutput<typeof WorkloadNameSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time recorded.'),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const BestPracticeSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ ChoiceId: ChoiceIdSchema, ChoiceTitle: ChoiceTitleSchema })),
    v.description(
      'A best practice, or question choice, that has been identified as a risk in this question.',
    ),
  ),
  v.metadata({ ref: 'BestPractice' }),
)

export type BestPractice = v.InferOutput<typeof BestPracticeSchema>

export const BestPracticesSchema = v.pipe(
  v.array(BestPracticeSchema),
  v.metadata({ ref: 'BestPractices' }),
)

export type BestPractices = v.InferOutput<typeof BestPracticesSchema>

export const QuestionMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        QuestionId: QuestionIdSchema,
        Risk: RiskSchema,
        BestPractices: v.intersect([
          BestPracticesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The best practices, or choices, that have been identified as contributing to risk in a question.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A metric for a particular question in the pillar. '),
  ),
  v.metadata({ ref: 'QuestionMetric' }),
)

export type QuestionMetric = v.InferOutput<typeof QuestionMetricSchema>

export const QuestionMetricsSchema = v.pipe(
  v.array(QuestionMetricSchema),
  v.metadata({ ref: 'QuestionMetrics' }),
)

export type QuestionMetrics = v.InferOutput<typeof QuestionMetricsSchema>

export const PillarMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PillarId: PillarIdSchema,
        RiskCounts: RiskCountsSchema,
        Questions: v.intersect([
          QuestionMetricsSchema,
          v.pipe(
            v.any(),
            v.description('The questions that have been identified as risks in the pillar.'),
          ),
        ]),
      }),
    ),
    v.description('A metric for a particular pillar in a lens.'),
  ),
  v.metadata({ ref: 'PillarMetric' }),
)

export type PillarMetric = v.InferOutput<typeof PillarMetricSchema>

export const PillarMetricsSchema = v.pipe(
  v.array(PillarMetricSchema),
  v.metadata({ ref: 'PillarMetrics' }),
)

export type PillarMetrics = v.InferOutput<typeof PillarMetricsSchema>

export const LensMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LensArn: v.intersect([LensArnSchema, v.pipe(v.any(), v.description('The lens ARN.'))]),
        Pillars: v.intersect([
          PillarMetricsSchema,
          v.pipe(v.any(), v.description('The metrics for the pillars in a lens.')),
        ]),
        RiskCounts: RiskCountsSchema,
      }),
    ),
    v.description('A metric for a particular lens in a workload.'),
  ),
  v.metadata({ ref: 'LensMetric' }),
)

export type LensMetric = v.InferOutput<typeof LensMetricSchema>

export const LensMetricsSchema = v.pipe(
  v.array(LensMetricSchema),
  v.metadata({ ref: 'LensMetrics' }),
)

export type LensMetrics = v.InferOutput<typeof LensMetricsSchema>

export const LensesAppliedCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'LensesAppliedCount' }),
)

export type LensesAppliedCount = v.InferOutput<typeof LensesAppliedCountSchema>

export const ConsolidatedReportMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MetricType: v.intersect([
          MetricTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The metric type of a metric in the consolidated report. Currently only WORKLOAD metric types are supported.',
            ),
          ),
        ]),
        RiskCounts: RiskCountsSchema,
        WorkloadId: WorkloadIdSchema,
        WorkloadName: WorkloadNameSchema,
        WorkloadArn: WorkloadArnSchema,
        UpdatedAt: TimestampSchema,
        Lenses: v.intersect([
          LensMetricsSchema,
          v.pipe(v.any(), v.description('The metrics for the lenses in the workload.')),
        ]),
        LensesAppliedCount: v.intersect([
          LensesAppliedCountSchema,
          v.pipe(v.any(), v.description('The total number of lenses applied to the workload.')),
        ]),
      }),
    ),
    v.description('A metric that contributes to the consolidated report.'),
  ),
  v.metadata({ ref: 'ConsolidatedReportMetric' }),
)

export type ConsolidatedReportMetric = v.InferOutput<typeof ConsolidatedReportMetricSchema>

export const ConsolidatedReportMetricsSchema = v.pipe(
  v.array(ConsolidatedReportMetricSchema),
  v.metadata({ ref: 'ConsolidatedReportMetrics' }),
)

export type ConsolidatedReportMetrics = v.InferOutput<typeof ConsolidatedReportMetricsSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.description('The token to use to retrieve the next set of results.')),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const Base64StringSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      '<p>The Base64-encoded string representation of a lens review report.</p> <p>This data can be used to create a PDF file.</p> <p>Only returned by <a>GetConsolidatedReport</a> when <code>PDF</code> format is requested.</p>',
    ),
  ),
  v.metadata({ ref: 'Base64String' }),
)

export type Base64String = v.InferOutput<typeof Base64StringSchema>

export const GetConsolidatedReportOutputSchema = v.pipe(
  v.partial(
    v.object({
      Metrics: v.intersect([
        ConsolidatedReportMetricsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The metrics that make up the consolidated report.</p> <p>Only returned when <code>JSON</code> format is requested.</p>',
          ),
        ),
      ]),
      NextToken: NextTokenSchema,
      Base64String: Base64StringSchema,
    }),
  ),
  v.metadata({ ref: 'GetConsolidatedReportOutput' }),
)

export type GetConsolidatedReportOutput = v.InferOutput<typeof GetConsolidatedReportOutputSchema>

export const LensNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
    v.description('The full name of the lens.'),
  ),
  v.metadata({ ref: 'LensName' }),
)

export type LensName = v.InferOutput<typeof LensNameSchema>

export const LensDescriptionSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
    v.description('The description of the lens.'),
  ),
  v.metadata({ ref: 'LensDescription' }),
)

export type LensDescription = v.InferOutput<typeof LensDescriptionSchema>

export const LensOwnerSchema = v.pipe(v.string(), v.metadata({ ref: 'LensOwner' }))

export type LensOwner = v.InferOutput<typeof LensOwnerSchema>

export const ShareInvitationIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
  v.metadata({ ref: 'ShareInvitationId' }),
)

export type ShareInvitationId = v.InferOutput<typeof ShareInvitationIdSchema>

export const TagMapSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'TagMap' }),
)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const LensSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LensArn: v.intersect([LensArnSchema, v.pipe(v.any(), v.description('The ARN of a lens.'))]),
        LensVersion: v.intersect([
          LensVersionSchema,
          v.pipe(v.any(), v.description('The version of a lens.')),
        ]),
        Name: LensNameSchema,
        Description: LensDescriptionSchema,
        Owner: v.intersect([
          LensOwnerSchema,
          v.pipe(v.any(), v.description('The Amazon Web Services account ID that owns the lens.')),
        ]),
        ShareInvitationId: v.intersect([
          ShareInvitationIdSchema,
          v.pipe(v.any(), v.description('The ID assigned to the share invitation.')),
        ]),
        Tags: v.intersect([
          TagMapSchema,
          v.pipe(v.any(), v.description('The tags assigned to the lens.')),
        ]),
      }),
    ),
    v.description('A lens return object.'),
  ),
  v.metadata({ ref: 'Lens' }),
)

export type Lens = v.InferOutput<typeof LensSchema>

export const GetLensOutputSchema = v.pipe(
  v.partial(
    v.object({
      Lens: v.intersect([LensSchema, v.pipe(v.any(), v.description('A lens return object.'))]),
    }),
  ),
  v.metadata({ ref: 'GetLensOutput' }),
)

export type GetLensOutput = v.InferOutput<typeof GetLensOutputSchema>

export const LensStatusSchema = v.pipe(
  v.picklist(['CURRENT', 'NOT_CURRENT', 'DEPRECATED', 'DELETED', 'UNSHARED']),
  v.metadata({ ref: 'LensStatus' }),
)

export type LensStatus = v.InferOutput<typeof LensStatusSchema>

export const PillarNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
    v.description('The name of the pillar.'),
  ),
  v.metadata({ ref: 'PillarName' }),
)

export type PillarName = v.InferOutput<typeof PillarNameSchema>

export const PillarReviewSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PillarId: PillarIdSchema,
        PillarName: PillarNameSchema,
        Notes: NotesSchema,
        RiskCounts: RiskCountsSchema,
      }),
    ),
    v.description('A pillar review summary of a lens review.'),
  ),
  v.metadata({ ref: 'PillarReviewSummary' }),
)

export type PillarReviewSummary = v.InferOutput<typeof PillarReviewSummarySchema>

export const PillarReviewSummariesSchema = v.pipe(
  v.pipe(
    v.array(PillarReviewSummarySchema),
    v.description('List of pillar review summaries of lens review in a workload.'),
  ),
  v.metadata({ ref: 'PillarReviewSummaries' }),
)

export type PillarReviewSummaries = v.InferOutput<typeof PillarReviewSummariesSchema>

export const LensReviewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LensAlias: LensAliasSchema,
        LensArn: v.intersect([
          LensArnSchema,
          v.pipe(v.any(), v.description('The ARN for the lens.')),
        ]),
        LensVersion: v.intersect([
          LensVersionSchema,
          v.pipe(v.any(), v.description('The version of the lens.')),
        ]),
        LensName: LensNameSchema,
        LensStatus: v.intersect([
          LensStatusSchema,
          v.pipe(v.any(), v.description('The status of the lens.')),
        ]),
        PillarReviewSummaries: PillarReviewSummariesSchema,
        UpdatedAt: TimestampSchema,
        Notes: NotesSchema,
        RiskCounts: RiskCountsSchema,
        NextToken: NextTokenSchema,
      }),
    ),
    v.description('A lens review of a question.'),
  ),
  v.metadata({ ref: 'LensReview' }),
)

export type LensReview = v.InferOutput<typeof LensReviewSchema>

export const GetLensReviewOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WorkloadId: WorkloadIdSchema,
        MilestoneNumber: MilestoneNumberSchema,
        LensReview: LensReviewSchema,
      }),
    ),
    v.description('Output of a get lens review call.'),
  ),
  v.metadata({ ref: 'GetLensReviewOutput' }),
)

export type GetLensReviewOutput = v.InferOutput<typeof GetLensReviewOutputSchema>

export const LensReviewReportSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LensAlias: LensAliasSchema,
        LensArn: v.intersect([
          LensArnSchema,
          v.pipe(v.any(), v.description('The ARN for the lens.')),
        ]),
        Base64String: Base64StringSchema,
      }),
    ),
    v.description('A report of a lens review.'),
  ),
  v.metadata({ ref: 'LensReviewReport' }),
)

export type LensReviewReport = v.InferOutput<typeof LensReviewReportSchema>

export const GetLensReviewReportOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WorkloadId: WorkloadIdSchema,
        MilestoneNumber: MilestoneNumberSchema,
        LensReviewReport: LensReviewReportSchema,
      }),
    ),
    v.description('Output of a get lens review report call.'),
  ),
  v.metadata({ ref: 'GetLensReviewReportOutput' }),
)

export type GetLensReviewReportOutput = v.InferOutput<typeof GetLensReviewReportOutputSchema>

export const DifferenceStatusSchema = v.pipe(
  v.picklist(['UPDATED', 'NEW', 'DELETED']),
  v.metadata({ ref: 'DifferenceStatus' }),
)

export type DifferenceStatus = v.InferOutput<typeof DifferenceStatusSchema>

export const QuestionDifferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        QuestionId: QuestionIdSchema,
        QuestionTitle: QuestionTitleSchema,
        DifferenceStatus: v.intersect([
          DifferenceStatusSchema,
          v.pipe(v.any(), v.description('Indicates the type of change to the question.')),
        ]),
      }),
    ),
    v.description('A question difference return object.'),
  ),
  v.metadata({ ref: 'QuestionDifference' }),
)

export type QuestionDifference = v.InferOutput<typeof QuestionDifferenceSchema>

export const QuestionDifferencesSchema = v.pipe(
  v.array(QuestionDifferenceSchema),
  v.metadata({ ref: 'QuestionDifferences' }),
)

export type QuestionDifferences = v.InferOutput<typeof QuestionDifferencesSchema>

export const PillarDifferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PillarId: PillarIdSchema,
        PillarName: PillarNameSchema,
        DifferenceStatus: v.intersect([
          DifferenceStatusSchema,
          v.pipe(v.any(), v.description('Indicates the type of change to the pillar.')),
        ]),
        QuestionDifferences: v.intersect([
          QuestionDifferencesSchema,
          v.pipe(v.any(), v.description('List of question differences.')),
        ]),
      }),
    ),
    v.description('A pillar difference return object.'),
  ),
  v.metadata({ ref: 'PillarDifference' }),
)

export type PillarDifference = v.InferOutput<typeof PillarDifferenceSchema>

export const PillarDifferencesSchema = v.pipe(
  v.array(PillarDifferenceSchema),
  v.metadata({ ref: 'PillarDifferences' }),
)

export type PillarDifferences = v.InferOutput<typeof PillarDifferencesSchema>

export const VersionDifferencesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PillarDifferences: v.intersect([
          PillarDifferencesSchema,
          v.pipe(
            v.any(),
            v.description('The differences between the base and latest versions of the lens.'),
          ),
        ]),
      }),
    ),
    v.description('The differences between the base and latest versions of the lens.'),
  ),
  v.metadata({ ref: 'VersionDifferences' }),
)

export type VersionDifferences = v.InferOutput<typeof VersionDifferencesSchema>

export const GetLensVersionDifferenceOutputSchema = v.pipe(
  v.partial(
    v.object({
      LensAlias: LensAliasSchema,
      LensArn: v.intersect([
        LensArnSchema,
        v.pipe(v.any(), v.description('The ARN for the lens.')),
      ]),
      BaseLensVersion: v.intersect([
        LensVersionSchema,
        v.pipe(v.any(), v.description('The base version of the lens.')),
      ]),
      TargetLensVersion: v.intersect([
        LensVersionSchema,
        v.pipe(v.any(), v.description('The target lens version for the lens.')),
      ]),
      LatestLensVersion: v.intersect([
        LensVersionSchema,
        v.pipe(v.any(), v.description('The latest version of the lens.')),
      ]),
      VersionDifferences: VersionDifferencesSchema,
    }),
  ),
  v.metadata({ ref: 'GetLensVersionDifferenceOutput' }),
)

export type GetLensVersionDifferenceOutput = v.InferOutput<
  typeof GetLensVersionDifferenceOutputSchema
>

export const MilestoneNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(100)),
    v.description(
      '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
    ),
  ),
  v.metadata({ ref: 'MilestoneName' }),
)

export type MilestoneName = v.InferOutput<typeof MilestoneNameSchema>

export const WorkloadDescriptionSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(250)),
    v.description('The description for the workload.'),
  ),
  v.metadata({ ref: 'WorkloadDescription' }),
)

export type WorkloadDescription = v.InferOutput<typeof WorkloadDescriptionSchema>

export const WorkloadEnvironmentSchema = v.pipe(
  v.pipe(
    v.picklist(['PRODUCTION', 'PREPRODUCTION']),
    v.description('The environment for the workload.'),
  ),
  v.metadata({ ref: 'WorkloadEnvironment' }),
)

export type WorkloadEnvironment = v.InferOutput<typeof WorkloadEnvironmentSchema>

export const WorkloadAccountIdsSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(AwsAccountIdSchema), v.maxLength(100)),
    v.description('The list of Amazon Web Services account IDs associated with the workload.'),
  ),
  v.metadata({ ref: 'WorkloadAccountIds' }),
)

export type WorkloadAccountIds = v.InferOutput<typeof WorkloadAccountIdsSchema>

export const WorkloadAwsRegionsSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(AwsRegionSchema), v.maxLength(50)),
    v.description(
      'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
    ),
  ),
  v.metadata({ ref: 'WorkloadAwsRegions' }),
)

export type WorkloadAwsRegions = v.InferOutput<typeof WorkloadAwsRegionsSchema>

export const WorkloadNonAwsRegionsSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(WorkloadNonAwsRegionSchema), v.maxLength(5)),
    v.description(' The list of non-Amazon Web Services Regions associated with the workload.'),
  ),
  v.metadata({ ref: 'WorkloadNonAwsRegions' }),
)

export type WorkloadNonAwsRegions = v.InferOutput<typeof WorkloadNonAwsRegionsSchema>

export const WorkloadArchitecturalDesignSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^(|(https?|ftp):\/\/[^\s\/$.?#].[^\s]*)$/), v.maxCodePoints(2048)),
    v.description('The URL of the architectural design for the workload.'),
  ),
  v.metadata({ ref: 'WorkloadArchitecturalDesign' }),
)

export type WorkloadArchitecturalDesign = v.InferOutput<typeof WorkloadArchitecturalDesignSchema>

export const WorkloadReviewOwnerSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)),
    v.description(
      'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
    ),
  ),
  v.metadata({ ref: 'WorkloadReviewOwner' }),
)

export type WorkloadReviewOwner = v.InferOutput<typeof WorkloadReviewOwnerSchema>

export const IsReviewOwnerUpdateAcknowledgedSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'IsReviewOwnerUpdateAcknowledged' }),
)

export type IsReviewOwnerUpdateAcknowledged = v.InferOutput<
  typeof IsReviewOwnerUpdateAcknowledgedSchema
>

export const WorkloadIndustryTypeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(100)),
    v.description(
      '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'WorkloadIndustryType' }),
)

export type WorkloadIndustryType = v.InferOutput<typeof WorkloadIndustryTypeSchema>

export const WorkloadIndustrySchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('The industry for the workload.')),
  v.metadata({ ref: 'WorkloadIndustry' }),
)

export type WorkloadIndustry = v.InferOutput<typeof WorkloadIndustrySchema>

export const WorkloadImprovementStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['NOT_APPLICABLE', 'NOT_STARTED', 'IN_PROGRESS', 'COMPLETE', 'RISK_ACKNOWLEDGED']),
    v.description('The improvement status for a workload.'),
  ),
  v.metadata({ ref: 'WorkloadImprovementStatus' }),
)

export type WorkloadImprovementStatus = v.InferOutput<typeof WorkloadImprovementStatusSchema>

export const WorkloadPillarPrioritiesSchema = v.pipe(
  v.pipe(
    v.array(PillarIdSchema),
    v.description(
      'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
    ),
  ),
  v.metadata({ ref: 'WorkloadPillarPriorities' }),
)

export type WorkloadPillarPriorities = v.InferOutput<typeof WorkloadPillarPrioritiesSchema>

export const WorkloadLensesSchema = v.pipe(
  v.pipe(
    v.array(LensAliasSchema),
    v.description(
      'The list of lenses associated with the workload. Each lens is identified by its <a>LensSummary$LensAlias</a>.',
    ),
  ),
  v.metadata({ ref: 'WorkloadLenses' }),
)

export type WorkloadLenses = v.InferOutput<typeof WorkloadLensesSchema>

export const WorkloadDiscoveryConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TrustedAdvisorIntegrationStatus: v.intersect([
          TrustedAdvisorIntegrationStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Discovery integration status in respect to Trusted Advisor for the workload.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Discovery configuration associated to the workload.'),
  ),
  v.metadata({ ref: 'WorkloadDiscoveryConfig' }),
)

export type WorkloadDiscoveryConfig = v.InferOutput<typeof WorkloadDiscoveryConfigSchema>

export const WorkloadApplicationsSchema = v.pipe(
  v.pipe(v.array(ApplicationArnSchema), v.maxLength(1)),
  v.metadata({ ref: 'WorkloadApplications' }),
)

export type WorkloadApplications = v.InferOutput<typeof WorkloadApplicationsSchema>

export const WorkloadSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WorkloadId: WorkloadIdSchema,
        WorkloadArn: WorkloadArnSchema,
        WorkloadName: WorkloadNameSchema,
        Description: WorkloadDescriptionSchema,
        Environment: WorkloadEnvironmentSchema,
        UpdatedAt: TimestampSchema,
        AccountIds: WorkloadAccountIdsSchema,
        AwsRegions: WorkloadAwsRegionsSchema,
        NonAwsRegions: WorkloadNonAwsRegionsSchema,
        ArchitecturalDesign: WorkloadArchitecturalDesignSchema,
        ReviewOwner: WorkloadReviewOwnerSchema,
        ReviewRestrictionDate: TimestampSchema,
        IsReviewOwnerUpdateAcknowledged: v.intersect([
          IsReviewOwnerUpdateAcknowledgedSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
            ),
          ),
        ]),
        IndustryType: WorkloadIndustryTypeSchema,
        Industry: WorkloadIndustrySchema,
        Notes: NotesSchema,
        ImprovementStatus: WorkloadImprovementStatusSchema,
        RiskCounts: RiskCountsSchema,
        PillarPriorities: WorkloadPillarPrioritiesSchema,
        Lenses: WorkloadLensesSchema,
        Owner: AwsAccountIdSchema,
        ShareInvitationId: v.intersect([
          ShareInvitationIdSchema,
          v.pipe(v.any(), v.description('The ID assigned to the share invitation.')),
        ]),
        Tags: v.intersect([
          TagMapSchema,
          v.pipe(v.any(), v.description('The tags associated with the workload.')),
        ]),
        DiscoveryConfig: v.intersect([
          WorkloadDiscoveryConfigSchema,
          v.pipe(v.any(), v.description('Discovery configuration associated to the workload.')),
        ]),
        Applications: v.intersect([
          WorkloadApplicationsSchema,
          v.pipe(
            v.any(),
            v.description('List of AppRegistry application ARNs associated to the workload.'),
          ),
        ]),
      }),
    ),
    v.description('A workload return object.'),
  ),
  v.metadata({ ref: 'Workload' }),
)

export type Workload = v.InferOutput<typeof WorkloadSchema>

export const MilestoneSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MilestoneNumber: MilestoneNumberSchema,
        MilestoneName: MilestoneNameSchema,
        RecordedAt: TimestampSchema,
        Workload: WorkloadSchema,
      }),
    ),
    v.description('A milestone return object.'),
  ),
  v.metadata({ ref: 'Milestone' }),
)

export type Milestone = v.InferOutput<typeof MilestoneSchema>

export const GetMilestoneOutputSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ WorkloadId: WorkloadIdSchema, Milestone: MilestoneSchema })),
    v.description('Output of a get milestone call.'),
  ),
  v.metadata({ ref: 'GetMilestoneOutput' }),
)

export type GetMilestoneOutput = v.InferOutput<typeof GetMilestoneOutputSchema>

export const GetWorkloadOutputSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ Workload: WorkloadSchema })),
    v.description('Output of a get workload call.'),
  ),
  v.metadata({ ref: 'GetWorkloadOutput' }),
)

export type GetWorkloadOutput = v.InferOutput<typeof GetWorkloadOutputSchema>

export const ImportLensStatusSchema = v.pipe(
  v.picklist(['IN_PROGRESS', 'COMPLETE', 'ERROR']),
  v.metadata({ ref: 'ImportLensStatus' }),
)

export type ImportLensStatus = v.InferOutput<typeof ImportLensStatusSchema>

export const ImportLensOutputSchema = v.pipe(
  v.partial(
    v.object({
      LensArn: v.intersect([
        LensArnSchema,
        v.pipe(v.any(), v.description('The ARN for the lens that was created or updated.')),
      ]),
      Status: v.intersect([
        ImportLensStatusSchema,
        v.pipe(v.any(), v.description('The status of the imported lens.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ImportLensOutput' }),
)

export type ImportLensOutput = v.InferOutput<typeof ImportLensOutputSchema>

export const ChoiceAnswerSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ChoiceId: ChoiceIdSchema,
        Status: v.intersect([
          ChoiceStatusSchema,
          v.pipe(v.any(), v.description('The status of a choice.')),
        ]),
        Reason: v.intersect([
          ChoiceReasonSchema,
          v.pipe(
            v.any(),
            v.description(
              'The reason why a choice is non-applicable to a question in your workload.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A choice summary that has been answered on a question in your workload.'),
  ),
  v.metadata({ ref: 'ChoiceAnswerSummary' }),
)

export type ChoiceAnswerSummary = v.InferOutput<typeof ChoiceAnswerSummarySchema>

export const ChoiceAnswerSummariesSchema = v.pipe(
  v.array(ChoiceAnswerSummarySchema),
  v.metadata({ ref: 'ChoiceAnswerSummaries' }),
)

export type ChoiceAnswerSummaries = v.InferOutput<typeof ChoiceAnswerSummariesSchema>

export const AnswerSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        QuestionId: QuestionIdSchema,
        PillarId: PillarIdSchema,
        QuestionTitle: QuestionTitleSchema,
        Choices: ChoicesSchema,
        SelectedChoices: SelectedChoicesSchema,
        ChoiceAnswerSummaries: v.intersect([
          ChoiceAnswerSummariesSchema,
          v.pipe(
            v.any(),
            v.description('A list of selected choices to a question in your workload.'),
          ),
        ]),
        IsApplicable: IsApplicableSchema,
        Risk: RiskSchema,
        Reason: v.intersect([
          AnswerReasonSchema,
          v.pipe(
            v.any(),
            v.description(
              'The reason why a choice is non-applicable to a question in your workload.',
            ),
          ),
        ]),
      }),
    ),
    v.description('An answer summary of a lens review in a workload.'),
  ),
  v.metadata({ ref: 'AnswerSummary' }),
)

export type AnswerSummary = v.InferOutput<typeof AnswerSummarySchema>

export const AnswerSummariesSchema = v.pipe(
  v.pipe(
    v.array(AnswerSummarySchema),
    v.description('List of answer summaries of lens review in a workload.'),
  ),
  v.metadata({ ref: 'AnswerSummaries' }),
)

export type AnswerSummaries = v.InferOutput<typeof AnswerSummariesSchema>

export const ListAnswersOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WorkloadId: WorkloadIdSchema,
        MilestoneNumber: MilestoneNumberSchema,
        LensAlias: LensAliasSchema,
        LensArn: v.intersect([
          LensArnSchema,
          v.pipe(v.any(), v.description('The ARN for the lens.')),
        ]),
        AnswerSummaries: AnswerSummariesSchema,
        NextToken: NextTokenSchema,
      }),
    ),
    v.description('Output of a list answers call.'),
  ),
  v.metadata({ ref: 'ListAnswersOutput' }),
)

export type ListAnswersOutput = v.InferOutput<typeof ListAnswersOutputSchema>

export const CheckIdSchema = v.pipe(v.string(), v.metadata({ ref: 'CheckId' }))

export type CheckId = v.InferOutput<typeof CheckIdSchema>

export const CheckNameSchema = v.pipe(v.string(), v.metadata({ ref: 'CheckName' }))

export type CheckName = v.InferOutput<typeof CheckNameSchema>

export const CheckDescriptionSchema = v.pipe(v.string(), v.metadata({ ref: 'CheckDescription' }))

export type CheckDescription = v.InferOutput<typeof CheckDescriptionSchema>

export const CheckProviderSchema = v.pipe(
  v.literal('TRUSTED_ADVISOR'),
  v.metadata({ ref: 'CheckProvider' }),
)

export type CheckProvider = v.InferOutput<typeof CheckProviderSchema>

export const CheckStatusSchema = v.pipe(
  v.picklist(['OKAY', 'WARNING', 'ERROR', 'NOT_AVAILABLE', 'FETCH_FAILED']),
  v.metadata({ ref: 'CheckStatus' }),
)

export type CheckStatus = v.InferOutput<typeof CheckStatusSchema>

export const FlaggedResourcesSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9999)),
  v.metadata({ ref: 'FlaggedResources' }),
)

export type FlaggedResources = v.InferOutput<typeof FlaggedResourcesSchema>

export const CheckFailureReasonSchema = v.pipe(
  v.picklist(['ASSUME_ROLE_ERROR', 'ACCESS_DENIED', 'UNKNOWN_ERROR', 'PREMIUM_SUPPORT_REQUIRED']),
  v.metadata({ ref: 'CheckFailureReason' }),
)

export type CheckFailureReason = v.InferOutput<typeof CheckFailureReasonSchema>

export const CheckDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          CheckIdSchema,
          v.pipe(v.any(), v.description('Trusted Advisor check ID.')),
        ]),
        Name: v.intersect([
          CheckNameSchema,
          v.pipe(v.any(), v.description('Trusted Advisor check name.')),
        ]),
        Description: v.intersect([
          CheckDescriptionSchema,
          v.pipe(v.any(), v.description('Trusted Advisor check description.')),
        ]),
        Provider: v.intersect([
          CheckProviderSchema,
          v.pipe(v.any(), v.description('Provider of the check related to the best practice.')),
        ]),
        LensArn: v.intersect([
          LensArnSchema,
          v.pipe(v.any(), v.description('Well-Architected Lens ARN associated to the check.')),
        ]),
        PillarId: PillarIdSchema,
        QuestionId: QuestionIdSchema,
        ChoiceId: ChoiceIdSchema,
        Status: v.intersect([
          CheckStatusSchema,
          v.pipe(v.any(), v.description('Status associated to the check.')),
        ]),
        AccountId: AwsAccountIdSchema,
        FlaggedResources: v.intersect([
          FlaggedResourcesSchema,
          v.pipe(v.any(), v.description('Count of flagged resources associated to the check.')),
        ]),
        Reason: v.intersect([
          CheckFailureReasonSchema,
          v.pipe(v.any(), v.description('Reason associated to the check.')),
        ]),
        UpdatedAt: TimestampSchema,
      }),
    ),
    v.description(
      'Account details for a Well-Architected best practice in relation to Trusted Advisor checks.',
    ),
  ),
  v.metadata({ ref: 'CheckDetail' }),
)

export type CheckDetail = v.InferOutput<typeof CheckDetailSchema>

export const CheckDetailsSchema = v.pipe(
  v.array(CheckDetailSchema),
  v.metadata({ ref: 'CheckDetails' }),
)

export type CheckDetails = v.InferOutput<typeof CheckDetailsSchema>

export const ListCheckDetailsOutputSchema = v.pipe(
  v.partial(
    v.object({
      CheckDetails: v.intersect([
        CheckDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The details about the Trusted Advisor checks related to the Well-Architected best practice.',
          ),
        ),
      ]),
      NextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'ListCheckDetailsOutput' }),
)

export type ListCheckDetailsOutput = v.InferOutput<typeof ListCheckDetailsOutputSchema>

export const CheckStatusCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(101)),
  v.metadata({ ref: 'CheckStatusCount' }),
)

export type CheckStatusCount = v.InferOutput<typeof CheckStatusCountSchema>

export const AccountSummarySchema = v.pipe(
  v.pipe(
    v.record(v.string(), CheckStatusCountSchema),
    v.description(
      'Account summary for a Well-Architected best practice in relation to Trusted Advisor checks.',
    ),
  ),
  v.metadata({ ref: 'AccountSummary' }),
)

export type AccountSummary = v.InferOutput<typeof AccountSummarySchema>

export const CheckSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          CheckIdSchema,
          v.pipe(v.any(), v.description('Trusted Advisor check ID.')),
        ]),
        Name: v.intersect([
          CheckNameSchema,
          v.pipe(v.any(), v.description('Trusted Advisor check name.')),
        ]),
        Provider: v.intersect([
          CheckProviderSchema,
          v.pipe(v.any(), v.description('Provider of the check related to the best practice.')),
        ]),
        Description: v.intersect([
          CheckDescriptionSchema,
          v.pipe(v.any(), v.description('Trusted Advisor check description.')),
        ]),
        UpdatedAt: TimestampSchema,
        LensArn: v.intersect([
          LensArnSchema,
          v.pipe(v.any(), v.description('Well-Architected Lens ARN associated to the check.')),
        ]),
        PillarId: PillarIdSchema,
        QuestionId: QuestionIdSchema,
        ChoiceId: ChoiceIdSchema,
        Status: v.intersect([
          CheckStatusSchema,
          v.pipe(v.any(), v.description('Status associated to the check.')),
        ]),
        AccountSummary: v.intersect([
          AccountSummarySchema,
          v.pipe(v.any(), v.description('Account summary associated to the check.')),
        ]),
      }),
    ),
    v.description('Trusted Advisor check summary.'),
  ),
  v.metadata({ ref: 'CheckSummary' }),
)

export type CheckSummary = v.InferOutput<typeof CheckSummarySchema>

export const CheckSummariesSchema = v.pipe(
  v.array(CheckSummarySchema),
  v.metadata({ ref: 'CheckSummaries' }),
)

export type CheckSummaries = v.InferOutput<typeof CheckSummariesSchema>

export const ListCheckSummariesOutputSchema = v.pipe(
  v.partial(
    v.object({
      CheckSummaries: v.intersect([
        CheckSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of Trusted Advisor summaries related to the Well-Architected best practice.',
          ),
        ),
      ]),
      NextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'ListCheckSummariesOutput' }),
)

export type ListCheckSummariesOutput = v.InferOutput<typeof ListCheckSummariesOutputSchema>

export const ChoiceImprovementPlanSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ChoiceId: ChoiceIdSchema,
        DisplayText: v.intersect([
          DisplayTextSchema,
          v.pipe(v.any(), v.description('The display text for the improvement plan.')),
        ]),
        ImprovementPlanUrl: ImprovementPlanUrlSchema,
      }),
    ),
    v.description('The choice level improvement plan.'),
  ),
  v.metadata({ ref: 'ChoiceImprovementPlan' }),
)

export type ChoiceImprovementPlan = v.InferOutput<typeof ChoiceImprovementPlanSchema>

export const ChoiceImprovementPlansSchema = v.pipe(
  v.array(ChoiceImprovementPlanSchema),
  v.metadata({ ref: 'ChoiceImprovementPlans' }),
)

export type ChoiceImprovementPlans = v.InferOutput<typeof ChoiceImprovementPlansSchema>

export const ImprovementSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        QuestionId: QuestionIdSchema,
        PillarId: PillarIdSchema,
        QuestionTitle: QuestionTitleSchema,
        Risk: RiskSchema,
        ImprovementPlanUrl: ImprovementPlanUrlSchema,
        ImprovementPlans: v.intersect([
          ChoiceImprovementPlansSchema,
          v.pipe(v.any(), v.description('The improvement plan details.')),
        ]),
      }),
    ),
    v.description('An improvement summary of a lens review in a workload.'),
  ),
  v.metadata({ ref: 'ImprovementSummary' }),
)

export type ImprovementSummary = v.InferOutput<typeof ImprovementSummarySchema>

export const ImprovementSummariesSchema = v.pipe(
  v.pipe(
    v.array(ImprovementSummarySchema),
    v.description('List of improvement summaries of lens review in a workload.'),
  ),
  v.metadata({ ref: 'ImprovementSummaries' }),
)

export type ImprovementSummaries = v.InferOutput<typeof ImprovementSummariesSchema>

export const ListLensReviewImprovementsOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WorkloadId: WorkloadIdSchema,
        MilestoneNumber: MilestoneNumberSchema,
        LensAlias: LensAliasSchema,
        LensArn: v.intersect([
          LensArnSchema,
          v.pipe(v.any(), v.description('The ARN for the lens.')),
        ]),
        ImprovementSummaries: ImprovementSummariesSchema,
        NextToken: NextTokenSchema,
      }),
    ),
    v.description('Output of a list lens review improvements call.'),
  ),
  v.metadata({ ref: 'ListLensReviewImprovementsOutput' }),
)

export type ListLensReviewImprovementsOutput = v.InferOutput<
  typeof ListLensReviewImprovementsOutputSchema
>

export const LensReviewSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LensAlias: LensAliasSchema,
        LensArn: v.intersect([
          LensArnSchema,
          v.pipe(v.any(), v.description('The ARN for the lens.')),
        ]),
        LensVersion: v.intersect([
          LensVersionSchema,
          v.pipe(v.any(), v.description('The version of the lens.')),
        ]),
        LensName: LensNameSchema,
        LensStatus: v.intersect([
          LensStatusSchema,
          v.pipe(v.any(), v.description('The status of the lens.')),
        ]),
        UpdatedAt: TimestampSchema,
        RiskCounts: RiskCountsSchema,
      }),
    ),
    v.description('A lens review summary of a workload.'),
  ),
  v.metadata({ ref: 'LensReviewSummary' }),
)

export type LensReviewSummary = v.InferOutput<typeof LensReviewSummarySchema>

export const LensReviewSummariesSchema = v.pipe(
  v.pipe(
    v.array(LensReviewSummarySchema),
    v.description('List of lens summaries of lens reviews of a workload.'),
  ),
  v.metadata({ ref: 'LensReviewSummaries' }),
)

export type LensReviewSummaries = v.InferOutput<typeof LensReviewSummariesSchema>

export const ListLensReviewsOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WorkloadId: WorkloadIdSchema,
        MilestoneNumber: MilestoneNumberSchema,
        LensReviewSummaries: LensReviewSummariesSchema,
        NextToken: NextTokenSchema,
      }),
    ),
    v.description('Output of a list lens reviews call.'),
  ),
  v.metadata({ ref: 'ListLensReviewsOutput' }),
)

export type ListLensReviewsOutput = v.InferOutput<typeof ListLensReviewsOutputSchema>

export const SharedWithSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(2048)),
    v.description(
      'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
    ),
  ),
  v.metadata({ ref: 'SharedWith' }),
)

export type SharedWith = v.InferOutput<typeof SharedWithSchema>

export const ShareStatusSchema = v.pipe(
  v.pipe(
    v.picklist([
      'ACCEPTED',
      'REJECTED',
      'PENDING',
      'REVOKED',
      'EXPIRED',
      'ASSOCIATING',
      'ASSOCIATED',
      'FAILED',
    ]),
    v.description('The status of a workload share.'),
  ),
  v.metadata({ ref: 'ShareStatus' }),
)

export type ShareStatus = v.InferOutput<typeof ShareStatusSchema>

export const StatusMessageSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'StatusMessage' }),
)

export type StatusMessage = v.InferOutput<typeof StatusMessageSchema>

export const LensShareSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ShareId: ShareIdSchema,
        SharedWith: SharedWithSchema,
        Status: ShareStatusSchema,
        StatusMessage: v.intersect([
          StatusMessageSchema,
          v.pipe(v.any(), v.description('Optional message to compliment the Status field.')),
        ]),
      }),
    ),
    v.description('A lens share summary return object.'),
  ),
  v.metadata({ ref: 'LensShareSummary' }),
)

export type LensShareSummary = v.InferOutput<typeof LensShareSummarySchema>

export const LensShareSummariesSchema = v.pipe(
  v.array(LensShareSummarySchema),
  v.metadata({ ref: 'LensShareSummaries' }),
)

export type LensShareSummaries = v.InferOutput<typeof LensShareSummariesSchema>

export const ListLensSharesOutputSchema = v.pipe(
  v.partial(
    v.object({
      LensShareSummaries: v.intersect([
        LensShareSummariesSchema,
        v.pipe(v.any(), v.description('A list of lens share summaries.')),
      ]),
      NextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'ListLensSharesOutput' }),
)

export type ListLensSharesOutput = v.InferOutput<typeof ListLensSharesOutputSchema>

export const LensTypeSchema = v.pipe(
  v.picklist(['AWS_OFFICIAL', 'CUSTOM_SHARED', 'CUSTOM_SELF']),
  v.metadata({ ref: 'LensType' }),
)

export type LensType = v.InferOutput<typeof LensTypeSchema>

export const LensSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LensArn: v.intersect([
          LensArnSchema,
          v.pipe(v.any(), v.description('The ARN of the lens.')),
        ]),
        LensAlias: LensAliasSchema,
        LensName: LensNameSchema,
        LensType: v.intersect([
          LensTypeSchema,
          v.pipe(v.any(), v.description('The type of the lens.')),
        ]),
        Description: LensDescriptionSchema,
        CreatedAt: TimestampSchema,
        UpdatedAt: TimestampSchema,
        LensVersion: v.intersect([
          LensVersionSchema,
          v.pipe(v.any(), v.description('The version of the lens.')),
        ]),
        Owner: AwsAccountIdSchema,
        LensStatus: v.intersect([
          LensStatusSchema,
          v.pipe(v.any(), v.description('The status of the lens.')),
        ]),
      }),
    ),
    v.description('A lens summary of a lens.'),
  ),
  v.metadata({ ref: 'LensSummary' }),
)

export type LensSummary = v.InferOutput<typeof LensSummarySchema>

export const LensSummariesSchema = v.pipe(
  v.pipe(v.array(LensSummarySchema), v.description('List of lens summaries of available lenses.')),
  v.metadata({ ref: 'LensSummaries' }),
)

export type LensSummaries = v.InferOutput<typeof LensSummariesSchema>

export const ListLensesOutputSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ LensSummaries: LensSummariesSchema, NextToken: NextTokenSchema })),
    v.description('Output of a list lenses call.'),
  ),
  v.metadata({ ref: 'ListLensesOutput' }),
)

export type ListLensesOutput = v.InferOutput<typeof ListLensesOutputSchema>

export const WorkloadSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WorkloadId: WorkloadIdSchema,
        WorkloadArn: WorkloadArnSchema,
        WorkloadName: WorkloadNameSchema,
        Owner: AwsAccountIdSchema,
        UpdatedAt: TimestampSchema,
        Lenses: WorkloadLensesSchema,
        RiskCounts: RiskCountsSchema,
        ImprovementStatus: WorkloadImprovementStatusSchema,
      }),
    ),
    v.description('A workload summary return object.'),
  ),
  v.metadata({ ref: 'WorkloadSummary' }),
)

export type WorkloadSummary = v.InferOutput<typeof WorkloadSummarySchema>

export const MilestoneSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MilestoneNumber: MilestoneNumberSchema,
        MilestoneName: MilestoneNameSchema,
        RecordedAt: TimestampSchema,
        WorkloadSummary: WorkloadSummarySchema,
      }),
    ),
    v.description('A milestone summary return object.'),
  ),
  v.metadata({ ref: 'MilestoneSummary' }),
)

export type MilestoneSummary = v.InferOutput<typeof MilestoneSummarySchema>

export const MilestoneSummariesSchema = v.pipe(
  v.pipe(v.array(MilestoneSummarySchema), v.description('A list of milestone summaries.')),
  v.metadata({ ref: 'MilestoneSummaries' }),
)

export type MilestoneSummaries = v.InferOutput<typeof MilestoneSummariesSchema>

export const ListMilestonesOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WorkloadId: WorkloadIdSchema,
        MilestoneSummaries: MilestoneSummariesSchema,
        NextToken: NextTokenSchema,
      }),
    ),
    v.description('Output of a list milestones call.'),
  ),
  v.metadata({ ref: 'ListMilestonesOutput' }),
)

export type ListMilestonesOutput = v.InferOutput<typeof ListMilestonesOutputSchema>

export const NotificationTypeSchema = v.pipe(
  v.picklist(['LENS_VERSION_UPGRADED', 'LENS_VERSION_DEPRECATED']),
  v.metadata({ ref: 'NotificationType' }),
)

export type NotificationType = v.InferOutput<typeof NotificationTypeSchema>

export const LensUpgradeSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WorkloadId: WorkloadIdSchema,
        WorkloadName: WorkloadNameSchema,
        LensAlias: LensAliasSchema,
        LensArn: v.intersect([
          LensArnSchema,
          v.pipe(v.any(), v.description('The ARN for the lens.')),
        ]),
        CurrentLensVersion: v.intersect([
          LensVersionSchema,
          v.pipe(v.any(), v.description('The current version of the lens.')),
        ]),
        LatestLensVersion: v.intersect([
          LensVersionSchema,
          v.pipe(v.any(), v.description('The latest version of the lens.')),
        ]),
      }),
    ),
    v.description('Lens upgrade summary return object.'),
  ),
  v.metadata({ ref: 'LensUpgradeSummary' }),
)

export type LensUpgradeSummary = v.InferOutput<typeof LensUpgradeSummarySchema>

export const NotificationSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          NotificationTypeSchema,
          v.pipe(v.any(), v.description('The type of notification.')),
        ]),
        LensUpgradeSummary: v.intersect([
          LensUpgradeSummarySchema,
          v.pipe(v.any(), v.description('Summary of lens upgrade.')),
        ]),
      }),
    ),
    v.description('A notification summary return object.'),
  ),
  v.metadata({ ref: 'NotificationSummary' }),
)

export type NotificationSummary = v.InferOutput<typeof NotificationSummarySchema>

export const NotificationSummariesSchema = v.pipe(
  v.array(NotificationSummarySchema),
  v.metadata({ ref: 'NotificationSummaries' }),
)

export type NotificationSummaries = v.InferOutput<typeof NotificationSummariesSchema>

export const ListNotificationsOutputSchema = v.pipe(
  v.partial(
    v.object({
      NotificationSummaries: v.intersect([
        NotificationSummariesSchema,
        v.pipe(v.any(), v.description('List of lens notification summaries in a workload.')),
      ]),
      NextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'ListNotificationsOutput' }),
)

export type ListNotificationsOutput = v.InferOutput<typeof ListNotificationsOutputSchema>

export const PermissionTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['READONLY', 'CONTRIBUTOR']),
    v.description('Permission granted on a workload share.'),
  ),
  v.metadata({ ref: 'PermissionType' }),
)

export type PermissionType = v.InferOutput<typeof PermissionTypeSchema>

export const ShareResourceTypeSchema = v.pipe(
  v.picklist(['WORKLOAD', 'LENS']),
  v.metadata({ ref: 'ShareResourceType' }),
)

export type ShareResourceType = v.InferOutput<typeof ShareResourceTypeSchema>

export const ShareInvitationSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ShareInvitationId: v.intersect([
          ShareInvitationIdSchema,
          v.pipe(v.any(), v.description('The ID assigned to the share invitation.')),
        ]),
        SharedBy: AwsAccountIdSchema,
        SharedWith: SharedWithSchema,
        PermissionType: PermissionTypeSchema,
        ShareResourceType: v.intersect([
          ShareResourceTypeSchema,
          v.pipe(v.any(), v.description('The resource type of the share invitation.')),
        ]),
        WorkloadName: WorkloadNameSchema,
        WorkloadId: WorkloadIdSchema,
        LensName: LensNameSchema,
        LensArn: v.intersect([
          LensArnSchema,
          v.pipe(v.any(), v.description('The ARN for the lens.')),
        ]),
      }),
    ),
    v.description('A share invitation summary return object.'),
  ),
  v.metadata({ ref: 'ShareInvitationSummary' }),
)

export type ShareInvitationSummary = v.InferOutput<typeof ShareInvitationSummarySchema>

export const ShareInvitationSummariesSchema = v.pipe(
  v.array(ShareInvitationSummarySchema),
  v.metadata({ ref: 'ShareInvitationSummaries' }),
)

export type ShareInvitationSummaries = v.InferOutput<typeof ShareInvitationSummariesSchema>

export const ListShareInvitationsOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ShareInvitationSummaries: v.intersect([
          ShareInvitationSummariesSchema,
          v.pipe(v.any(), v.description('List of share invitation summaries in a workload.')),
        ]),
        NextToken: NextTokenSchema,
      }),
    ),
    v.description('Input for List Share Invitations'),
  ),
  v.metadata({ ref: 'ListShareInvitationsOutput' }),
)

export type ListShareInvitationsOutput = v.InferOutput<typeof ListShareInvitationsOutputSchema>

export const ListTagsForResourceOutputSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags for the resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceOutput' }),
)

export type ListTagsForResourceOutput = v.InferOutput<typeof ListTagsForResourceOutputSchema>

export const WorkloadShareSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ShareId: ShareIdSchema,
        SharedWith: SharedWithSchema,
        PermissionType: PermissionTypeSchema,
        Status: ShareStatusSchema,
        StatusMessage: v.intersect([
          StatusMessageSchema,
          v.pipe(v.any(), v.description('Optional message to compliment the Status field.')),
        ]),
      }),
    ),
    v.description('A workload share summary return object.'),
  ),
  v.metadata({ ref: 'WorkloadShareSummary' }),
)

export type WorkloadShareSummary = v.InferOutput<typeof WorkloadShareSummarySchema>

export const WorkloadShareSummariesSchema = v.pipe(
  v.pipe(v.array(WorkloadShareSummarySchema), v.description('A list of workload share summaries.')),
  v.metadata({ ref: 'WorkloadShareSummaries' }),
)

export type WorkloadShareSummaries = v.InferOutput<typeof WorkloadShareSummariesSchema>

export const ListWorkloadSharesOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WorkloadId: WorkloadIdSchema,
        WorkloadShareSummaries: WorkloadShareSummariesSchema,
        NextToken: NextTokenSchema,
      }),
    ),
    v.description('Input for List Workload Share'),
  ),
  v.metadata({ ref: 'ListWorkloadSharesOutput' }),
)

export type ListWorkloadSharesOutput = v.InferOutput<typeof ListWorkloadSharesOutputSchema>

export const WorkloadSummariesSchema = v.pipe(
  v.pipe(v.array(WorkloadSummarySchema), v.description('A list of workload summaries.')),
  v.metadata({ ref: 'WorkloadSummaries' }),
)

export type WorkloadSummaries = v.InferOutput<typeof WorkloadSummariesSchema>

export const ListWorkloadsOutputSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ WorkloadSummaries: WorkloadSummariesSchema, NextToken: NextTokenSchema })),
    v.description('Output of a list workloads call.'),
  ),
  v.metadata({ ref: 'ListWorkloadsOutput' }),
)

export type ListWorkloadsOutput = v.InferOutput<typeof ListWorkloadsOutputSchema>

export const TagResourceOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceOutput' }),
)

export type TagResourceOutput = v.InferOutput<typeof TagResourceOutputSchema>

export const UntagResourceOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceOutput' }),
)

export type UntagResourceOutput = v.InferOutput<typeof UntagResourceOutputSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateAnswerOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WorkloadId: WorkloadIdSchema,
        LensAlias: LensAliasSchema,
        LensArn: v.intersect([
          LensArnSchema,
          v.pipe(v.any(), v.description('The ARN for the lens.')),
        ]),
        Answer: AnswerSchema,
      }),
    ),
    v.description('Output of a update answer call.'),
  ),
  v.metadata({ ref: 'UpdateAnswerOutput' }),
)

export type UpdateAnswerOutput = v.InferOutput<typeof UpdateAnswerOutputSchema>

export const ChoiceUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      Status: v.intersect([
        ChoiceStatusSchema,
        v.pipe(v.any(), v.description('The status of a choice.')),
      ]),
      Reason: v.optional(
        v.intersect([
          ChoiceReasonSchema,
          v.pipe(
            v.any(),
            v.description(
              'The reason why a choice is non-applicable to a question in your workload.',
            ),
          ),
        ]),
      ),
      Notes: v.optional(
        v.intersect([
          ChoiceNotesSchema,
          v.pipe(v.any(), v.description('The notes associated with a choice.')),
        ]),
      ),
    }),
    v.description('A list of choices to be updated.'),
  ),
  v.metadata({ ref: 'ChoiceUpdate' }),
)

export type ChoiceUpdate = v.InferOutput<typeof ChoiceUpdateSchema>

export const UpdateLensReviewOutputSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ WorkloadId: WorkloadIdSchema, LensReview: LensReviewSchema })),
    v.description('Output of a update lens review call.'),
  ),
  v.metadata({ ref: 'UpdateLensReviewOutput' }),
)

export type UpdateLensReviewOutput = v.InferOutput<typeof UpdateLensReviewOutputSchema>

export const ShareInvitationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ShareInvitationId: v.intersect([
          ShareInvitationIdSchema,
          v.pipe(v.any(), v.description('The ID assigned to the share invitation.')),
        ]),
        ShareResourceType: v.intersect([
          ShareResourceTypeSchema,
          v.pipe(v.any(), v.description('The resource type of the share invitation.')),
        ]),
        WorkloadId: WorkloadIdSchema,
        LensAlias: LensAliasSchema,
        LensArn: v.intersect([
          LensArnSchema,
          v.pipe(v.any(), v.description('The ARN for the lens.')),
        ]),
      }),
    ),
    v.description('The share invitation.'),
  ),
  v.metadata({ ref: 'ShareInvitation' }),
)

export type ShareInvitation = v.InferOutput<typeof ShareInvitationSchema>

export const UpdateShareInvitationOutputSchema = v.pipe(
  v.partial(
    v.object({
      ShareInvitation: v.intersect([
        ShareInvitationSchema,
        v.pipe(v.any(), v.description('The updated workload or custom lens share invitation.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateShareInvitationOutput' }),
)

export type UpdateShareInvitationOutput = v.InferOutput<typeof UpdateShareInvitationOutputSchema>

export const UpdateWorkloadOutputSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ Workload: WorkloadSchema })),
    v.description('Output of an update workload call.'),
  ),
  v.metadata({ ref: 'UpdateWorkloadOutput' }),
)

export type UpdateWorkloadOutput = v.InferOutput<typeof UpdateWorkloadOutputSchema>

export const WorkloadShareSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ShareId: ShareIdSchema,
        SharedBy: AwsAccountIdSchema,
        SharedWith: SharedWithSchema,
        PermissionType: PermissionTypeSchema,
        Status: ShareStatusSchema,
        WorkloadName: WorkloadNameSchema,
        WorkloadId: WorkloadIdSchema,
      }),
    ),
    v.description('A workload share return object.'),
  ),
  v.metadata({ ref: 'WorkloadShare' }),
)

export type WorkloadShare = v.InferOutput<typeof WorkloadShareSchema>

export const UpdateWorkloadShareOutputSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ WorkloadId: WorkloadIdSchema, WorkloadShare: WorkloadShareSchema })),
    v.description('Input for Update Workload Share'),
  ),
  v.metadata({ ref: 'UpdateWorkloadShareOutput' }),
)

export type UpdateWorkloadShareOutput = v.InferOutput<typeof UpdateWorkloadShareOutputSchema>

export const LensAliasesSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(LensAliasSchema), v.minLength(1)),
    v.description(
      '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'LensAliases' }),
)

export type LensAliases = v.InferOutput<typeof LensAliasesSchema>

export const AssociateLensesInputSchema = v.pipe(
  v.pipe(
    v.object({ LensAliases: LensAliasesSchema }),
    v.description('Input to associate lens reviews.'),
  ),
  v.metadata({ ref: 'AssociateLensesInput' }),
)

export type AssociateLensesInput = v.InferOutput<typeof AssociateLensesInputSchema>

export const ChoiceUpdatesSchema = v.pipe(
  v.record(v.string(), ChoiceUpdateSchema),
  v.metadata({ ref: 'ChoiceUpdates' }),
)

export type ChoiceUpdates = v.InferOutput<typeof ChoiceUpdatesSchema>

export const ClientRequestTokenSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
    ),
  ),
  v.metadata({ ref: 'ClientRequestToken' }),
)

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const CreateLensShareInputSchema = v.pipe(
  v.object({ SharedWith: SharedWithSchema, ClientRequestToken: ClientRequestTokenSchema }),
  v.metadata({ ref: 'CreateLensShareInput' }),
)

export type CreateLensShareInput = v.InferOutput<typeof CreateLensShareInputSchema>

export const IsMajorVersionSchema = v.pipe(v.boolean(), v.metadata({ ref: 'IsMajorVersion' }))

export type IsMajorVersion = v.InferOutput<typeof IsMajorVersionSchema>

export const CreateLensVersionInputSchema = v.pipe(
  v.object({
    LensVersion: v.intersect([
      LensVersionSchema,
      v.pipe(v.any(), v.description('The version of the lens being created.')),
    ]),
    IsMajorVersion: v.optional(
      v.intersect([
        IsMajorVersionSchema,
        v.pipe(v.any(), v.description('Set to true if this new major lens version.')),
      ]),
    ),
    ClientRequestToken: ClientRequestTokenSchema,
  }),
  v.metadata({ ref: 'CreateLensVersionInput' }),
)

export type CreateLensVersionInput = v.InferOutput<typeof CreateLensVersionInputSchema>

export const CreateMilestoneInputSchema = v.pipe(
  v.pipe(
    v.object({ MilestoneName: MilestoneNameSchema, ClientRequestToken: ClientRequestTokenSchema }),
    v.description('Input for milestone creation.'),
  ),
  v.metadata({ ref: 'CreateMilestoneInput' }),
)

export type CreateMilestoneInput = v.InferOutput<typeof CreateMilestoneInputSchema>

export const CreateWorkloadInputSchema = v.pipe(
  v.pipe(
    v.object({
      WorkloadName: WorkloadNameSchema,
      Description: WorkloadDescriptionSchema,
      Environment: WorkloadEnvironmentSchema,
      AccountIds: v.optional(WorkloadAccountIdsSchema),
      AwsRegions: v.optional(WorkloadAwsRegionsSchema),
      NonAwsRegions: v.optional(WorkloadNonAwsRegionsSchema),
      PillarPriorities: v.optional(WorkloadPillarPrioritiesSchema),
      ArchitecturalDesign: v.optional(WorkloadArchitecturalDesignSchema),
      ReviewOwner: v.optional(WorkloadReviewOwnerSchema),
      IndustryType: v.optional(WorkloadIndustryTypeSchema),
      Industry: v.optional(WorkloadIndustrySchema),
      Lenses: WorkloadLensesSchema,
      Notes: v.optional(NotesSchema),
      ClientRequestToken: ClientRequestTokenSchema,
      Tags: v.optional(
        v.intersect([
          TagMapSchema,
          v.pipe(v.any(), v.description('The tags to be associated with the workload.')),
        ]),
      ),
      DiscoveryConfig: v.optional(
        v.intersect([
          WorkloadDiscoveryConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Well-Architected discovery configuration settings associated to the workload.',
            ),
          ),
        ]),
      ),
      Applications: v.optional(
        v.intersect([
          WorkloadApplicationsSchema,
          v.pipe(
            v.any(),
            v.description('List of AppRegistry application ARNs associated to the workload.'),
          ),
        ]),
      ),
    }),
    v.description('Input for workload creation.'),
  ),
  v.metadata({ ref: 'CreateWorkloadInput' }),
)

export type CreateWorkloadInput = v.InferOutput<typeof CreateWorkloadInputSchema>

export const CreateWorkloadShareInputSchema = v.pipe(
  v.pipe(
    v.object({
      SharedWith: SharedWithSchema,
      PermissionType: PermissionTypeSchema,
      ClientRequestToken: ClientRequestTokenSchema,
    }),
    v.description('Input for Create Workload Share'),
  ),
  v.metadata({ ref: 'CreateWorkloadShareInput' }),
)

export type CreateWorkloadShareInput = v.InferOutput<typeof CreateWorkloadShareInputSchema>

export const LensStatusTypeSchema = v.pipe(
  v.picklist(['ALL', 'DRAFT', 'PUBLISHED']),
  v.metadata({ ref: 'LensStatusType' }),
)

export type LensStatusType = v.InferOutput<typeof LensStatusTypeSchema>

export const DeleteLensInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteLensInput' }),
)

export type DeleteLensInput = v.InferOutput<typeof DeleteLensInputSchema>

export const DeleteLensShareInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteLensShareInput' }),
)

export type DeleteLensShareInput = v.InferOutput<typeof DeleteLensShareInputSchema>

export const DeleteWorkloadInputSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Input for workload deletion.')),
  v.metadata({ ref: 'DeleteWorkloadInput' }),
)

export type DeleteWorkloadInput = v.InferOutput<typeof DeleteWorkloadInputSchema>

export const DeleteWorkloadShareInputSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Input for Delete Workload Share')),
  v.metadata({ ref: 'DeleteWorkloadShareInput' }),
)

export type DeleteWorkloadShareInput = v.InferOutput<typeof DeleteWorkloadShareInputSchema>

export const DisassociateLensesInputSchema = v.pipe(
  v.pipe(
    v.object({ LensAliases: LensAliasesSchema }),
    v.description('Input to disassociate lens reviews.'),
  ),
  v.metadata({ ref: 'DisassociateLensesInput' }),
)

export type DisassociateLensesInput = v.InferOutput<typeof DisassociateLensesInputSchema>

export const ExportLensInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ExportLensInput' }),
)

export type ExportLensInput = v.InferOutput<typeof ExportLensInputSchema>

export const GetAnswerInputSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Input to get answer.')),
  v.metadata({ ref: 'GetAnswerInput' }),
)

export type GetAnswerInput = v.InferOutput<typeof GetAnswerInputSchema>

export const ReportFormatSchema = v.pipe(
  v.picklist(['PDF', 'JSON']),
  v.metadata({ ref: 'ReportFormat' }),
)

export type ReportFormat = v.InferOutput<typeof ReportFormatSchema>

export const IncludeSharedResourcesSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'IncludeSharedResources' }),
)

export type IncludeSharedResources = v.InferOutput<typeof IncludeSharedResourcesSchema>

export const GetConsolidatedReportMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(15)),
  v.metadata({ ref: 'GetConsolidatedReportMaxResults' }),
)

export type GetConsolidatedReportMaxResults = v.InferOutput<
  typeof GetConsolidatedReportMaxResultsSchema
>

export const GetConsolidatedReportInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetConsolidatedReportInput' }),
)

export type GetConsolidatedReportInput = v.InferOutput<typeof GetConsolidatedReportInputSchema>

export const GetLensInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetLensInput' }),
)

export type GetLensInput = v.InferOutput<typeof GetLensInputSchema>

export const GetLensReviewInputSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Input to get lens review.')),
  v.metadata({ ref: 'GetLensReviewInput' }),
)

export type GetLensReviewInput = v.InferOutput<typeof GetLensReviewInputSchema>

export const GetLensReviewReportInputSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Input to get lens review report.')),
  v.metadata({ ref: 'GetLensReviewReportInput' }),
)

export type GetLensReviewReportInput = v.InferOutput<typeof GetLensReviewReportInputSchema>

export const GetLensVersionDifferenceInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetLensVersionDifferenceInput' }),
)

export type GetLensVersionDifferenceInput = v.InferOutput<
  typeof GetLensVersionDifferenceInputSchema
>

export const GetMilestoneInputSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Input to get a milestone.')),
  v.metadata({ ref: 'GetMilestoneInput' }),
)

export type GetMilestoneInput = v.InferOutput<typeof GetMilestoneInputSchema>

export const GetWorkloadInputSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Input to get a workload.')),
  v.metadata({ ref: 'GetWorkloadInput' }),
)

export type GetWorkloadInput = v.InferOutput<typeof GetWorkloadInputSchema>

export const ImportLensInputSchema = v.pipe(
  v.object({
    LensAlias: v.optional(LensAliasSchema),
    JSONString: v.intersect([
      LensJSONSchema,
      v.pipe(v.any(), v.description('The JSON representation of a lens.')),
    ]),
    ClientRequestToken: ClientRequestTokenSchema,
    Tags: v.optional(
      v.intersect([TagMapSchema, v.pipe(v.any(), v.description('Tags to associate to a lens.'))]),
    ),
  }),
  v.metadata({ ref: 'ImportLensInput' }),
)

export type ImportLensInput = v.InferOutput<typeof ImportLensInputSchema>

export const LensNamePrefixSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(100)),
  v.metadata({ ref: 'LensNamePrefix' }),
)

export type LensNamePrefix = v.InferOutput<typeof LensNamePrefixSchema>

export const ListAnswersMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'ListAnswersMaxResults' }),
)

export type ListAnswersMaxResults = v.InferOutput<typeof ListAnswersMaxResultsSchema>

export const ListAnswersInputSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Input to list answers.')),
  v.metadata({ ref: 'ListAnswersInput' }),
)

export type ListAnswersInput = v.InferOutput<typeof ListAnswersInputSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
    v.description('The maximum number of results to return for this request.'),
  ),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListCheckDetailsInputSchema = v.pipe(
  v.object({
    NextToken: v.optional(NextTokenSchema),
    MaxResults: v.optional(MaxResultsSchema),
    LensArn: v.intersect([
      LensArnSchema,
      v.pipe(v.any(), v.description('Well-Architected Lens ARN.')),
    ]),
    PillarId: PillarIdSchema,
    QuestionId: QuestionIdSchema,
    ChoiceId: ChoiceIdSchema,
  }),
  v.metadata({ ref: 'ListCheckDetailsInput' }),
)

export type ListCheckDetailsInput = v.InferOutput<typeof ListCheckDetailsInputSchema>

export const ListCheckSummariesInputSchema = v.pipe(
  v.object({
    NextToken: v.optional(NextTokenSchema),
    MaxResults: v.optional(MaxResultsSchema),
    LensArn: v.intersect([
      LensArnSchema,
      v.pipe(v.any(), v.description('Well-Architected Lens ARN.')),
    ]),
    PillarId: PillarIdSchema,
    QuestionId: QuestionIdSchema,
    ChoiceId: ChoiceIdSchema,
  }),
  v.metadata({ ref: 'ListCheckSummariesInput' }),
)

export type ListCheckSummariesInput = v.InferOutput<typeof ListCheckSummariesInputSchema>

export const ListLensReviewImprovementsMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'ListLensReviewImprovementsMaxResults' }),
)

export type ListLensReviewImprovementsMaxResults = v.InferOutput<
  typeof ListLensReviewImprovementsMaxResultsSchema
>

export const ListLensReviewImprovementsInputSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Input to list lens review improvements.')),
  v.metadata({ ref: 'ListLensReviewImprovementsInput' }),
)

export type ListLensReviewImprovementsInput = v.InferOutput<
  typeof ListLensReviewImprovementsInputSchema
>

export const ListLensReviewsInputSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Input to list lens reviews.')),
  v.metadata({ ref: 'ListLensReviewsInput' }),
)

export type ListLensReviewsInput = v.InferOutput<typeof ListLensReviewsInputSchema>

export const SharedWithPrefixSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(100)),
  v.metadata({ ref: 'SharedWithPrefix' }),
)

export type SharedWithPrefix = v.InferOutput<typeof SharedWithPrefixSchema>

export const ListWorkloadSharesMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'ListWorkloadSharesMaxResults' }),
)

export type ListWorkloadSharesMaxResults = v.InferOutput<typeof ListWorkloadSharesMaxResultsSchema>

export const ListLensSharesInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListLensSharesInput' }),
)

export type ListLensSharesInput = v.InferOutput<typeof ListLensSharesInputSchema>

export const ListLensesInputSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Input to list lenses.')),
  v.metadata({ ref: 'ListLensesInput' }),
)

export type ListLensesInput = v.InferOutput<typeof ListLensesInputSchema>

export const ListMilestonesInputSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ NextToken: NextTokenSchema, MaxResults: MaxResultsSchema })),
    v.description('Input to list all milestones for a workload.'),
  ),
  v.metadata({ ref: 'ListMilestonesInput' }),
)

export type ListMilestonesInput = v.InferOutput<typeof ListMilestonesInputSchema>

export const ListNotificationsMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'ListNotificationsMaxResults' }),
)

export type ListNotificationsMaxResults = v.InferOutput<typeof ListNotificationsMaxResultsSchema>

export const ListNotificationsInputSchema = v.pipe(
  v.partial(
    v.object({
      WorkloadId: WorkloadIdSchema,
      NextToken: NextTokenSchema,
      MaxResults: v.intersect([
        ListNotificationsMaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return for this request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListNotificationsInput' }),
)

export type ListNotificationsInput = v.InferOutput<typeof ListNotificationsInputSchema>

export const WorkloadNamePrefixSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(100)),
    v.description(
      'An optional string added to the beginning of each workload name returned in the results.',
    ),
  ),
  v.metadata({ ref: 'WorkloadNamePrefix' }),
)

export type WorkloadNamePrefix = v.InferOutput<typeof WorkloadNamePrefixSchema>

export const ListShareInvitationsMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'ListShareInvitationsMaxResults' }),
)

export type ListShareInvitationsMaxResults = v.InferOutput<
  typeof ListShareInvitationsMaxResultsSchema
>

export const ListShareInvitationsInputSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Input for List Share Invitations')),
  v.metadata({ ref: 'ListShareInvitationsInput' }),
)

export type ListShareInvitationsInput = v.InferOutput<typeof ListShareInvitationsInputSchema>

export const ListTagsForResourceInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceInput' }),
)

export type ListTagsForResourceInput = v.InferOutput<typeof ListTagsForResourceInputSchema>

export const ListWorkloadSharesInputSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Input for List Workload Share')),
  v.metadata({ ref: 'ListWorkloadSharesInput' }),
)

export type ListWorkloadSharesInput = v.InferOutput<typeof ListWorkloadSharesInputSchema>

export const ListWorkloadsMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'ListWorkloadsMaxResults' }),
)

export type ListWorkloadsMaxResults = v.InferOutput<typeof ListWorkloadsMaxResultsSchema>

export const ListWorkloadsInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WorkloadNamePrefix: WorkloadNamePrefixSchema,
        NextToken: NextTokenSchema,
        MaxResults: v.intersect([
          ListWorkloadsMaxResultsSchema,
          v.pipe(
            v.any(),
            v.description('The maximum number of results to return for this request.'),
          ),
        ]),
      }),
    ),
    v.description('Input to list all workloads.'),
  ),
  v.metadata({ ref: 'ListWorkloadsInput' }),
)

export type ListWorkloadsInput = v.InferOutput<typeof ListWorkloadsInputSchema>

export const OrganizationSharingStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'OrganizationSharingStatus' }),
)

export type OrganizationSharingStatus = v.InferOutput<typeof OrganizationSharingStatusSchema>

export const PillarNotesSchema = v.pipe(
  v.pipe(
    v.record(v.string(), NotesSchema),
    v.description('List of pillar notes of a lens review in a workload.'),
  ),
  v.metadata({ ref: 'PillarNotes' }),
)

export type PillarNotes = v.InferOutput<typeof PillarNotesSchema>

export const ShareInvitationActionSchema = v.pipe(
  v.pipe(
    v.picklist(['ACCEPT', 'REJECT']),
    v.description('Share invitation action taken by contributor.'),
  ),
  v.metadata({ ref: 'ShareInvitationAction' }),
)

export type ShareInvitationAction = v.InferOutput<typeof ShareInvitationActionSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceInputSchema = v.pipe(
  v.object({
    Tags: v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The tags for the resource.'))]),
  }),
  v.metadata({ ref: 'TagResourceInput' }),
)

export type TagResourceInput = v.InferOutput<typeof TagResourceInputSchema>

export const UntagResourceInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceInput' }),
)

export type UntagResourceInput = v.InferOutput<typeof UntagResourceInputSchema>

export const UpdateAnswerInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SelectedChoices: SelectedChoicesSchema,
        ChoiceUpdates: v.intersect([
          ChoiceUpdatesSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of choices to update on a question in your workload. The String key corresponds to the choice ID to be updated.',
            ),
          ),
        ]),
        Notes: NotesSchema,
        IsApplicable: IsApplicableSchema,
        Reason: v.intersect([
          AnswerReasonSchema,
          v.pipe(
            v.any(),
            v.description('The reason why a question is not applicable to your workload.'),
          ),
        ]),
      }),
    ),
    v.description('Input to update answer.'),
  ),
  v.metadata({ ref: 'UpdateAnswerInput' }),
)

export type UpdateAnswerInput = v.InferOutput<typeof UpdateAnswerInputSchema>

export const UpdateGlobalSettingsInputSchema = v.pipe(
  v.partial(
    v.object({
      OrganizationSharingStatus: v.intersect([
        OrganizationSharingStatusSchema,
        v.pipe(v.any(), v.description('The status of organization sharing settings.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateGlobalSettingsInput' }),
)

export type UpdateGlobalSettingsInput = v.InferOutput<typeof UpdateGlobalSettingsInputSchema>

export const UpdateLensReviewInputSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ LensNotes: NotesSchema, PillarNotes: PillarNotesSchema })),
    v.description('Input for update lens review.'),
  ),
  v.metadata({ ref: 'UpdateLensReviewInput' }),
)

export type UpdateLensReviewInput = v.InferOutput<typeof UpdateLensReviewInputSchema>

export const UpdateShareInvitationInputSchema = v.pipe(
  v.pipe(
    v.object({ ShareInvitationAction: ShareInvitationActionSchema }),
    v.description('Input for Update Share Invitation'),
  ),
  v.metadata({ ref: 'UpdateShareInvitationInput' }),
)

export type UpdateShareInvitationInput = v.InferOutput<typeof UpdateShareInvitationInputSchema>

export const UpdateWorkloadInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WorkloadName: WorkloadNameSchema,
        Description: WorkloadDescriptionSchema,
        Environment: WorkloadEnvironmentSchema,
        AccountIds: WorkloadAccountIdsSchema,
        AwsRegions: WorkloadAwsRegionsSchema,
        NonAwsRegions: WorkloadNonAwsRegionsSchema,
        PillarPriorities: WorkloadPillarPrioritiesSchema,
        ArchitecturalDesign: WorkloadArchitecturalDesignSchema,
        ReviewOwner: WorkloadReviewOwnerSchema,
        IsReviewOwnerUpdateAcknowledged: v.intersect([
          IsReviewOwnerUpdateAcknowledgedSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
            ),
          ),
        ]),
        IndustryType: WorkloadIndustryTypeSchema,
        Industry: WorkloadIndustrySchema,
        Notes: NotesSchema,
        ImprovementStatus: WorkloadImprovementStatusSchema,
        DiscoveryConfig: v.intersect([
          WorkloadDiscoveryConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Well-Architected discovery configuration settings to associate to the workload.',
            ),
          ),
        ]),
        Applications: v.intersect([
          WorkloadApplicationsSchema,
          v.pipe(
            v.any(),
            v.description('List of AppRegistry application ARNs to associate to the workload.'),
          ),
        ]),
      }),
    ),
    v.description('Input to update a workload.'),
  ),
  v.metadata({ ref: 'UpdateWorkloadInput' }),
)

export type UpdateWorkloadInput = v.InferOutput<typeof UpdateWorkloadInputSchema>

export const UpdateWorkloadShareInputSchema = v.pipe(
  v.pipe(
    v.object({ PermissionType: PermissionTypeSchema }),
    v.description('Input for Update Workload Share'),
  ),
  v.metadata({ ref: 'UpdateWorkloadShareInput' }),
)

export type UpdateWorkloadShareInput = v.InferOutput<typeof UpdateWorkloadShareInputSchema>

export const UpgradeLensReviewInputSchema = v.pipe(
  v.object({
    MilestoneName: MilestoneNameSchema,
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
  }),
  v.metadata({ ref: 'UpgradeLensReviewInput' }),
)

export type UpgradeLensReviewInput = v.InferOutput<typeof UpgradeLensReviewInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
