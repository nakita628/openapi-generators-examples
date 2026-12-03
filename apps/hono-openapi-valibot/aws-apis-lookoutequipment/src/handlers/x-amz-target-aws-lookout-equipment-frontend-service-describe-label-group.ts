import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeLabelGroupResponseSchema,
  DescribeLabelGroupRequestSchema,
} from '../components'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceDescribeLabelGroupHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabelGroup',
    describeRoute({
      operationId: 'DescribeLabelGroup',
      description: ' Returns information about the label group. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeLabelGroupResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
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
        'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.DescribeLabelGroup'),
      }),
    ),
    validator('json', DescribeLabelGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
