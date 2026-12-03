import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DependencyAccessDeniedExceptionSchema,
  AccessDeniedExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  NoSuchResourceExceptionSchema,
  IllegalArgumentExceptionSchema,
  QuotaExceededExceptionSchema,
  RequestServiceQuotaIncreaseResponseSchema,
  RequestServiceQuotaIncreaseRequestSchema,
  ResourceAlreadyExistsExceptionSchema,
  InvalidResourceStateExceptionSchema,
} from '../components'

export const xAmzTargetServiceQuotasV20190624RequestServiceQuotaIncreaseHandler = new Hono().post(
  '/#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease',
  describeRoute({
    operationId: 'RequestServiceQuotaIncrease',
    description: 'Submits a quota increase request for the specified quota.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(RequestServiceQuotaIncreaseResponseSchema) },
        },
      },
      '480': {
        description: 'DependencyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(DependencyAccessDeniedExceptionSchema) },
        },
      },
      '481': {
        description: 'QuotaExceededException',
        content: { 'application/json': { schema: resolver(QuotaExceededExceptionSchema) } },
      },
      '482': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '484': {
        description: 'NoSuchResourceException',
        content: { 'application/json': { schema: resolver(NoSuchResourceExceptionSchema) } },
      },
      '485': {
        description: 'IllegalArgumentException',
        content: { 'application/json': { schema: resolver(IllegalArgumentExceptionSchema) } },
      },
      '486': {
        description: 'InvalidResourceStateException',
        content: { 'application/json': { schema: resolver(InvalidResourceStateExceptionSchema) } },
      },
      '487': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '488': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ServiceQuotasV20190624.RequestServiceQuotaIncrease'",
    }),
  ),
  validator('json', RequestServiceQuotaIncreaseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
