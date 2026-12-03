import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  ListServicePipelineProvisionedResourcesOutputSchema,
  ListServicePipelineProvisionedResourcesInputSchema,
} from '../components'

export const xAmzTargetAwsProton20200720ListServicePipelineProvisionedResourcesHandler =
  new Hono().post(
    '/#X-Amz-Target=AwsProton20200720.ListServicePipelineProvisionedResources',
    describeRoute({
      operationId: 'ListServicePipelineProvisionedResources',
      description: 'List provisioned resources for a service and pipeline with details.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(ListServicePipelineProvisionedResourcesOutputSchema),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator('query', v.partial(v.object({ nextToken: v.string() }))),
    validator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('AwsProton20200720.ListServicePipelineProvisionedResources'),
      }),
    ),
    validator('json', ListServicePipelineProvisionedResourcesInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
