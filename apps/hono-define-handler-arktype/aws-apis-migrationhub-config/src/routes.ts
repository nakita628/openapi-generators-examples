import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ControlIdSchema = type('string')
  .and(/^hrc-[a-z0-9]{12}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type ControlId = typeof ControlIdSchema.infer

export const HomeRegionSchema = type('string')
  .and(/^([a-z]+)-([a-z]+)-([0-9]+)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type HomeRegion = typeof HomeRegionSchema.infer

export const TargetTypeSchema = type("'ACCOUNT'")

export type TargetType = typeof TargetTypeSchema.infer

export const TargetIdSchema = type('string')
  .and(/^\d{12}$/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type TargetId = typeof TargetIdSchema.infer

export const TargetSchema = type({
  Type: type(TargetTypeSchema).and(
    type('unknown').describe('The target type is always an <code>ACCOUNT</code>.'),
  ),
  'Id?': type(TargetIdSchema).and(
    type('unknown').describe(
      'The <code>TargetID</code> is a 12-character identifier of the <code>ACCOUNT</code> for which the control was created. (This must be the current account.) ',
    ),
  ),
}).describe(
  'The target parameter specifies the identifier to which the home region is applied, which is always an <code>ACCOUNT</code>. It applies the home region to the current <code>ACCOUNT</code>.',
)

export type Target = typeof TargetSchema.infer

export const RequestedTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type RequestedTime = typeof RequestedTimeSchema.infer

export const HomeRegionControlSchema = type({
  'ControlId?': type(ControlIdSchema).and(
    type('unknown').describe(
      'A unique identifier that\'s generated for each home region control. It\'s always a string that begins with "hrc-" followed by 12 lowercase letters and numbers.',
    ),
  ),
  'HomeRegion?': type(HomeRegionSchema).and(
    type('unknown').describe(
      'The AWS Region that\'s been set as home region. For example, "us-west-2" or "eu-central-1" are valid home regions.',
    ),
  ),
  'Target?': type(TargetSchema).and(
    type('unknown').describe(
      'The target parameter specifies the identifier to which the home region is applied, which is always an <code>ACCOUNT</code>. It applies the home region to the current <code>ACCOUNT</code>.',
    ),
  ),
  'RequestedTime?': type(RequestedTimeSchema).and(
    type('unknown').describe(
      'A timestamp representing the time when the customer called <code>CreateHomeregionControl</code> and set the home region for the account.',
    ),
  ),
}).describe(
  'A home region control is an object that specifies the home region for an account, with some additional information. It contains a target (always of type <code>ACCOUNT</code>), an ID, and a time at which the home region was set.',
)

export type HomeRegionControl = typeof HomeRegionControlSchema.infer

export const CreateHomeRegionControlResultSchema = type({
  'HomeRegionControl?': type(HomeRegionControlSchema).and(
    type('unknown').describe(
      "This object is the <code>HomeRegionControl</code> object that's returned by a successful call to <code>CreateHomeRegionControl</code>.",
    ),
  ),
})

export type CreateHomeRegionControlResult = typeof CreateHomeRegionControlResultSchema.infer

export const DryRunSchema = type('boolean')

export type DryRun = typeof DryRunSchema.infer

export const CreateHomeRegionControlRequestSchema = type({
  HomeRegion: type(HomeRegionSchema).and(
    type('unknown').describe('The name of the home region of the calling account.'),
  ),
  Target: type(TargetSchema).and(
    type('unknown').describe(
      'The account for which this command sets up a home region control. The <code>Target</code> is always of type <code>ACCOUNT</code>.',
    ),
  ),
  'DryRun?': type(DryRunSchema).and(
    type('unknown').describe(
      'Optional Boolean flag to indicate whether any effect should take place. It tests whether the caller has permission to make the call.',
    ),
  ),
})

export type CreateHomeRegionControlRequest = typeof CreateHomeRegionControlRequestSchema.infer

export const InternalServerErrorSchema = type('unknown')

export type InternalServerError = typeof InternalServerErrorSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const DryRunOperationSchema = type('unknown')

export type DryRunOperation = typeof DryRunOperationSchema.infer

export const InvalidInputExceptionSchema = type('unknown')

export type InvalidInputException = typeof InvalidInputExceptionSchema.infer

export const HomeRegionControlsSchema = type(type(HomeRegionControlSchema).array()).and(
  type('unknown[] <= 100'),
)

export type HomeRegionControls = typeof HomeRegionControlsSchema.infer

export const TokenSchema = type('string')
  .and(/^[a-zA-Z0-9\/\+\=]{0,2048}$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Token = typeof TokenSchema.infer

export const DescribeHomeRegionControlsResultSchema = type({
  'HomeRegionControls?': type(HomeRegionControlsSchema).and(
    type('unknown').describe('An array that contains your <code>HomeRegionControl</code> objects.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'If a <code>NextToken</code> was returned by a previous call, more results are available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
    ),
  ),
})

export type DescribeHomeRegionControlsResult = typeof DescribeHomeRegionControlsResultSchema.infer

export const DescribeHomeRegionControlsMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type DescribeHomeRegionControlsMaxResults =
  typeof DescribeHomeRegionControlsMaxResultsSchema.infer

export const DescribeHomeRegionControlsRequestSchema = type({
  'ControlId?': type(ControlIdSchema).and(
    type('unknown').describe(
      'The <code>ControlID</code> is a unique identifier string of your <code>HomeRegionControl</code> object.',
    ),
  ),
  'HomeRegion?': type(HomeRegionSchema).and(
    type('unknown').describe("The name of the home region you'd like to view."),
  ),
  'Target?': type(TargetSchema).and(
    type('unknown').describe(
      'The target parameter specifies the identifier to which the home region is applied, which is always of type <code>ACCOUNT</code>. It applies the home region to the current <code>ACCOUNT</code>.',
    ),
  ),
  'MaxResults?': type(DescribeHomeRegionControlsMaxResultsSchema).and(
    type('unknown').describe('The maximum number of filtering results to display per page. '),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'If a <code>NextToken</code> was returned by a previous call, more results are available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
    ),
  ),
})

export type DescribeHomeRegionControlsRequest = typeof DescribeHomeRegionControlsRequestSchema.infer

export const GetHomeRegionResultSchema = type({
  'HomeRegion?': type(HomeRegionSchema).and(
    type('unknown').describe('The name of the home region of the calling account.'),
  ),
})

export type GetHomeRegionResult = typeof GetHomeRegionResultSchema.infer

export const GetHomeRegionRequestSchema = type({})

export type GetHomeRegionRequest = typeof GetHomeRegionRequestSchema.infer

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

export const postXAmzTargetAWSMigrationHubMultiAccountServiceCreateHomeRegionControlHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSMigrationHubMultiAccountService.CreateHomeRegionControl'",
      })['~standard'],
    },
    json: { '~standard': CreateHomeRegionControlRequestSchema['~standard'] },
    response: { '~standard': CreateHomeRegionControlResultSchema['~standard'] },
  })

export const postXAmzTargetAWSMigrationHubMultiAccountServiceDescribeHomeRegionControlsHandler =
  defineHandler({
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
        'x-amz-target': "'AWSMigrationHubMultiAccountService.DescribeHomeRegionControls'",
      })['~standard'],
    },
    json: { '~standard': DescribeHomeRegionControlsRequestSchema['~standard'] },
    response: { '~standard': DescribeHomeRegionControlsResultSchema['~standard'] },
  })

export const postXAmzTargetAWSMigrationHubMultiAccountServiceGetHomeRegionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSMigrationHubMultiAccountService.GetHomeRegion'",
    })['~standard'],
  },
  json: { '~standard': GetHomeRegionRequestSchema['~standard'] },
  response: { '~standard': GetHomeRegionResultSchema['~standard'] },
})
