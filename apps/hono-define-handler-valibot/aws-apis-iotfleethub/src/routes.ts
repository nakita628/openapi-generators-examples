import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const IdSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
  v.codePoints(36),
)

export type Id = v.InferOutput<typeof IdSchema>

export const ArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:[!-~]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(1600),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const CreateApplicationResponseSchema = v.object({
  applicationId: v.intersect([
    IdSchema,
    v.pipe(v.any(), v.description('The unique Id of the web application.')),
  ]),
  applicationArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the web application.')),
  ]),
})

export type CreateApplicationResponse = v.InferOutput<typeof CreateApplicationResponseSchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const InternalFailureExceptionSchema = v.any()

export type InternalFailureException = v.InferOutput<typeof InternalFailureExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const DeleteApplicationResponseSchema = v.partial(v.object({}))

export type DeleteApplicationResponse = v.InferOutput<typeof DeleteApplicationResponseSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const NameSchema = v.pipe(
  v.string(),
  v.regex(/^[ -~]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type Name = v.InferOutput<typeof NameSchema>

export const DescriptionSchema = v.pipe(
  v.string(),
  v.regex(/^[ -~]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const UrlSchema = v.pipe(
  v.string(),
  v.regex(/^https\:\/\/\S+$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type Url = v.InferOutput<typeof UrlSchema>

export const ApplicationStateSchema = v.picklist([
  'CREATING',
  'DELETING',
  'ACTIVE',
  'CREATE_FAILED',
  'DELETE_FAILED',
])

export type ApplicationState = v.InferOutput<typeof ApplicationStateSchema>

export const TimestampSchema = v.pipe(v.number(), v.integer())

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const SsoClientIdSchema = v.string()

export type SsoClientId = v.InferOutput<typeof SsoClientIdSchema>

export const ErrorMessageSchema = v.string()

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const DescribeApplicationResponseSchema = v.object({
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
        v.description('A message indicating why the <code>DescribeApplication</code> API failed.'),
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
})

export type DescribeApplicationResponse = v.InferOutput<typeof DescribeApplicationResponseSchema>

export const ApplicationSummarySchema = v.pipe(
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
          v.description('The date (in Unix epoch time) when the web application was last updated.'),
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
)

export type ApplicationSummary = v.InferOutput<typeof ApplicationSummarySchema>

export const ApplicationSummariesSchema = v.array(ApplicationSummarySchema)

export type ApplicationSummaries = v.InferOutput<typeof ApplicationSummariesSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z0-9+\/=]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListApplicationsResponseSchema = v.partial(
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
)

export type ListApplicationsResponse = v.InferOutput<typeof ListApplicationsResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The list of tags assigned to the resource.')),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateApplicationResponseSchema = v.partial(v.object({}))

export type UpdateApplicationResponse = v.InferOutput<typeof UpdateApplicationResponseSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ClientRequestTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9-_]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const CreateApplicationRequestSchema = v.object({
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
})

export type CreateApplicationRequest = v.InferOutput<typeof CreateApplicationRequestSchema>

export const DeleteApplicationRequestSchema = v.partial(v.object({}))

export type DeleteApplicationRequest = v.InferOutput<typeof DeleteApplicationRequestSchema>

export const DescribeApplicationRequestSchema = v.partial(v.object({}))

export type DescribeApplicationRequest = v.InferOutput<typeof DescribeApplicationRequestSchema>

export const ListApplicationsRequestSchema = v.partial(v.object({}))

export type ListApplicationsRequest = v.InferOutput<typeof ListApplicationsRequestSchema>

export const ResourceArnSchema = v.string()

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagMapSchema,
    v.pipe(v.any(), v.description('The new or modified tags for the resource.')),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateApplicationRequestSchema = v.partial(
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
)

export type UpdateApplicationRequest = v.InferOutput<typeof UpdateApplicationRequestSchema>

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

export const getApplicationsHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.pipe(
        v.string(),
        v.regex(/^[A-Za-z0-9+\/=]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(2048),
      ),
    }),
  ),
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
  response: ListApplicationsResponseSchema,
})

export const postApplicationsHandler = defineHandler({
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
    applicationName: v.pipe(
      v.pipe(v.string(), v.regex(/^[ -~]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description('The name of the web application.'),
    ),
    applicationDescription: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[ -~]*$/), v.minCodePoints(1), v.maxCodePoints(2048)),
        v.description('An optional description of the web application.'),
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ),
    roleArn: v.pipe(
      v.pipe(v.string(), v.regex(/^arn:[!-~]+$/), v.minCodePoints(1), v.maxCodePoints(1600)),
      v.description(
        '<p>The ARN of the role that the web application assumes when it interacts with AWS IoT Core.</p> <note> <p>The name of the role must be in the form <code>AWSIotFleetHub_<i>random_string</i> </code>.</p> </note>',
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A set of key/value pairs that you can use to manage the web application resource.',
        ),
      ),
    ),
  }),
  response: CreateApplicationResponseSchema,
})

export const getApplicationsApplicationIdHandler = defineHandler({
  param: v.object({
    applicationId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
  response: DescribeApplicationResponseSchema,
})

export const deleteApplicationsApplicationIdHandler = defineHandler({
  param: v.object({
    applicationId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
    ),
  }),
  query: v.partial(
    v.object({
      clientToken: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9-_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
    }),
  ),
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
  response: DeleteApplicationResponseSchema,
})

export const patchApplicationsApplicationIdHandler = defineHandler({
  param: v.object({
    applicationId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
  json: v.partial(
    v.object({
      applicationName: v.pipe(
        v.pipe(v.string(), v.regex(/^[ -~]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description('The name of the web application.'),
      ),
      applicationDescription: v.pipe(
        v.pipe(v.string(), v.regex(/^[ -~]*$/), v.minCodePoints(1), v.maxCodePoints(2048)),
        v.description('An optional description of the web application.'),
      ),
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    }),
  ),
  response: UpdateApplicationResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({ resourceArn: v.string() }),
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
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({ resourceArn: v.string() }),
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
    tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description('The new or modified tags for the resource.'),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({ resourceArn: v.string() }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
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
  response: UntagResourceResponseSchema,
})
