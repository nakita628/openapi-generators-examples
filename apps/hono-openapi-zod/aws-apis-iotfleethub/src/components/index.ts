import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const IdSchema = z
  .string()
  .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
  .length(36)
  .meta({ ref: 'Id' })

export type Id = z.infer<typeof IdSchema>

export const ArnSchema = z
  .string()
  .regex(/^arn:[!-~]+$/)
  .min(1)
  .max(1600)
  .meta({ ref: 'Arn' })

export type Arn = z.infer<typeof ArnSchema>

export const CreateApplicationResponseSchema = z
  .object({
    applicationId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The unique Id of the web application.' }),
    ),
    applicationArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the web application.' }),
    ),
  })
  .meta({ ref: 'CreateApplicationResponse' })

export type CreateApplicationResponse = z.infer<typeof CreateApplicationResponseSchema>

export const TagValueSchema = z.string().min(1).max(256).meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const InvalidRequestExceptionSchema = z.any().meta({ ref: 'InvalidRequestException' })

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const InternalFailureExceptionSchema = z.any().meta({ ref: 'InternalFailureException' })

export type InternalFailureException = z.infer<typeof InternalFailureExceptionSchema>

export const ThrottlingExceptionSchema = z.any().meta({ ref: 'ThrottlingException' })

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const LimitExceededExceptionSchema = z.any().meta({ ref: 'LimitExceededException' })

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const DeleteApplicationResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteApplicationResponse' })

export type DeleteApplicationResponse = z.infer<typeof DeleteApplicationResponseSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const NameSchema = z
  .string()
  .regex(/^[ -~]*$/)
  .min(1)
  .max(100)
  .meta({ ref: 'Name' })

export type Name = z.infer<typeof NameSchema>

export const DescriptionSchema = z
  .string()
  .regex(/^[ -~]*$/)
  .min(1)
  .max(2048)
  .meta({ ref: 'Description' })

export type Description = z.infer<typeof DescriptionSchema>

export const UrlSchema = z
  .string()
  .regex(/^https\:\/\/\S+$/)
  .min(1)
  .max(256)
  .meta({ ref: 'Url' })

export type Url = z.infer<typeof UrlSchema>

export const ApplicationStateSchema = z
  .enum(['CREATING', 'DELETING', 'ACTIVE', 'CREATE_FAILED', 'DELETE_FAILED'])
  .meta({ ref: 'ApplicationState' })

export type ApplicationState = z.infer<typeof ApplicationStateSchema>

export const TimestampSchema = z.int().meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const SsoClientIdSchema = z.string().meta({ ref: 'SsoClientId' })

export type SsoClientId = z.infer<typeof SsoClientIdSchema>

export const ErrorMessageSchema = z.string().meta({ ref: 'ErrorMessage' })

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema).meta({ ref: 'TagMap' })

export type TagMap = z.infer<typeof TagMapSchema>

export const DescribeApplicationResponseSchema = z
  .object({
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
            description:
              'A message indicating why the <code>DescribeApplication</code> API failed.',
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
  .meta({ ref: 'DescribeApplicationResponse' })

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
  .meta({ ref: 'ApplicationSummary' })

export type ApplicationSummary = z.infer<typeof ApplicationSummarySchema>

export const ApplicationSummariesSchema = z
  .array(ApplicationSummarySchema)
  .meta({ ref: 'ApplicationSummaries' })

export type ApplicationSummaries = z.infer<typeof ApplicationSummariesSchema>

export const NextTokenSchema = z
  .string()
  .regex(/^[A-Za-z0-9+\/=]+$/)
  .min(1)
  .max(2048)
  .meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListApplicationsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListApplicationsResponse' })

export type ListApplicationsResponse = z.infer<typeof ListApplicationsResponseSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The list of tags assigned to the resource.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)
  .meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateApplicationResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateApplicationResponse' })

export type UpdateApplicationResponse = z.infer<typeof UpdateApplicationResponseSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ClientRequestTokenSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_]+$/)
  .min(1)
  .max(64)
  .meta({ ref: 'ClientRequestToken' })

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const CreateApplicationRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateApplicationRequest' })

export type CreateApplicationRequest = z.infer<typeof CreateApplicationRequestSchema>

export const DeleteApplicationRequestSchema = z.object({}).meta({ ref: 'DeleteApplicationRequest' })

export type DeleteApplicationRequest = z.infer<typeof DeleteApplicationRequestSchema>

export const DescribeApplicationRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeApplicationRequest' })

export type DescribeApplicationRequest = z.infer<typeof DescribeApplicationRequestSchema>

export const ListApplicationsRequestSchema = z.object({}).meta({ ref: 'ListApplicationsRequest' })

export type ListApplicationsRequest = z.infer<typeof ListApplicationsRequestSchema>

export const ResourceArnSchema = z.string().meta({ ref: 'ResourceArn' })

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z
  .object({
    tags: z.intersection(
      TagMapSchema,
      z.any().meta({ description: 'The new or modified tags for the resource.' }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({}).meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateApplicationRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateApplicationRequest' })

export type UpdateApplicationRequest = z.infer<typeof UpdateApplicationRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
