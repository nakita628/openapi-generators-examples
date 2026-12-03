import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DeleteHumanLoopResponseSchema = type({})

export type DeleteHumanLoopResponse = typeof DeleteHumanLoopResponseSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const HumanLoopStatusSchema = type(
  "'InProgress' | 'Failed' | 'Completed' | 'Stopped' | 'Stopping'",
)

export type HumanLoopStatus = typeof HumanLoopStatusSchema.infer

export const HumanLoopNameSchema = type('string')
  .and(/^[a-z0-9](-*[a-z0-9])*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type HumanLoopName = typeof HumanLoopNameSchema.infer

export const HumanLoopArnSchema = type('string')
  .and(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:human-loop\/.*/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type HumanLoopArn = typeof HumanLoopArnSchema.infer

export const FlowDefinitionArnSchema = type('string')
  .and(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type FlowDefinitionArn = typeof FlowDefinitionArnSchema.infer

export const HumanLoopOutputSchema = type({
  OutputS3Uri: type(StringSchema).and(
    type('unknown').describe(
      'The location of the Amazon S3 object where Amazon Augmented AI stores your human loop output.',
    ),
  ),
}).describe('Information about where the human output will be stored.')

export type HumanLoopOutput = typeof HumanLoopOutputSchema.infer

export const DescribeHumanLoopResponseSchema = type({
  CreationTime: type(TimestampSchema).and(
    type('unknown').describe('The creation time when Amazon Augmented AI created the human loop.'),
  ),
  'FailureReason?': type(StringSchema).and(
    type('unknown').describe(
      'The reason why a human loop failed. The failure reason is returned when the status of the human loop is <code>Failed</code>.',
    ),
  ),
  'FailureCode?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A failure code that identifies the type of failure.</p> <p>Possible values: <code>ValidationError</code>, <code>Expired</code>, <code>InternalError</code> </p>',
    ),
  ),
  HumanLoopStatus: type(HumanLoopStatusSchema).and(
    type('unknown').describe('The status of the human loop. '),
  ),
  HumanLoopName: type(HumanLoopNameSchema).and(
    type('unknown').describe(
      'The name of the human loop. The name must be lowercase, unique within the Region in your account, and can have up to 63 characters. Valid characters: a-z, 0-9, and - (hyphen).',
    ),
  ),
  HumanLoopArn: type(HumanLoopArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the human loop.'),
  ),
  FlowDefinitionArn: type(FlowDefinitionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the flow definition.'),
  ),
  'HumanLoopOutput?': type(HumanLoopOutputSchema).and(
    type('unknown').describe(
      'An object that contains information about the output of the human loop.',
    ),
  ),
})

export type DescribeHumanLoopResponse = typeof DescribeHumanLoopResponseSchema.infer

export const FailureReasonSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type FailureReason = typeof FailureReasonSchema.infer

export const HumanLoopSummarySchema = type({
  'HumanLoopName?': type(HumanLoopNameSchema).and(
    type('unknown').describe('The name of the human loop.'),
  ),
  'HumanLoopStatus?': type(HumanLoopStatusSchema).and(
    type('unknown').describe('The status of the human loop. '),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When Amazon Augmented AI created the human loop.'),
  ),
  'FailureReason?': type(FailureReasonSchema).and(
    type('unknown').describe(
      'The reason why the human loop failed. A failure reason is returned when the status of the human loop is <code>Failed</code>.',
    ),
  ),
  'FlowDefinitionArn?': type(FlowDefinitionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the flow definition used to configure the human loop.',
    ),
  ),
}).describe('Summary information about the human loop.')

export type HumanLoopSummary = typeof HumanLoopSummarySchema.infer

export const HumanLoopSummariesSchema = type(HumanLoopSummarySchema).array()

export type HumanLoopSummaries = typeof HumanLoopSummariesSchema.infer

export const NextTokenSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListHumanLoopsResponseSchema = type({
  HumanLoopSummaries: type(HumanLoopSummariesSchema).and(
    type('unknown').describe('An array of objects that contain information about the human loops.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A token to display the next page of results.'),
  ),
})

export type ListHumanLoopsResponse = typeof ListHumanLoopsResponseSchema.infer

export const StartHumanLoopResponseSchema = type({
  'HumanLoopArn?': type(HumanLoopArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the human loop.'),
  ),
})

export type StartHumanLoopResponse = typeof StartHumanLoopResponseSchema.infer

export const InputContentSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 3145728 || ctx.mustBe('at most 3145728 characters'),
)

export type InputContent = typeof InputContentSchema.infer

export const ContentClassifierSchema = type(
  "'FreeOfPersonallyIdentifiableInformation' | 'FreeOfAdultContent'",
)

export type ContentClassifier = typeof ContentClassifierSchema.infer

export const ContentClassifiersSchema = type(type(ContentClassifierSchema).array()).and(
  type('unknown[] <= 256'),
)

export type ContentClassifiers = typeof ContentClassifiersSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const StopHumanLoopResponseSchema = type({})

export type StopHumanLoopResponse = typeof StopHumanLoopResponseSchema.infer

export const DeleteHumanLoopRequestSchema = type({})

export type DeleteHumanLoopRequest = typeof DeleteHumanLoopRequestSchema.infer

export const DescribeHumanLoopRequestSchema = type({})

export type DescribeHumanLoopRequest = typeof DescribeHumanLoopRequestSchema.infer

export const HumanLoopDataAttributesSchema = type({
  ContentClassifiers: type(ContentClassifiersSchema).and(
    type('unknown').describe(
      '<p>Declares that your content is free of personally identifiable information or adult content.</p> <p>Amazon SageMaker can restrict the Amazon Mechanical Turk workers who can view your task based on this information.</p>',
    ),
  ),
}).describe(
  'Attributes of the data specified by the customer. Use these to describe the data to be labeled.',
)

export type HumanLoopDataAttributes = typeof HumanLoopDataAttributesSchema.infer

export const HumanLoopInputSchema = type({
  InputContent: type(InputContentSchema).and(
    type('unknown').describe(
      'Serialized input from the human loop. The input must be a string representation of a file in JSON format.',
    ),
  ),
}).describe('An object containing the human loop input in JSON format.')

export type HumanLoopInput = typeof HumanLoopInputSchema.infer

export const SortOrderSchema = type("'Ascending' | 'Descending'")

export type SortOrder = typeof SortOrderSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListHumanLoopsRequestSchema = type({})

export type ListHumanLoopsRequest = typeof ListHumanLoopsRequestSchema.infer

export const StartHumanLoopRequestSchema = type({
  HumanLoopName: type(HumanLoopNameSchema).and(
    type('unknown').describe('The name of the human loop.'),
  ),
  FlowDefinitionArn: type(FlowDefinitionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the flow definition associated with this human loop.',
    ),
  ),
  HumanLoopInput: type(HumanLoopInputSchema).and(
    type('unknown').describe('An object that contains information about the human loop.'),
  ),
  'DataAttributes?': type(HumanLoopDataAttributesSchema).and(
    type('unknown').describe(
      'Attributes of the specified data. Use <code>DataAttributes</code> to specify if your data is free of personally identifiable information and/or free of adult content.',
    ),
  ),
})

export type StartHumanLoopRequest = typeof StartHumanLoopRequestSchema.infer

export const StopHumanLoopRequestSchema = type({
  HumanLoopName: type(HumanLoopNameSchema).and(
    type('unknown').describe('The name of the human loop that you want to stop.'),
  ),
})

export type StopHumanLoopRequest = typeof StopHumanLoopRequestSchema.infer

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

export const getHumanLoopsHumanLoopNameHandler = defineHandler({
  param: {
    '~standard': type({
      HumanLoopName: type('string')
        .and(/^[a-z0-9](-*[a-z0-9])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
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
  response: { '~standard': DescribeHumanLoopResponseSchema['~standard'] },
})

export const deleteHumanLoopsHumanLoopNameHandler = defineHandler({
  param: {
    '~standard': type({
      HumanLoopName: type('string')
        .and(/^[a-z0-9](-*[a-z0-9])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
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
  response: { '~standard': DeleteHumanLoopResponseSchema['~standard'] },
})

export const postHumanLoopsHandler = defineHandler({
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
      HumanLoopName: type('string')
        .and(/^[a-z0-9](-*[a-z0-9])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The name of the human loop.'),
      FlowDefinitionArn: type('string')
        .and(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the flow definition associated with this human loop.',
        ),
      HumanLoopInput: type({
        'InputContent?': type(InputContentSchema).and(
          type('unknown').describe(
            'Serialized input from the human loop. The input must be a string representation of a file in JSON format.',
          ),
        ),
      }).describe('An object containing the human loop input in JSON format.'),
      'DataAttributes?': type({
        'ContentClassifiers?': type(ContentClassifiersSchema).and(
          type('unknown').describe(
            '<p>Declares that your content is free of personally identifiable information or adult content.</p> <p>Amazon SageMaker can restrict the Amazon Mechanical Turk workers who can view your task based on this information.</p>',
          ),
        ),
      }).describe(
        'Attributes of the data specified by the customer. Use these to describe the data to be labeled.',
      ),
    })['~standard'],
  },
  response: { '~standard': StartHumanLoopResponseSchema['~standard'] },
})

export const postHumanLoopsStopHandler = defineHandler({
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
      HumanLoopName: type('string')
        .and(/^[a-z0-9](-*[a-z0-9])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The name of the human loop that you want to stop.'),
    })['~standard'],
  },
  response: { '~standard': StopHumanLoopResponseSchema['~standard'] },
})

export const getHumanLoopsFlowDefinitionArnHandler = defineHandler({
  query: {
    '~standard': type({
      'CreationTimeAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'CreationTimeBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      FlowDefinitionArn: type('string')
        .and(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'SortOrder?': "'Ascending' | 'Descending'",
      'NextToken?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters')),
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
  response: { '~standard': ListHumanLoopsResponseSchema['~standard'] },
})
