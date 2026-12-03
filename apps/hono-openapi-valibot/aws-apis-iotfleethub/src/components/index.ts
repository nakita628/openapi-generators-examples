import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const IdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
    v.codePoints(36),
  ),
  v.metadata({ ref: 'Id' }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const ArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^arn:[!-~]+$/), v.minCodePoints(1), v.maxCodePoints(1600)),
  v.metadata({ ref: 'Arn' }),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const CreateApplicationResponseSchema = v.pipe(
  v.object({
    applicationId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique Id of the web application.')),
    ]),
    applicationArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the web application.')),
    ]),
  }),
  v.metadata({ ref: 'CreateApplicationResponse' }),
)

export type CreateApplicationResponse = v.InferOutput<typeof CreateApplicationResponseSchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const InvalidRequestExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRequestException' }),
)

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const InternalFailureExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalFailureException' }),
)

export type InternalFailureException = v.InferOutput<typeof InternalFailureExceptionSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const DeleteApplicationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteApplicationResponse' }),
)

export type DeleteApplicationResponse = v.InferOutput<typeof DeleteApplicationResponseSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const NameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[ -~]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'Name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const DescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[ -~]*$/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'Description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const UrlSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^https\:\/\/\S+$/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'Url' }),
)

export type Url = v.InferOutput<typeof UrlSchema>

export const ApplicationStateSchema = v.pipe(
  v.picklist(['CREATING', 'DELETING', 'ACTIVE', 'CREATE_FAILED', 'DELETE_FAILED']),
  v.metadata({ ref: 'ApplicationState' }),
)

export type ApplicationState = v.InferOutput<typeof ApplicationStateSchema>

export const TimestampSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const SsoClientIdSchema = v.pipe(v.string(), v.metadata({ ref: 'SsoClientId' }))

export type SsoClientId = v.InferOutput<typeof SsoClientIdSchema>

export const ErrorMessageSchema = v.pipe(v.string(), v.metadata({ ref: 'ErrorMessage' }))

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const TagMapSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'TagMap' }),
)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const DescribeApplicationResponseSchema = v.pipe(
  v.object({
    applicationId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique Id of the web application.')),
    ]),
    applicationArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the web application.')),
    ]),
    applicationName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the web application.')),
    ]),
    applicationDescription: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('An optional description of the web application.')),
      ]),
    ),
    applicationUrl: v.intersect([
      UrlSchema,
      v.pipe(v.any(), v.description('The URL of the web application.')),
    ]),
    applicationState: v.intersect([
      ApplicationStateSchema,
      v.pipe(v.any(), v.description('The current state of the web application.')),
    ]),
    applicationCreationDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date (in Unix epoch time) when the application was created.'),
      ),
    ]),
    applicationLastUpdateDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date (in Unix epoch time) when the application was last updated.'),
      ),
    ]),
    roleArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the role that the web application assumes when it interacts with AWS IoT Core.',
        ),
      ),
    ]),
    ssoClientId: v.optional(
      v.intersect([
        SsoClientIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Id of the single sign-on client that you use to authenticate and authorize users on the web application.',
          ),
        ),
      ]),
    ),
    errorMessage: v.optional(
      v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'A message indicating why the <code>DescribeApplication</code> API failed.',
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A set of key/value pairs that you can use to manage the web application resource.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeApplicationResponse' }),
)

export type DescribeApplicationResponse = v.InferOutput<typeof DescribeApplicationResponseSchema>

export const ApplicationSummarySchema = v.pipe(
  v.pipe(
    v.object({
      applicationId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The unique Id of the web application.')),
      ]),
      applicationName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the web application.')),
      ]),
      applicationDescription: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('An optional description of the web application.')),
        ]),
      ),
      applicationUrl: v.intersect([
        UrlSchema,
        v.pipe(v.any(), v.description('The URL of the web application.')),
      ]),
      applicationCreationDate: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The date (in Unix epoch time) when the web application was created.'),
          ),
        ]),
      ),
      applicationLastUpdateDate: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date (in Unix epoch time) when the web application was last updated.',
            ),
          ),
        ]),
      ),
      applicationState: v.optional(
        v.intersect([
          ApplicationStateSchema,
          v.pipe(v.any(), v.description('The current state of the web application.')),
        ]),
      ),
    }),
    v.description(
      '<p>A summary of information about a AWS IoT Device Management web application.</p> <note> <p>Fleet Hub for AWS IoT Device Management is in public preview and is subject to change.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'ApplicationSummary' }),
)

export type ApplicationSummary = v.InferOutput<typeof ApplicationSummarySchema>

export const ApplicationSummariesSchema = v.pipe(
  v.array(ApplicationSummarySchema),
  v.metadata({ ref: 'ApplicationSummaries' }),
)

export type ApplicationSummaries = v.InferOutput<typeof ApplicationSummariesSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=]+$/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListApplicationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      applicationSummaries: v.intersect([
        ApplicationSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects that provide summaries of information about the web applications in the list.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('A token used to get the next set of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListApplicationsResponse' }),
)

export type ListApplicationsResponse = v.InferOutput<typeof ListApplicationsResponseSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The list of tags assigned to the resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateApplicationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateApplicationResponse' }),
)

export type UpdateApplicationResponse = v.InferOutput<typeof UpdateApplicationResponseSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ClientRequestTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ClientRequestToken' }),
)

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const CreateApplicationRequestSchema = v.pipe(
  v.object({
    applicationName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the web application.')),
    ]),
    applicationDescription: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('An optional description of the web application.')),
      ]),
    ),
    clientToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          ),
        ),
      ]),
    ),
    roleArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN of the role that the web application assumes when it interacts with AWS IoT Core.</p> <note> <p>The name of the role must be in the form <code>AWSIotFleetHub_<i>random_string</i> </code>.</p> </note>',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A set of key/value pairs that you can use to manage the web application resource.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateApplicationRequest' }),
)

export type CreateApplicationRequest = v.InferOutput<typeof CreateApplicationRequestSchema>

export const DeleteApplicationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteApplicationRequest' }),
)

export type DeleteApplicationRequest = v.InferOutput<typeof DeleteApplicationRequestSchema>

export const DescribeApplicationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeApplicationRequest' }),
)

export type DescribeApplicationRequest = v.InferOutput<typeof DescribeApplicationRequestSchema>

export const ListApplicationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListApplicationsRequest' }),
)

export type ListApplicationsRequest = v.InferOutput<typeof ListApplicationsRequestSchema>

export const ResourceArnSchema = v.pipe(v.string(), v.metadata({ ref: 'ResourceArn' }))

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.metadata({ ref: 'TagKeyList' }))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The new or modified tags for the resource.')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateApplicationRequestSchema = v.pipe(
  v.partial(
    v.object({
      applicationName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the web application.')),
      ]),
      applicationDescription: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('An optional description of the web application.')),
      ]),
      clientToken: v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateApplicationRequest' }),
)

export type UpdateApplicationRequest = v.InferOutput<typeof UpdateApplicationRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
