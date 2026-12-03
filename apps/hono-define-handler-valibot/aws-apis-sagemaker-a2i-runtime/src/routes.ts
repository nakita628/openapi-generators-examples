import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DeleteHumanLoopResponseSchema = v.partial(v.object({}))

export type DeleteHumanLoopResponse = v.InferOutput<typeof DeleteHumanLoopResponseSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const HumanLoopStatusSchema = v.picklist([
  'InProgress',
  'Failed',
  'Completed',
  'Stopped',
  'Stopping',
])

export type HumanLoopStatus = v.InferOutput<typeof HumanLoopStatusSchema>

export const HumanLoopNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9](-*[a-z0-9])*$/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type HumanLoopName = v.InferOutput<typeof HumanLoopNameSchema>

export const HumanLoopArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:human-loop\/.*/),
  v.maxCodePoints(1024),
)

export type HumanLoopArn = v.InferOutput<typeof HumanLoopArnSchema>

export const FlowDefinitionArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/),
  v.maxCodePoints(1024),
)

export type FlowDefinitionArn = v.InferOutput<typeof FlowDefinitionArnSchema>

export const HumanLoopOutputSchema = v.pipe(
  v.object({
    OutputS3Uri: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The location of the Amazon S3 object where Amazon Augmented AI stores your human loop output.',
        ),
      ),
    ]),
  }),
  v.description('Information about where the human output will be stored.'),
)

export type HumanLoopOutput = v.InferOutput<typeof HumanLoopOutputSchema>

export const DescribeHumanLoopResponseSchema = v.object({
  CreationTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description('The creation time when Amazon Augmented AI created the human loop.'),
    ),
  ]),
  FailureReason: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The reason why a human loop failed. The failure reason is returned when the status of the human loop is <code>Failed</code>.',
        ),
      ),
    ]),
  ),
  FailureCode: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A failure code that identifies the type of failure.</p> <p>Possible values: <code>ValidationError</code>, <code>Expired</code>, <code>InternalError</code> </p>',
        ),
      ),
    ]),
  ),
  HumanLoopStatus: v.intersect([
    HumanLoopStatusSchema,
    v.pipe(v.any(), v.description('The status of the human loop. ')),
  ]),
  HumanLoopName: v.intersect([
    HumanLoopNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the human loop. The name must be lowercase, unique within the Region in your account, and can have up to 63 characters. Valid characters: a-z, 0-9, and - (hyphen).',
      ),
    ),
  ]),
  HumanLoopArn: v.intersect([
    HumanLoopArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the human loop.')),
  ]),
  FlowDefinitionArn: v.intersect([
    FlowDefinitionArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the flow definition.')),
  ]),
  HumanLoopOutput: v.optional(
    v.intersect([
      HumanLoopOutputSchema,
      v.pipe(
        v.any(),
        v.description('An object that contains information about the output of the human loop.'),
      ),
    ]),
  ),
})

export type DescribeHumanLoopResponse = v.InferOutput<typeof DescribeHumanLoopResponseSchema>

export const FailureReasonSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type FailureReason = v.InferOutput<typeof FailureReasonSchema>

export const HumanLoopSummarySchema = v.pipe(
  v.partial(
    v.object({
      HumanLoopName: v.intersect([
        HumanLoopNameSchema,
        v.pipe(v.any(), v.description('The name of the human loop.')),
      ]),
      HumanLoopStatus: v.intersect([
        HumanLoopStatusSchema,
        v.pipe(v.any(), v.description('The status of the human loop. ')),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When Amazon Augmented AI created the human loop.')),
      ]),
      FailureReason: v.intersect([
        FailureReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reason why the human loop failed. A failure reason is returned when the status of the human loop is <code>Failed</code>.',
          ),
        ),
      ]),
      FlowDefinitionArn: v.intersect([
        FlowDefinitionArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the flow definition used to configure the human loop.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Summary information about the human loop.'),
)

export type HumanLoopSummary = v.InferOutput<typeof HumanLoopSummarySchema>

export const HumanLoopSummariesSchema = v.array(HumanLoopSummarySchema)

export type HumanLoopSummaries = v.InferOutput<typeof HumanLoopSummariesSchema>

export const NextTokenSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(8192))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListHumanLoopsResponseSchema = v.object({
  HumanLoopSummaries: v.intersect([
    HumanLoopSummariesSchema,
    v.pipe(
      v.any(),
      v.description('An array of objects that contain information about the human loops.'),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('A token to display the next page of results.')),
    ]),
  ),
})

export type ListHumanLoopsResponse = v.InferOutput<typeof ListHumanLoopsResponseSchema>

export const StartHumanLoopResponseSchema = v.partial(
  v.object({
    HumanLoopArn: v.intersect([
      HumanLoopArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the human loop.')),
    ]),
  }),
)

export type StartHumanLoopResponse = v.InferOutput<typeof StartHumanLoopResponseSchema>

export const InputContentSchema = v.pipe(v.string(), v.maxCodePoints(3145728))

export type InputContent = v.InferOutput<typeof InputContentSchema>

export const ContentClassifierSchema = v.picklist([
  'FreeOfPersonallyIdentifiableInformation',
  'FreeOfAdultContent',
])

export type ContentClassifier = v.InferOutput<typeof ContentClassifierSchema>

export const ContentClassifiersSchema = v.pipe(v.array(ContentClassifierSchema), v.maxLength(256))

export type ContentClassifiers = v.InferOutput<typeof ContentClassifiersSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const StopHumanLoopResponseSchema = v.partial(v.object({}))

export type StopHumanLoopResponse = v.InferOutput<typeof StopHumanLoopResponseSchema>

export const DeleteHumanLoopRequestSchema = v.partial(v.object({}))

export type DeleteHumanLoopRequest = v.InferOutput<typeof DeleteHumanLoopRequestSchema>

export const DescribeHumanLoopRequestSchema = v.partial(v.object({}))

export type DescribeHumanLoopRequest = v.InferOutput<typeof DescribeHumanLoopRequestSchema>

export const HumanLoopDataAttributesSchema = v.pipe(
  v.object({
    ContentClassifiers: v.intersect([
      ContentClassifiersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Declares that your content is free of personally identifiable information or adult content.</p> <p>Amazon SageMaker can restrict the Amazon Mechanical Turk workers who can view your task based on this information.</p>',
        ),
      ),
    ]),
  }),
  v.description(
    'Attributes of the data specified by the customer. Use these to describe the data to be labeled.',
  ),
)

export type HumanLoopDataAttributes = v.InferOutput<typeof HumanLoopDataAttributesSchema>

export const HumanLoopInputSchema = v.pipe(
  v.object({
    InputContent: v.intersect([
      InputContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'Serialized input from the human loop. The input must be a string representation of a file in JSON format.',
        ),
      ),
    ]),
  }),
  v.description('An object containing the human loop input in JSON format.'),
)

export type HumanLoopInput = v.InferOutput<typeof HumanLoopInputSchema>

export const SortOrderSchema = v.picklist(['Ascending', 'Descending'])

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListHumanLoopsRequestSchema = v.partial(v.object({}))

export type ListHumanLoopsRequest = v.InferOutput<typeof ListHumanLoopsRequestSchema>

export const StartHumanLoopRequestSchema = v.object({
  HumanLoopName: v.intersect([
    HumanLoopNameSchema,
    v.pipe(v.any(), v.description('The name of the human loop.')),
  ]),
  FlowDefinitionArn: v.intersect([
    FlowDefinitionArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the flow definition associated with this human loop.',
      ),
    ),
  ]),
  HumanLoopInput: v.intersect([
    HumanLoopInputSchema,
    v.pipe(v.any(), v.description('An object that contains information about the human loop.')),
  ]),
  DataAttributes: v.optional(
    v.intersect([
      HumanLoopDataAttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Attributes of the specified data. Use <code>DataAttributes</code> to specify if your data is free of personally identifiable information and/or free of adult content.',
        ),
      ),
    ]),
  ),
})

export type StartHumanLoopRequest = v.InferOutput<typeof StartHumanLoopRequestSchema>

export const StopHumanLoopRequestSchema = v.object({
  HumanLoopName: v.intersect([
    HumanLoopNameSchema,
    v.pipe(v.any(), v.description('The name of the human loop that you want to stop.')),
  ]),
})

export type StopHumanLoopRequest = v.InferOutput<typeof StopHumanLoopRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getHumanLoopsHumanLoopNameHandler = defineHandler({
  param: v.object({
    HumanLoopName: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9](-*[a-z0-9])*$/),
      v.minCodePoints(1),
      v.maxCodePoints(63),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeHumanLoopResponseSchema,
})

export const deleteHumanLoopsHumanLoopNameHandler = defineHandler({
  param: v.object({
    HumanLoopName: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9](-*[a-z0-9])*$/),
      v.minCodePoints(1),
      v.maxCodePoints(63),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteHumanLoopResponseSchema,
})

export const postHumanLoopsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    HumanLoopName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9](-*[a-z0-9])*$/),
        v.minCodePoints(1),
        v.maxCodePoints(63),
      ),
      v.description('The name of the human loop.'),
    ),
    FlowDefinitionArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/),
        v.maxCodePoints(1024),
      ),
      v.description(
        'The Amazon Resource Name (ARN) of the flow definition associated with this human loop.',
      ),
    ),
    HumanLoopInput: v.pipe(
      v.partial(
        v.object({
          InputContent: v.intersect([
            InputContentSchema,
            v.pipe(
              v.any(),
              v.description(
                'Serialized input from the human loop. The input must be a string representation of a file in JSON format.',
              ),
            ),
          ]),
        }),
      ),
      v.description('An object containing the human loop input in JSON format.'),
    ),
    DataAttributes: v.optional(
      v.pipe(
        v.partial(
          v.object({
            ContentClassifiers: v.intersect([
              ContentClassifiersSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Declares that your content is free of personally identifiable information or adult content.</p> <p>Amazon SageMaker can restrict the Amazon Mechanical Turk workers who can view your task based on this information.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Attributes of the data specified by the customer. Use these to describe the data to be labeled.',
        ),
      ),
    ),
  }),
  response: StartHumanLoopResponseSchema,
})

export const postHumanLoopsStopHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    HumanLoopName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9](-*[a-z0-9])*$/),
        v.minCodePoints(1),
        v.maxCodePoints(63),
      ),
      v.description('The name of the human loop that you want to stop.'),
    ),
  }),
  response: StopHumanLoopResponseSchema,
})

export const getHumanLoopsFlowDefinitionArnHandler = defineHandler({
  query: v.object({
    CreationTimeAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    CreationTimeBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    FlowDefinitionArn: v.pipe(
      v.string(),
      v.regex(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/),
      v.maxCodePoints(1024),
    ),
    SortOrder: v.optional(v.picklist(['Ascending', 'Descending'])),
    NextToken: v.optional(v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(8192))),
    MaxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListHumanLoopsResponseSchema,
})
