import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      catalog: v.pipe(v.string(), v.regex(/^[a-zA-Z]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
      entityId: v.pipe(v.string(), v.regex(/^[\w\-]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
    }),
  ),
  validator(
    'header',
    v.partial(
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
  ),
  (c) => { throw new Error('Not implemented') },
)
