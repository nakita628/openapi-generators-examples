import { t } from 'elysia'

export const DeleteHumanLoopResponseSchema = t.Object({})

export const ValidationExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const TimestampSchema = t.Date()

export const StringSchema = t.String()

export const HumanLoopStatusSchema = t.UnionEnum(
  ['InProgress', 'Failed', 'Completed', 'Stopped', 'Stopping'],
  { default: undefined },
)

export const HumanLoopNameSchema = t.String({
  pattern: '^[a-z0-9](-*[a-z0-9])*$',
  minLength: 1,
  maxLength: 63,
})

export const HumanLoopArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:human-loop/.*',
  maxLength: 1024,
})

export const FlowDefinitionArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:flow-definition/.*',
  maxLength: 1024,
})

export const HumanLoopOutputSchema = t.Object(
  { OutputS3Uri: t.Intersect([StringSchema, t.Unknown()]) },
  { description: 'Information about where the human output will be stored.' },
)

export const DescribeHumanLoopResponseSchema = t.Object({
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  FailureReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  FailureCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  HumanLoopStatus: t.Intersect([HumanLoopStatusSchema, t.Unknown()]),
  HumanLoopName: t.Intersect([HumanLoopNameSchema, t.Unknown()]),
  HumanLoopArn: t.Intersect([HumanLoopArnSchema, t.Unknown()]),
  FlowDefinitionArn: t.Intersect([FlowDefinitionArnSchema, t.Unknown()]),
  HumanLoopOutput: t.Optional(t.Intersect([HumanLoopOutputSchema, t.Unknown()])),
})

export const FailureReasonSchema = t.String({ maxLength: 1024 })

export const HumanLoopSummarySchema = t.Object(
  {
    HumanLoopName: t.Optional(t.Intersect([HumanLoopNameSchema, t.Unknown()])),
    HumanLoopStatus: t.Optional(t.Intersect([HumanLoopStatusSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    FlowDefinitionArn: t.Optional(t.Intersect([FlowDefinitionArnSchema, t.Unknown()])),
  },
  { description: 'Summary information about the human loop.' },
)

export const HumanLoopSummariesSchema = t.Array(HumanLoopSummarySchema)

export const NextTokenSchema = t.String({ pattern: '.*', maxLength: 8192 })

export const ListHumanLoopsResponseSchema = t.Object({
  HumanLoopSummaries: t.Intersect([HumanLoopSummariesSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const StartHumanLoopResponseSchema = t.Object({
  HumanLoopArn: t.Optional(t.Intersect([HumanLoopArnSchema, t.Unknown()])),
})

export const InputContentSchema = t.String({ maxLength: 3145728 })

export const ContentClassifierSchema = t.UnionEnum(
  ['FreeOfPersonallyIdentifiableInformation', 'FreeOfAdultContent'],
  { default: undefined },
)

export const ContentClassifiersSchema = t.Array(ContentClassifierSchema, { maxItems: 256 })

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const StopHumanLoopResponseSchema = t.Object({})

export const DeleteHumanLoopRequestSchema = t.Object({}, { title: 'DeleteHumanLoopRequest' })

export const DescribeHumanLoopRequestSchema = t.Object({}, { title: 'DescribeHumanLoopRequest' })

export const HumanLoopDataAttributesSchema = t.Object(
  { ContentClassifiers: t.Intersect([ContentClassifiersSchema, t.Unknown()]) },
  {
    description:
      'Attributes of the data specified by the customer. Use these to describe the data to be labeled.',
  },
)

export const HumanLoopInputSchema = t.Object(
  { InputContent: t.Intersect([InputContentSchema, t.Unknown()]) },
  { description: 'An object containing the human loop input in JSON format.' },
)

export const SortOrderSchema = t.UnionEnum(['Ascending', 'Descending'], { default: undefined })

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListHumanLoopsRequestSchema = t.Object({}, { title: 'ListHumanLoopsRequest' })

export const StartHumanLoopRequestSchema = t.Object(
  {
    HumanLoopName: t.Intersect([HumanLoopNameSchema, t.Unknown()]),
    FlowDefinitionArn: t.Intersect([FlowDefinitionArnSchema, t.Unknown()]),
    HumanLoopInput: t.Intersect([HumanLoopInputSchema, t.Unknown()]),
    DataAttributes: t.Optional(t.Intersect([HumanLoopDataAttributesSchema, t.Unknown()])),
  },
  { title: 'StartHumanLoopRequest' },
)

export const StopHumanLoopRequestSchema = t.Object(
  { HumanLoopName: t.Intersect([HumanLoopNameSchema, t.Unknown()]) },
  { title: 'StopHumanLoopRequest' },
)
