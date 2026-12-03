import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DeleteHumanLoopResponseSchema = z.object({})

export type DeleteHumanLoopResponse = z.infer<typeof DeleteHumanLoopResponseSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const HumanLoopStatusSchema = z.enum([
  'InProgress',
  'Failed',
  'Completed',
  'Stopped',
  'Stopping',
])

export type HumanLoopStatus = z.infer<typeof HumanLoopStatusSchema>

export const HumanLoopNameSchema = z
  .string()
  .regex(/^[a-z0-9](-*[a-z0-9])*$/)
  .min(1)
  .max(63)

export type HumanLoopName = z.infer<typeof HumanLoopNameSchema>

export const HumanLoopArnSchema = z
  .string()
  .regex(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:human-loop\/.*/)
  .max(1024)

export type HumanLoopArn = z.infer<typeof HumanLoopArnSchema>

export const FlowDefinitionArnSchema = z
  .string()
  .regex(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/)
  .max(1024)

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

export type HumanLoopOutput = z.infer<typeof HumanLoopOutputSchema>

export const DescribeHumanLoopResponseSchema = z.object({
  CreationTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({ description: 'The creation time when Amazon Augmented AI created the human loop.' }),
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

export type DescribeHumanLoopResponse = z.infer<typeof DescribeHumanLoopResponseSchema>

export const FailureReasonSchema = z.string().max(1024)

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

export type HumanLoopSummary = z.infer<typeof HumanLoopSummarySchema>

export const HumanLoopSummariesSchema = z.array(HumanLoopSummarySchema)

export type HumanLoopSummaries = z.infer<typeof HumanLoopSummariesSchema>

export const NextTokenSchema = z.string().regex(/.*/).max(8192)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListHumanLoopsResponseSchema = z.object({
  HumanLoopSummaries: z.intersection(
    HumanLoopSummariesSchema,
    z
      .any()
      .meta({ description: 'An array of objects that contain information about the human loops.' }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'A token to display the next page of results.' }),
    )
    .exactOptional(),
})

export type ListHumanLoopsResponse = z.infer<typeof ListHumanLoopsResponseSchema>

export const StartHumanLoopResponseSchema = z.object({
  HumanLoopArn: z
    .intersection(
      HumanLoopArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the human loop.' }),
    )
    .exactOptional(),
})

export type StartHumanLoopResponse = z.infer<typeof StartHumanLoopResponseSchema>

export const InputContentSchema = z.string().max(3145728)

export type InputContent = z.infer<typeof InputContentSchema>

export const ContentClassifierSchema = z.enum([
  'FreeOfPersonallyIdentifiableInformation',
  'FreeOfAdultContent',
])

export type ContentClassifier = z.infer<typeof ContentClassifierSchema>

export const ContentClassifiersSchema = z.array(ContentClassifierSchema).max(256)

export type ContentClassifiers = z.infer<typeof ContentClassifiersSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const StopHumanLoopResponseSchema = z.object({})

export type StopHumanLoopResponse = z.infer<typeof StopHumanLoopResponseSchema>

export const DeleteHumanLoopRequestSchema = z.object({})

export type DeleteHumanLoopRequest = z.infer<typeof DeleteHumanLoopRequestSchema>

export const DescribeHumanLoopRequestSchema = z.object({})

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

export type HumanLoopInput = z.infer<typeof HumanLoopInputSchema>

export const SortOrderSchema = z.enum(['Ascending', 'Descending'])

export type SortOrder = z.infer<typeof SortOrderSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListHumanLoopsRequestSchema = z.object({})

export type ListHumanLoopsRequest = z.infer<typeof ListHumanLoopsRequestSchema>

export const StartHumanLoopRequestSchema = z.object({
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

export type StartHumanLoopRequest = z.infer<typeof StartHumanLoopRequestSchema>

export const StopHumanLoopRequestSchema = z.object({
  HumanLoopName: z.intersection(
    HumanLoopNameSchema,
    z.any().meta({ description: 'The name of the human loop that you want to stop.' }),
  ),
})

export type StopHumanLoopRequest = z.infer<typeof StopHumanLoopRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getHumanLoopsHumanLoopNameHandler = defineHandler({
  param: z.object({
    HumanLoopName: z
      .string()
      .regex(/^[a-z0-9](-*[a-z0-9])*$/)
      .min(1)
      .max(63),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeHumanLoopResponseSchema,
})

export const deleteHumanLoopsHumanLoopNameHandler = defineHandler({
  param: z.object({
    HumanLoopName: z
      .string()
      .regex(/^[a-z0-9](-*[a-z0-9])*$/)
      .min(1)
      .max(63),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteHumanLoopResponseSchema,
})

export const postHumanLoopsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    HumanLoopName: z
      .string()
      .regex(/^[a-z0-9](-*[a-z0-9])*$/)
      .min(1)
      .max(63)
      .meta({ description: 'The name of the human loop.' }),
    FlowDefinitionArn: z
      .string()
      .regex(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/)
      .max(1024)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the flow definition associated with this human loop.',
      }),
    HumanLoopInput: z
      .object({
        InputContent: z
          .intersection(
            InputContentSchema,
            z
              .any()
              .meta({
                description:
                  'Serialized input from the human loop. The input must be a string representation of a file in JSON format.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'An object containing the human loop input in JSON format.' }),
    DataAttributes: z
      .object({
        ContentClassifiers: z
          .intersection(
            ContentClassifiersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Declares that your content is free of personally identifiable information or adult content.</p> <p>Amazon SageMaker can restrict the Amazon Mechanical Turk workers who can view your task based on this information.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Attributes of the data specified by the customer. Use these to describe the data to be labeled.',
      })
      .exactOptional(),
  }),
  response: StartHumanLoopResponseSchema,
})

export const postHumanLoopsStopHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    HumanLoopName: z
      .string()
      .regex(/^[a-z0-9](-*[a-z0-9])*$/)
      .min(1)
      .max(63)
      .meta({ description: 'The name of the human loop that you want to stop.' }),
  }),
  response: StopHumanLoopResponseSchema,
})

export const getHumanLoopsFlowDefinitionArnHandler = defineHandler({
  query: z.object({
    CreationTimeAfter: z.iso.datetime({ offset: true }).exactOptional(),
    CreationTimeBefore: z.iso.datetime({ offset: true }).exactOptional(),
    FlowDefinitionArn: z
      .string()
      .regex(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/)
      .max(1024),
    SortOrder: z.enum(['Ascending', 'Descending']).exactOptional(),
    NextToken: z.string().regex(/.*/).max(8192).exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListHumanLoopsResponseSchema,
})
