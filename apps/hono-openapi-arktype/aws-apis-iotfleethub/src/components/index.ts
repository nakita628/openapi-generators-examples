import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const IdSchema = type('string')
  .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
  .configure({ ref: 'Id' })

export type Id = typeof IdSchema.infer

export const ArnSchema = type('string')
  .and(/^arn:[!-~]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
  .configure({ ref: 'Arn' })

export type Arn = typeof ArnSchema.infer

export const CreateApplicationResponseSchema = type({
  applicationId: type(IdSchema).and(
    type('unknown').describe('The unique Id of the web application.'),
  ),
  applicationArn: type(ArnSchema).and(type('unknown').describe('The ARN of the web application.')),
}).configure({ ref: 'CreateApplicationResponse' })

export type CreateApplicationResponse = typeof CreateApplicationResponseSchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const InvalidRequestExceptionSchema = type('unknown').configure({
  ref: 'InvalidRequestException',
})

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const InternalFailureExceptionSchema = type('unknown').configure({
  ref: 'InternalFailureException',
})

export type InternalFailureException = typeof InternalFailureExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown').configure({ ref: 'ThrottlingException' })

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown').configure({
  ref: 'LimitExceededException',
})

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const DeleteApplicationResponseSchema = type({}).configure({
  ref: 'DeleteApplicationResponse',
})

export type DeleteApplicationResponse = typeof DeleteApplicationResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const NameSchema = type('string')
  .and(/^[ -~]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'Name' })

export type Name = typeof NameSchema.infer

export const DescriptionSchema = type('string')
  .and(/^[ -~]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'Description' })

export type Description = typeof DescriptionSchema.infer

export const UrlSchema = type('string')
  .and(/^https\:\/\/\S+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'Url' })

export type Url = typeof UrlSchema.infer

export const ApplicationStateSchema = type(
  "'CREATING' | 'DELETING' | 'ACTIVE' | 'CREATE_FAILED' | 'DELETE_FAILED'",
).configure({ ref: 'ApplicationState' })

export type ApplicationState = typeof ApplicationStateSchema.infer

export const TimestampSchema = type('number.integer').configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const SsoClientIdSchema = type('string').configure({ ref: 'SsoClientId' })

export type SsoClientId = typeof SsoClientIdSchema.infer

export const ErrorMessageSchema = type('string').configure({ ref: 'ErrorMessage' })

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema }).configure({ ref: 'TagMap' })

export type TagMap = typeof TagMapSchema.infer

export const DescribeApplicationResponseSchema = type({
  applicationId: type(IdSchema).and(
    type('unknown').describe('The unique Id of the web application.'),
  ),
  applicationArn: type(ArnSchema).and(type('unknown').describe('The ARN of the web application.')),
  applicationName: type(NameSchema).and(
    type('unknown').describe('The name of the web application.'),
  ),
  'applicationDescription?': type(DescriptionSchema).and(
    type('unknown').describe('An optional description of the web application.'),
  ),
  applicationUrl: type(UrlSchema).and(type('unknown').describe('The URL of the web application.')),
  applicationState: type(ApplicationStateSchema).and(
    type('unknown').describe('The current state of the web application.'),
  ),
  applicationCreationDate: type(TimestampSchema).and(
    type('unknown').describe('The date (in Unix epoch time) when the application was created.'),
  ),
  applicationLastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe(
      'The date (in Unix epoch time) when the application was last updated.',
    ),
  ),
  roleArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the role that the web application assumes when it interacts with AWS IoT Core.',
    ),
  ),
  'ssoClientId?': type(SsoClientIdSchema).and(
    type('unknown').describe(
      'The Id of the single sign-on client that you use to authenticate and authorize users on the web application.',
    ),
  ),
  'errorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'A message indicating why the <code>DescribeApplication</code> API failed.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A set of key/value pairs that you can use to manage the web application resource.',
    ),
  ),
}).configure({ ref: 'DescribeApplicationResponse' })

export type DescribeApplicationResponse = typeof DescribeApplicationResponseSchema.infer

export const ApplicationSummarySchema = type({
  applicationId: type(IdSchema).and(
    type('unknown').describe('The unique Id of the web application.'),
  ),
  applicationName: type(NameSchema).and(
    type('unknown').describe('The name of the web application.'),
  ),
  'applicationDescription?': type(DescriptionSchema).and(
    type('unknown').describe('An optional description of the web application.'),
  ),
  applicationUrl: type(UrlSchema).and(type('unknown').describe('The URL of the web application.')),
  'applicationCreationDate?': type(TimestampSchema).and(
    type('unknown').describe('The date (in Unix epoch time) when the web application was created.'),
  ),
  'applicationLastUpdateDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date (in Unix epoch time) when the web application was last updated.',
    ),
  ),
  'applicationState?': type(ApplicationStateSchema).and(
    type('unknown').describe('The current state of the web application.'),
  ),
})
  .describe(
    '<p>A summary of information about a AWS IoT Device Management web application.</p> <note> <p>Fleet Hub for AWS IoT Device Management is in public preview and is subject to change.</p> </note>',
  )
  .configure({ ref: 'ApplicationSummary' })

export type ApplicationSummary = typeof ApplicationSummarySchema.infer

export const ApplicationSummariesSchema = type(ApplicationSummarySchema)
  .array()
  .configure({ ref: 'ApplicationSummaries' })

export type ApplicationSummaries = typeof ApplicationSummariesSchema.infer

export const NextTokenSchema = type('string')
  .and(/^[A-Za-z0-9+\/=]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const ListApplicationsResponseSchema = type({
  'applicationSummaries?': type(ApplicationSummariesSchema).and(
    type('unknown').describe(
      'An array of objects that provide summaries of information about the web applications in the list.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A token used to get the next set of results.'),
  ),
}).configure({ ref: 'ListApplicationsResponse' })

export type ListApplicationsResponse = typeof ListApplicationsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The list of tags assigned to the resource.'),
  ),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const UpdateApplicationResponseSchema = type({}).configure({
  ref: 'UpdateApplicationResponse',
})

export type UpdateApplicationResponse = typeof UpdateApplicationResponseSchema.infer

export const ConflictExceptionSchema = type('unknown').configure({ ref: 'ConflictException' })

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ClientRequestTokenSchema = type('string')
  .and(/^[a-zA-Z0-9-_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ClientRequestToken' })

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const CreateApplicationRequestSchema = type({
  applicationName: type(NameSchema).and(
    type('unknown').describe('The name of the web application.'),
  ),
  'applicationDescription?': type(DescriptionSchema).and(
    type('unknown').describe('An optional description of the web application.'),
  ),
  'clientToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
  roleArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The ARN of the role that the web application assumes when it interacts with AWS IoT Core.</p> <note> <p>The name of the role must be in the form <code>AWSIotFleetHub_<i>random_string</i> </code>.</p> </note>',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A set of key/value pairs that you can use to manage the web application resource.',
    ),
  ),
}).configure({ ref: 'CreateApplicationRequest' })

export type CreateApplicationRequest = typeof CreateApplicationRequestSchema.infer

export const DeleteApplicationRequestSchema = type({}).configure({
  ref: 'DeleteApplicationRequest',
})

export type DeleteApplicationRequest = typeof DeleteApplicationRequestSchema.infer

export const DescribeApplicationRequestSchema = type({}).configure({
  ref: 'DescribeApplicationRequest',
})

export type DescribeApplicationRequest = typeof DescribeApplicationRequestSchema.infer

export const ListApplicationsRequestSchema = type({}).configure({ ref: 'ListApplicationsRequest' })

export type ListApplicationsRequest = typeof ListApplicationsRequestSchema.infer

export const ResourceArnSchema = type('string').configure({ ref: 'ResourceArn' })

export type ResourceArn = typeof ResourceArnSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array().configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(
    type('unknown').describe('The new or modified tags for the resource.'),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateApplicationRequestSchema = type({
  'applicationName?': type(NameSchema).and(
    type('unknown').describe('The name of the web application.'),
  ),
  'applicationDescription?': type(DescriptionSchema).and(
    type('unknown').describe('An optional description of the web application.'),
  ),
  'clientToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
}).configure({ ref: 'UpdateApplicationRequest' })

export type UpdateApplicationRequest = typeof UpdateApplicationRequestSchema.infer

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
