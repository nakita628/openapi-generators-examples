import { Type, type Static } from 'typebox'

export const IdSchema = Type.String({
  pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
  minLength: 36,
  maxLength: 36,
})

export type Id = Static<typeof IdSchema>

export const ArnSchema = Type.String({ pattern: '^arn:[!-~]+$', minLength: 1, maxLength: 1600 })

export type Arn = Static<typeof ArnSchema>

export const CreateApplicationResponseSchema = Type.Object({
  applicationId: Type.Intersect([
    IdSchema,
    Type.Any({ description: 'The unique Id of the web application.' }),
  ]),
  applicationArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the web application.' }),
  ]),
})

export type CreateApplicationResponse = Static<typeof CreateApplicationResponseSchema>

export const TagValueSchema = Type.String({ minLength: 1, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const InvalidRequestExceptionSchema = Type.Any()

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const InternalFailureExceptionSchema = Type.Any()

export type InternalFailureException = Static<typeof InternalFailureExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any()

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any()

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const DeleteApplicationResponseSchema = Type.Object({})

export type DeleteApplicationResponse = Static<typeof DeleteApplicationResponseSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const NameSchema = Type.String({ pattern: '^[ -~]*$', minLength: 1, maxLength: 100 })

export type Name = Static<typeof NameSchema>

export const DescriptionSchema = Type.String({ pattern: '^[ -~]*$', minLength: 1, maxLength: 2048 })

export type Description = Static<typeof DescriptionSchema>

export const UrlSchema = Type.String({ pattern: '^https\\://\\S+$', minLength: 1, maxLength: 256 })

export type Url = Static<typeof UrlSchema>

export const ApplicationStateSchema = Type.Union([
  Type.Literal('CREATING'),
  Type.Literal('DELETING'),
  Type.Literal('ACTIVE'),
  Type.Literal('CREATE_FAILED'),
  Type.Literal('DELETE_FAILED'),
])

export type ApplicationState = Static<typeof ApplicationStateSchema>

export const TimestampSchema = Type.Integer()

export type Timestamp = Static<typeof TimestampSchema>

export const SsoClientIdSchema = Type.String()

export type SsoClientId = Static<typeof SsoClientIdSchema>

export const ErrorMessageSchema = Type.String()

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const DescribeApplicationResponseSchema = Type.Object({
  applicationId: Type.Intersect([
    IdSchema,
    Type.Any({ description: 'The unique Id of the web application.' }),
  ]),
  applicationArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the web application.' }),
  ]),
  applicationName: Type.Intersect([
    NameSchema,
    Type.Any({ description: 'The name of the web application.' }),
  ]),
  applicationDescription: Type.Optional(
    Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'An optional description of the web application.' }),
    ]),
  ),
  applicationUrl: Type.Intersect([
    UrlSchema,
    Type.Any({ description: 'The URL of the web application.' }),
  ]),
  applicationState: Type.Intersect([
    ApplicationStateSchema,
    Type.Any({ description: 'The current state of the web application.' }),
  ]),
  applicationCreationDate: Type.Intersect([
    TimestampSchema,
    Type.Any({ description: 'The date (in Unix epoch time) when the application was created.' }),
  ]),
  applicationLastUpdateDate: Type.Intersect([
    TimestampSchema,
    Type.Any({
      description: 'The date (in Unix epoch time) when the application was last updated.',
    }),
  ]),
  roleArn: Type.Intersect([
    ArnSchema,
    Type.Any({
      description:
        'The ARN of the role that the web application assumes when it interacts with AWS IoT Core.',
    }),
  ]),
  ssoClientId: Type.Optional(
    Type.Intersect([
      SsoClientIdSchema,
      Type.Any({
        description:
          'The Id of the single sign-on client that you use to authenticate and authorize users on the web application.',
      }),
    ]),
  ),
  errorMessage: Type.Optional(
    Type.Intersect([
      ErrorMessageSchema,
      Type.Any({
        description: 'A message indicating why the <code>DescribeApplication</code> API failed.',
      }),
    ]),
  ),
  tags: Type.Optional(
    Type.Intersect([
      TagMapSchema,
      Type.Any({
        description:
          'A set of key/value pairs that you can use to manage the web application resource.',
      }),
    ]),
  ),
})

export type DescribeApplicationResponse = Static<typeof DescribeApplicationResponseSchema>

export const ApplicationSummarySchema = Type.Object(
  {
    applicationId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The unique Id of the web application.' }),
    ]),
    applicationName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the web application.' }),
    ]),
    applicationDescription: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'An optional description of the web application.' }),
      ]),
    ),
    applicationUrl: Type.Intersect([
      UrlSchema,
      Type.Any({ description: 'The URL of the web application.' }),
    ]),
    applicationCreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date (in Unix epoch time) when the web application was created.',
        }),
      ]),
    ),
    applicationLastUpdateDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date (in Unix epoch time) when the web application was last updated.',
        }),
      ]),
    ),
    applicationState: Type.Optional(
      Type.Intersect([
        ApplicationStateSchema,
        Type.Any({ description: 'The current state of the web application.' }),
      ]),
    ),
  },
  {
    description:
      '<p>A summary of information about a AWS IoT Device Management web application.</p> <note> <p>Fleet Hub for AWS IoT Device Management is in public preview and is subject to change.</p> </note>',
  },
)

export type ApplicationSummary = Static<typeof ApplicationSummarySchema>

export const ApplicationSummariesSchema = Type.Array(ApplicationSummarySchema)

export type ApplicationSummaries = Static<typeof ApplicationSummariesSchema>

export const NextTokenSchema = Type.String({
  pattern: '^[A-Za-z0-9+/=]+$',
  minLength: 1,
  maxLength: 2048,
})

export type NextToken = Static<typeof NextTokenSchema>

export const ListApplicationsResponseSchema = Type.Object({
  applicationSummaries: Type.Optional(
    Type.Intersect([
      ApplicationSummariesSchema,
      Type.Any({
        description:
          'An array of objects that provide summaries of information about the web applications in the list.',
      }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({ description: 'A token used to get the next set of results.' }),
    ]),
  ),
})

export type ListApplicationsResponse = Static<typeof ListApplicationsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object({
  tags: Type.Optional(
    Type.Intersect([
      TagMapSchema,
      Type.Any({ description: 'The list of tags assigned to the resource.' }),
    ]),
  ),
})

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = Type.Object({})

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({})

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdateApplicationResponseSchema = Type.Object({})

export type UpdateApplicationResponse = Static<typeof UpdateApplicationResponseSchema>

export const ConflictExceptionSchema = Type.Any()

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ClientRequestTokenSchema = Type.String({
  pattern: '^[a-zA-Z0-9-_]+$',
  minLength: 1,
  maxLength: 64,
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const CreateApplicationRequestSchema = Type.Object({
  applicationName: Type.Intersect([
    NameSchema,
    Type.Any({ description: 'The name of the web application.' }),
  ]),
  applicationDescription: Type.Optional(
    Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'An optional description of the web application.' }),
    ]),
  ),
  clientToken: Type.Optional(
    Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
      }),
    ]),
  ),
  roleArn: Type.Intersect([
    ArnSchema,
    Type.Any({
      description:
        '<p>The ARN of the role that the web application assumes when it interacts with AWS IoT Core.</p> <note> <p>The name of the role must be in the form <code>AWSIotFleetHub_<i>random_string</i> </code>.</p> </note>',
    }),
  ]),
  tags: Type.Optional(
    Type.Intersect([
      TagMapSchema,
      Type.Any({
        description:
          'A set of key/value pairs that you can use to manage the web application resource.',
      }),
    ]),
  ),
})

export type CreateApplicationRequest = Static<typeof CreateApplicationRequestSchema>

export const DeleteApplicationRequestSchema = Type.Object({})

export type DeleteApplicationRequest = Static<typeof DeleteApplicationRequestSchema>

export const DescribeApplicationRequestSchema = Type.Object({})

export type DescribeApplicationRequest = Static<typeof DescribeApplicationRequestSchema>

export const ListApplicationsRequestSchema = Type.Object({})

export type ListApplicationsRequest = Static<typeof ListApplicationsRequestSchema>

export const ResourceArnSchema = Type.String()

export type ResourceArn = Static<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = Type.Object({})

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema)

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object({
  tags: Type.Intersect([
    TagMapSchema,
    Type.Any({ description: 'The new or modified tags for the resource.' }),
  ]),
})

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({})

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateApplicationRequestSchema = Type.Object({
  applicationName: Type.Optional(
    Type.Intersect([NameSchema, Type.Any({ description: 'The name of the web application.' })]),
  ),
  applicationDescription: Type.Optional(
    Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'An optional description of the web application.' }),
    ]),
  ),
  clientToken: Type.Optional(
    Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
      }),
    ]),
  ),
})

export type UpdateApplicationRequest = Static<typeof UpdateApplicationRequestSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
