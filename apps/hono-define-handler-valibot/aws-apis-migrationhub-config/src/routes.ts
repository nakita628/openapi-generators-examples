import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ControlIdSchema = v.pipe(
  v.string(),
  v.regex(/^hrc-[a-z0-9]{12}$/),
  v.minCodePoints(1),
  v.maxCodePoints(50),
)

export type ControlId = v.InferOutput<typeof ControlIdSchema>

export const HomeRegionSchema = v.pipe(
  v.string(),
  v.regex(/^([a-z]+)-([a-z]+)-([0-9]+)$/),
  v.minCodePoints(1),
  v.maxCodePoints(50),
)

export type HomeRegion = v.InferOutput<typeof HomeRegionSchema>

export const TargetTypeSchema = v.literal('ACCOUNT')

export type TargetType = v.InferOutput<typeof TargetTypeSchema>

export const TargetIdSchema = v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12))

export type TargetId = v.InferOutput<typeof TargetIdSchema>

export const TargetSchema = v.pipe(
  v.object({
    Type: v.intersect([
      TargetTypeSchema,
      v.pipe(v.any(), v.description('The target type is always an <code>ACCOUNT</code>.')),
    ]),
    Id: v.optional(
      v.intersect([
        TargetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>TargetID</code> is a 12-character identifier of the <code>ACCOUNT</code> for which the control was created. (This must be the current account.) ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The target parameter specifies the identifier to which the home region is applied, which is always an <code>ACCOUNT</code>. It applies the home region to the current <code>ACCOUNT</code>.',
  ),
)

export type Target = v.InferOutput<typeof TargetSchema>

export const RequestedTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type RequestedTime = v.InferOutput<typeof RequestedTimeSchema>

export const HomeRegionControlSchema = v.pipe(
  v.partial(
    v.object({
      ControlId: v.intersect([
        ControlIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier that\'s generated for each home region control. It\'s always a string that begins with "hrc-" followed by 12 lowercase letters and numbers.',
          ),
        ),
      ]),
      HomeRegion: v.intersect([
        HomeRegionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS Region that\'s been set as home region. For example, "us-west-2" or "eu-central-1" are valid home regions.',
          ),
        ),
      ]),
      Target: v.intersect([
        TargetSchema,
        v.pipe(
          v.any(),
          v.description(
            'The target parameter specifies the identifier to which the home region is applied, which is always an <code>ACCOUNT</code>. It applies the home region to the current <code>ACCOUNT</code>.',
          ),
        ),
      ]),
      RequestedTime: v.intersect([
        RequestedTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A timestamp representing the time when the customer called <code>CreateHomeregionControl</code> and set the home region for the account.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A home region control is an object that specifies the home region for an account, with some additional information. It contains a target (always of type <code>ACCOUNT</code>), an ID, and a time at which the home region was set.',
  ),
)

export type HomeRegionControl = v.InferOutput<typeof HomeRegionControlSchema>

export const CreateHomeRegionControlResultSchema = v.partial(
  v.object({
    HomeRegionControl: v.intersect([
      HomeRegionControlSchema,
      v.pipe(
        v.any(),
        v.description(
          "This object is the <code>HomeRegionControl</code> object that's returned by a successful call to <code>CreateHomeRegionControl</code>.",
        ),
      ),
    ]),
  }),
)

export type CreateHomeRegionControlResult = v.InferOutput<
  typeof CreateHomeRegionControlResultSchema
>

export const DryRunSchema = v.boolean()

export type DryRun = v.InferOutput<typeof DryRunSchema>

export const CreateHomeRegionControlRequestSchema = v.object({
  HomeRegion: v.intersect([
    HomeRegionSchema,
    v.pipe(v.any(), v.description('The name of the home region of the calling account.')),
  ]),
  Target: v.intersect([
    TargetSchema,
    v.pipe(
      v.any(),
      v.description(
        'The account for which this command sets up a home region control. The <code>Target</code> is always of type <code>ACCOUNT</code>.',
      ),
    ),
  ]),
  DryRun: v.optional(
    v.intersect([
      DryRunSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional Boolean flag to indicate whether any effect should take place. It tests whether the caller has permission to make the call.',
        ),
      ),
    ]),
  ),
})

export type CreateHomeRegionControlRequest = v.InferOutput<
  typeof CreateHomeRegionControlRequestSchema
>

export const InternalServerErrorSchema = v.any()

export type InternalServerError = v.InferOutput<typeof InternalServerErrorSchema>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const DryRunOperationSchema = v.any()

export type DryRunOperation = v.InferOutput<typeof DryRunOperationSchema>

export const InvalidInputExceptionSchema = v.any()

export type InvalidInputException = v.InferOutput<typeof InvalidInputExceptionSchema>

export const HomeRegionControlsSchema = v.pipe(v.array(HomeRegionControlSchema), v.maxLength(100))

export type HomeRegionControls = v.InferOutput<typeof HomeRegionControlsSchema>

export const TokenSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/),
  v.minCodePoints(0),
  v.maxCodePoints(2048),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const DescribeHomeRegionControlsResultSchema = v.partial(
  v.object({
    HomeRegionControls: v.intersect([
      HomeRegionControlsSchema,
      v.pipe(
        v.any(),
        v.description('An array that contains your <code>HomeRegionControl</code> objects.'),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If a <code>NextToken</code> was returned by a previous call, more results are available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeHomeRegionControlsResult = v.InferOutput<
  typeof DescribeHomeRegionControlsResultSchema
>

export const DescribeHomeRegionControlsMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type DescribeHomeRegionControlsMaxResults = v.InferOutput<
  typeof DescribeHomeRegionControlsMaxResultsSchema
>

export const DescribeHomeRegionControlsRequestSchema = v.partial(
  v.object({
    ControlId: v.intersect([
      ControlIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>ControlID</code> is a unique identifier string of your <code>HomeRegionControl</code> object.',
        ),
      ),
    ]),
    HomeRegion: v.intersect([
      HomeRegionSchema,
      v.pipe(v.any(), v.description("The name of the home region you'd like to view.")),
    ]),
    Target: v.intersect([
      TargetSchema,
      v.pipe(
        v.any(),
        v.description(
          'The target parameter specifies the identifier to which the home region is applied, which is always of type <code>ACCOUNT</code>. It applies the home region to the current <code>ACCOUNT</code>.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      DescribeHomeRegionControlsMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of filtering results to display per page. '),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If a <code>NextToken</code> was returned by a previous call, more results are available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeHomeRegionControlsRequest = v.InferOutput<
  typeof DescribeHomeRegionControlsRequestSchema
>

export const GetHomeRegionResultSchema = v.partial(
  v.object({
    HomeRegion: v.intersect([
      HomeRegionSchema,
      v.pipe(v.any(), v.description('The name of the home region of the calling account.')),
    ]),
  }),
)

export type GetHomeRegionResult = v.InferOutput<typeof GetHomeRegionResultSchema>

export const GetHomeRegionRequestSchema = v.partial(v.object({}))

export type GetHomeRegionRequest = v.InferOutput<typeof GetHomeRegionRequestSchema>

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

export const postXAmzTargetAWSMigrationHubMultiAccountServiceCreateHomeRegionControlHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSMigrationHubMultiAccountService.CreateHomeRegionControl'),
    }),
    json: CreateHomeRegionControlRequestSchema,
    response: CreateHomeRegionControlResultSchema,
  })

export const postXAmzTargetAWSMigrationHubMultiAccountServiceDescribeHomeRegionControlsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSMigrationHubMultiAccountService.DescribeHomeRegionControls'),
    }),
    json: DescribeHomeRegionControlsRequestSchema,
    response: DescribeHomeRegionControlsResultSchema,
  })

export const postXAmzTargetAWSMigrationHubMultiAccountServiceGetHomeRegionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSMigrationHubMultiAccountService.GetHomeRegion'),
  }),
  json: GetHomeRegionRequestSchema,
  response: GetHomeRegionResultSchema,
})
