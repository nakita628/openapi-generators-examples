import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  FeaturedResultsConflictExceptionSchema,
  UpdateFeaturedResultsSetResponseSchema,
  UpdateFeaturedResultsSetRequestSchema,
} from '../components'

export const xAmzTargetAwsKendraFrontendServiceUpdateFeaturedResultsSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.UpdateFeaturedResultsSet',
  describeRoute({
    operationId: 'UpdateFeaturedResultsSet',
    description:
      'Updates a set of featured results. Features results are placed above all other results for certain queries. You map specific queries to specific documents for featuring in the results. If a query contains an exact match of a query, then one or more specific documents are featured in the search results.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateFeaturedResultsSetResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'FeaturedResultsConflictException',
        content: {
          'application/json': { schema: resolver(FeaturedResultsConflictExceptionSchema) },
        },
      },
      '483': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '484': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '485': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': z.literal('AWSKendraFrontendService.UpdateFeaturedResultsSet'),
    }),
  ),
  validator('json', UpdateFeaturedResultsSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
