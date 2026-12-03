import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const DeleteHumanLoopResponseSchema = z.object({}).meta({ ref: 'DeleteHumanLoopResponse' })

export type DeleteHumanLoopResponse = z.infer<typeof DeleteHumanLoopResponseSchema>

export const ValidationExceptionSchema = z.any().meta({ ref: 'ValidationException' })

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = z.any().meta({ ref: 'ThrottlingException' })

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const InternalServerExceptionSchema = z.any().meta({ ref: 'InternalServerException' })

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const StringSchema = z.string().meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const HumanLoopStatusSchema = z
  .enum(['InProgress', 'Failed', 'Completed', 'Stopped', 'Stopping'])
  .meta({ ref: 'HumanLoopStatus' })

export type HumanLoopStatus = z.infer<typeof HumanLoopStatusSchema>

export const HumanLoopNameSchema = z
  .string()
  .regex(/^[a-z0-9](-*[a-z0-9])*$/)
  .min(1)
  .max(63)
  .meta({ ref: 'HumanLoopName' })

export type HumanLoopName = z.infer<typeof HumanLoopNameSchema>

export const HumanLoopArnSchema = z
  .string()
  .regex(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:human-loop\/.*/)
  .max(1024)
  .meta({ ref: 'HumanLoopArn' })

export type HumanLoopArn = z.infer<typeof HumanLoopArnSchema>

export const FlowDefinitionArnSchema = z
  .string()
  .regex(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/)
  .max(1024)
  .meta({ ref: 'FlowDefinitionArn' })

export type FlowDefinitionArn = z.infer<typeof FlowDefinitionArnSchema>

export const HumanLoopOutputSchema = z
  .object({
    OutputS3Uri: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The location of the Amazon S3 object where Amazon Augmented AI stores your human loop output.',
        }),
    ),
  })
  .meta({ description: 'Information about where the human output will be stored.' })
  .meta({ ref: 'HumanLoopOutput' })

export type HumanLoopOutput = z.infer<typeof HumanLoopOutputSchema>

export const DescribeHumanLoopResponseSchema = z
  .object({
    CreationTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The creation time when Amazon Augmented AI created the human loop.',
        }),
    ),
    FailureReason: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The reason why a human loop failed. The failure reason is returned when the status of the human loop is <code>Failed</code>.',
          }),
      )
      .exactOptional(),
    FailureCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A failure code that identifies the type of failure.</p> <p>Possible values: <code>ValidationError</code>, <code>Expired</code>, <code>InternalError</code> </p>',
          }),
      )
      .exactOptional(),
    HumanLoopStatus: z.intersection(
      HumanLoopStatusSchema,
      z.any().meta({ description: 'The status of the human loop. ' }),
    ),
    HumanLoopName: z.intersection(
      HumanLoopNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the human loop. The name must be lowercase, unique within the Region in your account, and can have up to 63 characters. Valid characters: a-z, 0-9, and - (hyphen).',
        }),
    ),
    HumanLoopArn: z.intersection(
      HumanLoopArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the human loop.' }),
    ),
    FlowDefinitionArn: z.intersection(
      FlowDefinitionArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the flow definition.' }),
    ),
    HumanLoopOutput: z
      .intersection(
        HumanLoopOutputSchema,
        z
          .any()
          .meta({
            description: 'An object that contains information about the output of the human loop.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeHumanLoopResponse' })

export type DescribeHumanLoopResponse = z.infer<typeof DescribeHumanLoopResponseSchema>

export const FailureReasonSchema = z.string().max(1024).meta({ ref: 'FailureReason' })

export type FailureReason = z.infer<typeof FailureReasonSchema>

export const HumanLoopSummarySchema = z
  .object({
    HumanLoopName: z
      .intersection(
        HumanLoopNameSchema,
        z.any().meta({ description: 'The name of the human loop.' }),
      )
      .exactOptional(),
    HumanLoopStatus: z
      .intersection(
        HumanLoopStatusSchema,
        z.any().meta({ description: 'The status of the human loop. ' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When Amazon Augmented AI created the human loop.' }),
      )
      .exactOptional(),
    FailureReason: z
      .intersection(
        FailureReasonSchema,
        z
          .any()
          .meta({
            description:
              'The reason why the human loop failed. A failure reason is returned when the status of the human loop is <code>Failed</code>.',
          }),
      )
      .exactOptional(),
    FlowDefinitionArn: z
      .intersection(
        FlowDefinitionArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the flow definition used to configure the human loop.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information about the human loop.' })
  .meta({ ref: 'HumanLoopSummary' })

export type HumanLoopSummary = z.infer<typeof HumanLoopSummarySchema>

export const HumanLoopSummariesSchema = z
  .array(HumanLoopSummarySchema)
  .meta({ ref: 'HumanLoopSummaries' })

export type HumanLoopSummaries = z.infer<typeof HumanLoopSummariesSchema>

export const NextTokenSchema = z.string().regex(/.*/).max(8192).meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListHumanLoopsResponseSchema = z
  .object({
    HumanLoopSummaries: z.intersection(
      HumanLoopSummariesSchema,
      z
        .any()
        .meta({
          description: 'An array of objects that contain information about the human loops.',
        }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z.any().meta({ description: 'A token to display the next page of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListHumanLoopsResponse' })

export type ListHumanLoopsResponse = z.infer<typeof ListHumanLoopsResponseSchema>

export const StartHumanLoopResponseSchema = z
  .object({
    HumanLoopArn: z
      .intersection(
        HumanLoopArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the human loop.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartHumanLoopResponse' })

export type StartHumanLoopResponse = z.infer<typeof StartHumanLoopResponseSchema>

export const InputContentSchema = z.string().max(3145728).meta({ ref: 'InputContent' })

export type InputContent = z.infer<typeof InputContentSchema>

export const ContentClassifierSchema = z
  .enum(['FreeOfPersonallyIdentifiableInformation', 'FreeOfAdultContent'])
  .meta({ ref: 'ContentClassifier' })

export type ContentClassifier = z.infer<typeof ContentClassifierSchema>

export const ContentClassifiersSchema = z
  .array(ContentClassifierSchema)
  .max(256)
  .meta({ ref: 'ContentClassifiers' })

export type ContentClassifiers = z.infer<typeof ContentClassifiersSchema>

export const ServiceQuotaExceededExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceQuotaExceededException' })

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const StopHumanLoopResponseSchema = z.object({}).meta({ ref: 'StopHumanLoopResponse' })

export type StopHumanLoopResponse = z.infer<typeof StopHumanLoopResponseSchema>

export const DeleteHumanLoopRequestSchema = z.object({}).meta({ ref: 'DeleteHumanLoopRequest' })

export type DeleteHumanLoopRequest = z.infer<typeof DeleteHumanLoopRequestSchema>

export const DescribeHumanLoopRequestSchema = z.object({}).meta({ ref: 'DescribeHumanLoopRequest' })

export type DescribeHumanLoopRequest = z.infer<typeof DescribeHumanLoopRequestSchema>

export const HumanLoopDataAttributesSchema = z
  .object({
    ContentClassifiers: z.intersection(
      ContentClassifiersSchema,
      z
        .any()
        .meta({
          description:
            '<p>Declares that your content is free of personally identifiable information or adult content.</p> <p>Amazon SageMaker can restrict the Amazon Mechanical Turk workers who can view your task based on this information.</p>',
        }),
    ),
  })
  .meta({
    description:
      'Attributes of the data specified by the customer. Use these to describe the data to be labeled.',
  })
  .meta({ ref: 'HumanLoopDataAttributes' })

export type HumanLoopDataAttributes = z.infer<typeof HumanLoopDataAttributesSchema>

export const HumanLoopInputSchema = z
  .object({
    InputContent: z.intersection(
      InputContentSchema,
      z
        .any()
        .meta({
          description:
            'Serialized input from the human loop. The input must be a string representation of a file in JSON format.',
        }),
    ),
  })
  .meta({ description: 'An object containing the human loop input in JSON format.' })
  .meta({ ref: 'HumanLoopInput' })

export type HumanLoopInput = z.infer<typeof HumanLoopInputSchema>

export const SortOrderSchema = z.enum(['Ascending', 'Descending']).meta({ ref: 'SortOrder' })

export type SortOrder = z.infer<typeof SortOrderSchema>

export const MaxResultsSchema = z.int().min(1).max(100).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListHumanLoopsRequestSchema = z.object({}).meta({ ref: 'ListHumanLoopsRequest' })

export type ListHumanLoopsRequest = z.infer<typeof ListHumanLoopsRequestSchema>

export const StartHumanLoopRequestSchema = z
  .object({
    HumanLoopName: z.intersection(
      HumanLoopNameSchema,
      z.any().meta({ description: 'The name of the human loop.' }),
    ),
    FlowDefinitionArn: z.intersection(
      FlowDefinitionArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the flow definition associated with this human loop.',
        }),
    ),
    HumanLoopInput: z.intersection(
      HumanLoopInputSchema,
      z.any().meta({ description: 'An object that contains information about the human loop.' }),
    ),
    DataAttributes: z
      .intersection(
        HumanLoopDataAttributesSchema,
        z
          .any()
          .meta({
            description:
              'Attributes of the specified data. Use <code>DataAttributes</code> to specify if your data is free of personally identifiable information and/or free of adult content.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartHumanLoopRequest' })

export type StartHumanLoopRequest = z.infer<typeof StartHumanLoopRequestSchema>

export const StopHumanLoopRequestSchema = z
  .object({
    HumanLoopName: z.intersection(
      HumanLoopNameSchema,
      z.any().meta({ description: 'The name of the human loop that you want to stop.' }),
    ),
  })
  .meta({ ref: 'StopHumanLoopRequest' })

export type StopHumanLoopRequest = z.infer<typeof StopHumanLoopRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
