import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServiceExceptionSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  DescribeEntityResponseSchema,
  ResourceNotSupportedExceptionSchema,
} from '../components'

export const describeEntityCatalogEntityIdHandler = new Hono().get(
  '/DescribeEntity#catalog&entityId',
  describeRoute({
    operationId: 'DescribeEntity',
    description: 'Returns the metadata and content of the entity.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeEntityResponseSchema) } },
      },
      '480': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotSupportedException',
        content: { 'application/json': { schema: resolver(ResourceNotSupportedExceptionSchema) } },
      },
      '484': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '485': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({
      catalog: z
        .string()
        .regex(/^[a-zA-Z]+$/)
        .min(1)
        .max(64),
      entityId: z
        .string()
        .regex(/^[\w\-]+$/)
        .min(1)
        .max(255),
    }),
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
  (c) => { throw new Error('Not implemented') },
)
