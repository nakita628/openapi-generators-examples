import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const IdSchema = type('string')
  .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type Id = typeof IdSchema.infer

export const ArnSchema = type('string')
  .and(/^arn:[!-~]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type Arn = typeof ArnSchema.infer

export const CreateApplicationResponseSchema = type({
  applicationId: type(IdSchema).and(
    type('unknown').describe('The unique Id of the web application.'),
  ),
  applicationArn: type(ArnSchema).and(type('unknown').describe('The ARN of the web application.')),
})

export type CreateApplicationResponse = typeof CreateApplicationResponseSchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const InternalFailureExceptionSchema = type('unknown')

export type InternalFailureException = typeof InternalFailureExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const DeleteApplicationResponseSchema = type({})

export type DeleteApplicationResponse = typeof DeleteApplicationResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const NameSchema = type('string')
  .and(/^[ -~]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type Name = typeof NameSchema.infer

export const DescriptionSchema = type('string')
  .and(/^[ -~]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Description = typeof DescriptionSchema.infer

export const UrlSchema = type('string')
  .and(/^https\:\/\/\S+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Url = typeof UrlSchema.infer

export const ApplicationStateSchema = type(
  "'CREATING' | 'DELETING' | 'ACTIVE' | 'CREATE_FAILED' | 'DELETE_FAILED'",
)

export type ApplicationState = typeof ApplicationStateSchema.infer

export const TimestampSchema = type('number.integer')

export type Timestamp = typeof TimestampSchema.infer

export const SsoClientIdSchema = type('string')

export type SsoClientId = typeof SsoClientIdSchema.infer

export const ErrorMessageSchema = type('string')

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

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
})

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
}).describe(
  '<p>A summary of information about a AWS IoT Device Management web application.</p> <note> <p>Fleet Hub for AWS IoT Device Management is in public preview and is subject to change.</p> </note>',
)

export type ApplicationSummary = typeof ApplicationSummarySchema.infer

export const ApplicationSummariesSchema = type(ApplicationSummarySchema).array()

export type ApplicationSummaries = typeof ApplicationSummariesSchema.infer

export const NextTokenSchema = type('string')
  .and(/^[A-Za-z0-9+\/=]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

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
})

export type ListApplicationsResponse = typeof ListApplicationsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The list of tags assigned to the resource.'),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateApplicationResponseSchema = type({})

export type UpdateApplicationResponse = typeof UpdateApplicationResponseSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ClientRequestTokenSchema = type('string')
  .and(/^[a-zA-Z0-9-_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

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
})

export type CreateApplicationRequest = typeof CreateApplicationRequestSchema.infer

export const DeleteApplicationRequestSchema = type({})

export type DeleteApplicationRequest = typeof DeleteApplicationRequestSchema.infer

export const DescribeApplicationRequestSchema = type({})

export type DescribeApplicationRequest = typeof DescribeApplicationRequestSchema.infer

export const ListApplicationsRequestSchema = type({})

export type ListApplicationsRequest = typeof ListApplicationsRequestSchema.infer

export const ResourceArnSchema = type('string')

export type ResourceArn = typeof ResourceArnSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(
    type('unknown').describe('The new or modified tags for the resource.'),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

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
})

export type UpdateApplicationRequest = typeof UpdateApplicationRequestSchema.infer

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

export const getApplicationsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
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
  response: { '~standard': ListApplicationsResponseSchema['~standard'] },
})

export const postApplicationsHandler = defineHandler({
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
      applicationName: type('string')
        .and(/^[ -~]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name of the web application.'),
      'applicationDescription?': type('string')
        .and(/^[ -~]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('An optional description of the web application.'),
      'clientToken?': type('string')
        .and(/^[a-zA-Z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      roleArn: type('string')
        .and(/^arn:[!-~]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe(
          '<p>The ARN of the role that the web application assumes when it interacts with AWS IoT Core.</p> <note> <p>The name of the role must be in the form <code>AWSIotFleetHub_<i>random_string</i> </code>.</p> </note>',
        ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A set of key/value pairs that you can use to manage the web application resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateApplicationResponseSchema['~standard'] },
})

export const getApplicationsApplicationIdHandler = defineHandler({
  param: {
    '~standard': type({
      applicationId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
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
  response: { '~standard': DescribeApplicationResponseSchema['~standard'] },
})

export const deleteApplicationsApplicationIdHandler = defineHandler({
  param: {
    '~standard': type({
      applicationId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'clientToken?': type('string')
        .and(/^[a-zA-Z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  response: { '~standard': DeleteApplicationResponseSchema['~standard'] },
})

export const patchApplicationsApplicationIdHandler = defineHandler({
  param: {
    '~standard': type({
      applicationId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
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
  json: {
    '~standard': type({
      'applicationName?': type('string')
        .and(/^[ -~]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name of the web application.'),
      'applicationDescription?': type('string')
        .and(/^[ -~]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('An optional description of the web application.'),
      'clientToken?': type('string')
        .and(/^[a-zA-Z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateApplicationResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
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
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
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
      tags: type({ '[string]': TagValueSchema }).describe(
        'The new or modified tags for the resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagKeySchema).array(),
      ),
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
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
