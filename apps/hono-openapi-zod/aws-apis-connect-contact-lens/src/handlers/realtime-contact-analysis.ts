import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ListRealtimeContactAnalysisSegmentsResponseSchema,
  InvalidRequestExceptionSchema,
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  ThrottlingExceptionSchema,
} from '../components'

export const realtimeContactAnalysisHandler = new Hono().post(
  '/realtime-contact-analysis/analysis-segments',
  describeRoute({
    operationId: 'ListRealtimeContactAnalysisSegments',
    description: 'Provides a list of analysis segments for a real-time analysis session.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(ListRealtimeContactAnalysisSegmentsResponseSchema),
          },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '484': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
    }),
  ),
  validator(
    'json',
    z.object({
      InstanceId: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(256)
        .meta({ description: 'The identifier of the Amazon Connect instance.' }),
      ContactId: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(256)
        .meta({ description: 'The identifier of the contact.' }),
      MaxResults: z
        .int()
        .min(1)
        .max(100)
        .meta({ description: 'The maximimum number of results to return per page.' })
        .exactOptional(),
      NextToken: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(131070)
        .meta({
          description:
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
