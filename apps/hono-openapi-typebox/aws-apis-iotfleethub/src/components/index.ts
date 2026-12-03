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

export const IdSchema = Type.String({
  ref: 'Id',
  pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
  minLength: 36,
  maxLength: 36,
})

export type Id = Static<typeof IdSchema>

export const ArnSchema = Type.String({
  ref: 'Arn',
  pattern: '^arn:[!-~]+$',
  minLength: 1,
  maxLength: 1600,
})

export type Arn = Static<typeof ArnSchema>

export const CreateApplicationResponseSchema = Type.Object(
  {
    applicationId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The unique Id of the web application.' }),
    ]),
    applicationArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the web application.' }),
    ]),
  },
  { ref: 'CreateApplicationResponse' },
)

export type CreateApplicationResponse = Static<typeof CreateApplicationResponseSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 1, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const InternalFailureExceptionSchema = Type.Any({ ref: 'InternalFailureException' })

export type InternalFailureException = Static<typeof InternalFailureExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const DeleteApplicationResponseSchema = Type.Object({}, { ref: 'DeleteApplicationResponse' })

export type DeleteApplicationResponse = Static<typeof DeleteApplicationResponseSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const NameSchema = Type.String({
  ref: 'Name',
  pattern: '^[ -~]*$',
  minLength: 1,
  maxLength: 100,
})

export type Name = Static<typeof NameSchema>

export const DescriptionSchema = Type.String({
  ref: 'Description',
  pattern: '^[ -~]*$',
  minLength: 1,
  maxLength: 2048,
})

export type Description = Static<typeof DescriptionSchema>

export const UrlSchema = Type.String({
  ref: 'Url',
  pattern: '^https\\://\\S+$',
  minLength: 1,
  maxLength: 256,
})

export type Url = Static<typeof UrlSchema>

export const ApplicationStateSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('DELETING'),
    Type.Literal('ACTIVE'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('DELETE_FAILED'),
  ],
  { ref: 'ApplicationState' },
)

export type ApplicationState = Static<typeof ApplicationStateSchema>

export const TimestampSchema = Type.Integer({ ref: 'Timestamp' })

export type Timestamp = Static<typeof TimestampSchema>

export const SsoClientIdSchema = Type.String({ ref: 'SsoClientId' })

export type SsoClientId = Static<typeof SsoClientIdSchema>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage' })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 1,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const DescribeApplicationResponseSchema = Type.Object(
  {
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
  },
  { ref: 'DescribeApplicationResponse' },
)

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
    ref: 'ApplicationSummary',
    description:
      '<p>A summary of information about a AWS IoT Device Management web application.</p> <note> <p>Fleet Hub for AWS IoT Device Management is in public preview and is subject to change.</p> </note>',
  },
)

export type ApplicationSummary = Static<typeof ApplicationSummarySchema>

export const ApplicationSummariesSchema = Type.Array(ApplicationSummarySchema, {
  ref: 'ApplicationSummaries',
})

export type ApplicationSummaries = Static<typeof ApplicationSummariesSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '^[A-Za-z0-9+/=]+$',
  minLength: 1,
  maxLength: 2048,
})

export type NextToken = Static<typeof NextTokenSchema>

export const ListApplicationsResponseSchema = Type.Object(
  {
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
  },
  { ref: 'ListApplicationsResponse' },
)

export type ListApplicationsResponse = Static<typeof ListApplicationsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The list of tags assigned to the resource.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdateApplicationResponseSchema = Type.Object({}, { ref: 'UpdateApplicationResponse' })

export type UpdateApplicationResponse = Static<typeof UpdateApplicationResponseSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ClientRequestTokenSchema = Type.String({
  ref: 'ClientRequestToken',
  pattern: '^[a-zA-Z0-9-_]+$',
  minLength: 1,
  maxLength: 64,
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const CreateApplicationRequestSchema = Type.Object(
  {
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
  },
  { ref: 'CreateApplicationRequest' },
)

export type CreateApplicationRequest = Static<typeof CreateApplicationRequestSchema>

export const DeleteApplicationRequestSchema = Type.Object({}, { ref: 'DeleteApplicationRequest' })

export type DeleteApplicationRequest = Static<typeof DeleteApplicationRequestSchema>

export const DescribeApplicationRequestSchema = Type.Object(
  {},
  { ref: 'DescribeApplicationRequest' },
)

export type DescribeApplicationRequest = Static<typeof DescribeApplicationRequestSchema>

export const ListApplicationsRequestSchema = Type.Object({}, { ref: 'ListApplicationsRequest' })

export type ListApplicationsRequest = Static<typeof ListApplicationsRequestSchema>

export const ResourceArnSchema = Type.String({ ref: 'ResourceArn' })

export type ResourceArn = Static<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagMapSchema,
      Type.Any({ description: 'The new or modified tags for the resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateApplicationRequestSchema = Type.Object(
  {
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
  },
  { ref: 'UpdateApplicationRequest' },
)

export type UpdateApplicationRequest = Static<typeof UpdateApplicationRequestSchema>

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
