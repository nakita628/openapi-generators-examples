import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const DeleteHumanLoopResponseSchema = Type.Object({}, { ref: 'DeleteHumanLoopResponse' })

export type DeleteHumanLoopResponse = Static<typeof DeleteHumanLoopResponseSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const HumanLoopStatusSchema = Type.Union(
  [
    Type.Literal('InProgress'),
    Type.Literal('Failed'),
    Type.Literal('Completed'),
    Type.Literal('Stopped'),
    Type.Literal('Stopping'),
  ],
  { ref: 'HumanLoopStatus' },
)

export type HumanLoopStatus = Static<typeof HumanLoopStatusSchema>

export const HumanLoopNameSchema = Type.String({
  ref: 'HumanLoopName',
  pattern: '^[a-z0-9](-*[a-z0-9])*$',
  minLength: 1,
  maxLength: 63,
})

export type HumanLoopName = Static<typeof HumanLoopNameSchema>

export const HumanLoopArnSchema = Type.String({
  ref: 'HumanLoopArn',
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:human-loop/.*',
  maxLength: 1024,
})

export type HumanLoopArn = Static<typeof HumanLoopArnSchema>

export const FlowDefinitionArnSchema = Type.String({
  ref: 'FlowDefinitionArn',
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:flow-definition/.*',
  maxLength: 1024,
})

export type FlowDefinitionArn = Static<typeof FlowDefinitionArnSchema>

export const HumanLoopOutputSchema = Type.Object(
  {
    OutputS3Uri: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The location of the Amazon S3 object where Amazon Augmented AI stores your human loop output.',
      }),
    ]),
  },
  {
    ref: 'HumanLoopOutput',
    description: 'Information about where the human output will be stored.',
  },
)

export type HumanLoopOutput = Static<typeof HumanLoopOutputSchema>

export const DescribeHumanLoopResponseSchema = Type.Object(
  {
    CreationTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The creation time when Amazon Augmented AI created the human loop.',
      }),
    ]),
    FailureReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The reason why a human loop failed. The failure reason is returned when the status of the human loop is <code>Failed</code>.',
        }),
      ]),
    ),
    FailureCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A failure code that identifies the type of failure.</p> <p>Possible values: <code>ValidationError</code>, <code>Expired</code>, <code>InternalError</code> </p>',
        }),
      ]),
    ),
    HumanLoopStatus: Type.Intersect([
      HumanLoopStatusSchema,
      Type.Any({ description: 'The status of the human loop. ' }),
    ]),
    HumanLoopName: Type.Intersect([
      HumanLoopNameSchema,
      Type.Any({
        description:
          'The name of the human loop. The name must be lowercase, unique within the Region in your account, and can have up to 63 characters. Valid characters: a-z, 0-9, and - (hyphen).',
      }),
    ]),
    HumanLoopArn: Type.Intersect([
      HumanLoopArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the human loop.' }),
    ]),
    FlowDefinitionArn: Type.Intersect([
      FlowDefinitionArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the flow definition.' }),
    ]),
    HumanLoopOutput: Type.Optional(
      Type.Intersect([
        HumanLoopOutputSchema,
        Type.Any({
          description: 'An object that contains information about the output of the human loop.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeHumanLoopResponse' },
)

export type DescribeHumanLoopResponse = Static<typeof DescribeHumanLoopResponseSchema>

export const FailureReasonSchema = Type.String({ ref: 'FailureReason', maxLength: 1024 })

export type FailureReason = Static<typeof FailureReasonSchema>

export const HumanLoopSummarySchema = Type.Object(
  {
    HumanLoopName: Type.Optional(
      Type.Intersect([
        HumanLoopNameSchema,
        Type.Any({ description: 'The name of the human loop.' }),
      ]),
    ),
    HumanLoopStatus: Type.Optional(
      Type.Intersect([
        HumanLoopStatusSchema,
        Type.Any({ description: 'The status of the human loop. ' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When Amazon Augmented AI created the human loop.' }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({
          description:
            'The reason why the human loop failed. A failure reason is returned when the status of the human loop is <code>Failed</code>.',
        }),
      ]),
    ),
    FlowDefinitionArn: Type.Optional(
      Type.Intersect([
        FlowDefinitionArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the flow definition used to configure the human loop.',
        }),
      ]),
    ),
  },
  { ref: 'HumanLoopSummary', description: 'Summary information about the human loop.' },
)

export type HumanLoopSummary = Static<typeof HumanLoopSummarySchema>

export const HumanLoopSummariesSchema = Type.Array(HumanLoopSummarySchema, {
  ref: 'HumanLoopSummaries',
})

export type HumanLoopSummaries = Static<typeof HumanLoopSummariesSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', pattern: '.*', maxLength: 8192 })

export type NextToken = Static<typeof NextTokenSchema>

export const ListHumanLoopsResponseSchema = Type.Object(
  {
    HumanLoopSummaries: Type.Intersect([
      HumanLoopSummariesSchema,
      Type.Any({
        description: 'An array of objects that contain information about the human loops.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'A token to display the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListHumanLoopsResponse' },
)

export type ListHumanLoopsResponse = Static<typeof ListHumanLoopsResponseSchema>

export const StartHumanLoopResponseSchema = Type.Object(
  {
    HumanLoopArn: Type.Optional(
      Type.Intersect([
        HumanLoopArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the human loop.' }),
      ]),
    ),
  },
  { ref: 'StartHumanLoopResponse' },
)

export type StartHumanLoopResponse = Static<typeof StartHumanLoopResponseSchema>

export const InputContentSchema = Type.String({ ref: 'InputContent', maxLength: 3145728 })

export type InputContent = Static<typeof InputContentSchema>

export const ContentClassifierSchema = Type.Union(
  [Type.Literal('FreeOfPersonallyIdentifiableInformation'), Type.Literal('FreeOfAdultContent')],
  { ref: 'ContentClassifier' },
)

export type ContentClassifier = Static<typeof ContentClassifierSchema>

export const ContentClassifiersSchema = Type.Array(ContentClassifierSchema, {
  ref: 'ContentClassifiers',
  maxItems: 256,
})

export type ContentClassifiers = Static<typeof ContentClassifiersSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const StopHumanLoopResponseSchema = Type.Object({}, { ref: 'StopHumanLoopResponse' })

export type StopHumanLoopResponse = Static<typeof StopHumanLoopResponseSchema>

export const DeleteHumanLoopRequestSchema = Type.Object({}, { ref: 'DeleteHumanLoopRequest' })

export type DeleteHumanLoopRequest = Static<typeof DeleteHumanLoopRequestSchema>

export const DescribeHumanLoopRequestSchema = Type.Object({}, { ref: 'DescribeHumanLoopRequest' })

export type DescribeHumanLoopRequest = Static<typeof DescribeHumanLoopRequestSchema>

export const HumanLoopDataAttributesSchema = Type.Object(
  {
    ContentClassifiers: Type.Intersect([
      ContentClassifiersSchema,
      Type.Any({
        description:
          '<p>Declares that your content is free of personally identifiable information or adult content.</p> <p>Amazon SageMaker can restrict the Amazon Mechanical Turk workers who can view your task based on this information.</p>',
      }),
    ]),
  },
  {
    ref: 'HumanLoopDataAttributes',
    description:
      'Attributes of the data specified by the customer. Use these to describe the data to be labeled.',
  },
)

export type HumanLoopDataAttributes = Static<typeof HumanLoopDataAttributesSchema>

export const HumanLoopInputSchema = Type.Object(
  {
    InputContent: Type.Intersect([
      InputContentSchema,
      Type.Any({
        description:
          'Serialized input from the human loop. The input must be a string representation of a file in JSON format.',
      }),
    ]),
  },
  {
    ref: 'HumanLoopInput',
    description: 'An object containing the human loop input in JSON format.',
  },
)

export type HumanLoopInput = Static<typeof HumanLoopInputSchema>

export const SortOrderSchema = Type.Union([Type.Literal('Ascending'), Type.Literal('Descending')], {
  ref: 'SortOrder',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListHumanLoopsRequestSchema = Type.Object({}, { ref: 'ListHumanLoopsRequest' })

export type ListHumanLoopsRequest = Static<typeof ListHumanLoopsRequestSchema>

export const StartHumanLoopRequestSchema = Type.Object(
  {
    HumanLoopName: Type.Intersect([
      HumanLoopNameSchema,
      Type.Any({ description: 'The name of the human loop.' }),
    ]),
    FlowDefinitionArn: Type.Intersect([
      FlowDefinitionArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the flow definition associated with this human loop.',
      }),
    ]),
    HumanLoopInput: Type.Intersect([
      HumanLoopInputSchema,
      Type.Any({ description: 'An object that contains information about the human loop.' }),
    ]),
    DataAttributes: Type.Optional(
      Type.Intersect([
        HumanLoopDataAttributesSchema,
        Type.Any({
          description:
            'Attributes of the specified data. Use <code>DataAttributes</code> to specify if your data is free of personally identifiable information and/or free of adult content.',
        }),
      ]),
    ),
  },
  { ref: 'StartHumanLoopRequest' },
)

export type StartHumanLoopRequest = Static<typeof StartHumanLoopRequestSchema>

export const StopHumanLoopRequestSchema = Type.Object(
  {
    HumanLoopName: Type.Intersect([
      HumanLoopNameSchema,
      Type.Any({ description: 'The name of the human loop that you want to stop.' }),
    ]),
  },
  { ref: 'StopHumanLoopRequest' },
)

export type StopHumanLoopRequest = Static<typeof StopHumanLoopRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
