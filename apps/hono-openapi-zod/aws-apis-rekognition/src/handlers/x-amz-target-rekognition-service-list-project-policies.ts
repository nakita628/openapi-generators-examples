import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerErrorSchema,
  ThrottlingExceptionSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidPaginationTokenExceptionSchema,
  ListProjectPoliciesResponseSchema,
  ListProjectPoliciesRequestSchema,
} from '../components'

export const xAmzTargetRekognitionServiceListProjectPoliciesHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.ListProjectPolicies',
  describeRoute({
    operationId: 'ListProjectPolicies',
    description:
      '<p>Gets a list of the project policies attached to a project.</p> <p>To attach a project policy to a project, call <a>PutProjectPolicy</a>. To remove a project policy from a project, call <a>DeleteProjectPolicy</a>.</p> <p>This operation requires permissions to perform the <code>rekognition:ListProjectPolicies</code> action.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListProjectPoliciesResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '482': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '485': {
        description: 'ProvisionedThroughputExceededException',
        content: {
          'application/json': { schema: resolver(ProvisionedThroughputExceededExceptionSchema) },
        },
      },
      '486': {
        description: 'InvalidPaginationTokenException',
        content: {
          'application/json': { schema: resolver(InvalidPaginationTokenExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('RekognitionService.ListProjectPolicies'),
    }),
  ),
  validator('json', ListProjectPoliciesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
