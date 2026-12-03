import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const IdSchema = z
  .string()
  .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
  .length(36)

export type Id = z.infer<typeof IdSchema>

export const ArnSchema = z
  .string()
  .regex(/^arn:[!-~]+$/)
  .min(1)
  .max(1600)

export type Arn = z.infer<typeof ArnSchema>

export const CreateApplicationResponseSchema = z.object({
  applicationId: z.intersection(
    IdSchema,
    z.any().meta({ description: 'The unique Id of the web application.' }),
  ),
  applicationArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the web application.' }),
  ),
})

export type CreateApplicationResponse = z.infer<typeof CreateApplicationResponseSchema>

export const TagValueSchema = z.string().min(1).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const InternalFailureExceptionSchema = z.any()

export type InternalFailureException = z.infer<typeof InternalFailureExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const DeleteApplicationResponseSchema = z.object({})

export type DeleteApplicationResponse = z.infer<typeof DeleteApplicationResponseSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const NameSchema = z
  .string()
  .regex(/^[ -~]*$/)
  .min(1)
  .max(100)

export type Name = z.infer<typeof NameSchema>

export const DescriptionSchema = z
  .string()
  .regex(/^[ -~]*$/)
  .min(1)
  .max(2048)

export type Description = z.infer<typeof DescriptionSchema>

export const UrlSchema = z
  .string()
  .regex(/^https\:\/\/\S+$/)
  .min(1)
  .max(256)

export type Url = z.infer<typeof UrlSchema>

export const ApplicationStateSchema = z.enum([
  'CREATING',
  'DELETING',
  'ACTIVE',
  'CREATE_FAILED',
  'DELETE_FAILED',
])

export type ApplicationState = z.infer<typeof ApplicationStateSchema>

export const TimestampSchema = z.int()

export type Timestamp = z.infer<typeof TimestampSchema>

export const SsoClientIdSchema = z.string()

export type SsoClientId = z.infer<typeof SsoClientIdSchema>

export const ErrorMessageSchema = z.string()

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const DescribeApplicationResponseSchema = z.object({
  applicationId: z.intersection(
    IdSchema,
    z.any().meta({ description: 'The unique Id of the web application.' }),
  ),
  applicationArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the web application.' }),
  ),
  applicationName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name of the web application.' }),
  ),
  applicationDescription: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'An optional description of the web application.' }),
    )
    .exactOptional(),
  applicationUrl: z.intersection(
    UrlSchema,
    z.any().meta({ description: 'The URL of the web application.' }),
  ),
  applicationState: z.intersection(
    ApplicationStateSchema,
    z.any().meta({ description: 'The current state of the web application.' }),
  ),
  applicationCreationDate: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({ description: 'The date (in Unix epoch time) when the application was created.' }),
  ),
  applicationLastUpdateDate: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description: 'The date (in Unix epoch time) when the application was last updated.',
      }),
  ),
  roleArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the role that the web application assumes when it interacts with AWS IoT Core.',
      }),
  ),
  ssoClientId: z
    .intersection(
      SsoClientIdSchema,
      z
        .any()
        .meta({
          description:
            'The Id of the single sign-on client that you use to authenticate and authorize users on the web application.',
        }),
    )
    .exactOptional(),
  errorMessage: z
    .intersection(
      ErrorMessageSchema,
      z
        .any()
        .meta({
          description: 'A message indicating why the <code>DescribeApplication</code> API failed.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A set of key/value pairs that you can use to manage the web application resource.',
        }),
    )
    .exactOptional(),
})

export type DescribeApplicationResponse = z.infer<typeof DescribeApplicationResponseSchema>

export const ApplicationSummarySchema = z
  .object({
    applicationId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The unique Id of the web application.' }),
    ),
    applicationName: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the web application.' }),
    ),
    applicationDescription: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'An optional description of the web application.' }),
      )
      .exactOptional(),
    applicationUrl: z.intersection(
      UrlSchema,
      z.any().meta({ description: 'The URL of the web application.' }),
    ),
    applicationCreationDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date (in Unix epoch time) when the web application was created.',
          }),
      )
      .exactOptional(),
    applicationLastUpdateDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date (in Unix epoch time) when the web application was last updated.',
          }),
      )
      .exactOptional(),
    applicationState: z
      .intersection(
        ApplicationStateSchema,
        z.any().meta({ description: 'The current state of the web application.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A summary of information about a AWS IoT Device Management web application.</p> <note> <p>Fleet Hub for AWS IoT Device Management is in public preview and is subject to change.</p> </note>',
  })

export type ApplicationSummary = z.infer<typeof ApplicationSummarySchema>

export const ApplicationSummariesSchema = z.array(ApplicationSummarySchema)

export type ApplicationSummaries = z.infer<typeof ApplicationSummariesSchema>

export const NextTokenSchema = z
  .string()
  .regex(/^[A-Za-z0-9+\/=]+$/)
  .min(1)
  .max(2048)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListApplicationsResponseSchema = z.object({
  applicationSummaries: z
    .intersection(
      ApplicationSummariesSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that provide summaries of information about the web applications in the list.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'A token used to get the next set of results.' }),
    )
    .exactOptional(),
})

export type ListApplicationsResponse = z.infer<typeof ListApplicationsResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'The list of tags assigned to the resource.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateApplicationResponseSchema = z.object({})

export type UpdateApplicationResponse = z.infer<typeof UpdateApplicationResponseSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ClientRequestTokenSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_]+$/)
  .min(1)
  .max(64)

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const CreateApplicationRequestSchema = z.object({
  applicationName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name of the web application.' }),
  ),
  applicationDescription: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'An optional description of the web application.' }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
    )
    .exactOptional(),
  roleArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of the role that the web application assumes when it interacts with AWS IoT Core.</p> <note> <p>The name of the role must be in the form <code>AWSIotFleetHub_<i>random_string</i> </code>.</p> </note>',
      }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A set of key/value pairs that you can use to manage the web application resource.',
        }),
    )
    .exactOptional(),
})

export type CreateApplicationRequest = z.infer<typeof CreateApplicationRequestSchema>

export const DeleteApplicationRequestSchema = z.object({})

export type DeleteApplicationRequest = z.infer<typeof DeleteApplicationRequestSchema>

export const DescribeApplicationRequestSchema = z.object({})

export type DescribeApplicationRequest = z.infer<typeof DescribeApplicationRequestSchema>

export const ListApplicationsRequestSchema = z.object({})

export type ListApplicationsRequest = z.infer<typeof ListApplicationsRequestSchema>

export const ResourceArnSchema = z.string()

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagMapSchema,
    z.any().meta({ description: 'The new or modified tags for the resource.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateApplicationRequestSchema = z.object({
  applicationName: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the web application.' }))
    .exactOptional(),
  applicationDescription: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'An optional description of the web application.' }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
    )
    .exactOptional(),
})

export type UpdateApplicationRequest = z.infer<typeof UpdateApplicationRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getApplicationsHandler = defineHandler({
  query: z.object({
    nextToken: z
      .string()
      .regex(/^[A-Za-z0-9+\/=]+$/)
      .min(1)
      .max(2048)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListApplicationsResponseSchema,
})

export const postApplicationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    applicationName: z
      .string()
      .regex(/^[ -~]*$/)
      .min(1)
      .max(100)
      .meta({ description: 'The name of the web application.' }),
    applicationDescription: z
      .string()
      .regex(/^[ -~]*$/)
      .min(1)
      .max(2048)
      .meta({ description: 'An optional description of the web application.' })
      .exactOptional(),
    clientToken: z
      .string()
      .regex(/^[a-zA-Z0-9-_]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
      })
      .exactOptional(),
    roleArn: z
      .string()
      .regex(/^arn:[!-~]+$/)
      .min(1)
      .max(1600)
      .meta({
        description:
          '<p>The ARN of the role that the web application assumes when it interacts with AWS IoT Core.</p> <note> <p>The name of the role must be in the form <code>AWSIotFleetHub_<i>random_string</i> </code>.</p> </note>',
      }),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'A set of key/value pairs that you can use to manage the web application resource.',
      })
      .exactOptional(),
  }),
  response: CreateApplicationResponseSchema,
})

export const getApplicationsApplicationIdHandler = defineHandler({
  param: z.object({
    applicationId: z
      .string()
      .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
      .length(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeApplicationResponseSchema,
})

export const deleteApplicationsApplicationIdHandler = defineHandler({
  param: z.object({
    applicationId: z
      .string()
      .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
      .length(36),
  }),
  query: z.object({
    clientToken: z
      .string()
      .regex(/^[a-zA-Z0-9-_]+$/)
      .min(1)
      .max(64)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteApplicationResponseSchema,
})

export const patchApplicationsApplicationIdHandler = defineHandler({
  param: z.object({
    applicationId: z
      .string()
      .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
      .length(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    applicationName: z
      .string()
      .regex(/^[ -~]*$/)
      .min(1)
      .max(100)
      .meta({ description: 'The name of the web application.' })
      .exactOptional(),
    applicationDescription: z
      .string()
      .regex(/^[ -~]*$/)
      .min(1)
      .max(2048)
      .meta({ description: 'An optional description of the web application.' })
      .exactOptional(),
    clientToken: z
      .string()
      .regex(/^[a-zA-Z0-9-_]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
      })
      .exactOptional(),
  }),
  response: UpdateApplicationResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'The new or modified tags for the resource.' }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})
