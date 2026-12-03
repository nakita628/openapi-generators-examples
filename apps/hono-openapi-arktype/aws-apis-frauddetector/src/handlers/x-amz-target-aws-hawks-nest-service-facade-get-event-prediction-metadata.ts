import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  GetEventPredictionMetadataResultSchema,
  GetEventPredictionMetadataRequestSchema,
} from '../components'

export const xAmzTargetAwsHawksNestServiceFacadeGetEventPredictionMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetEventPredictionMetadata',
  describeRoute({
    operationId: 'GetEventPredictionMetadata',
    description:
      ' Gets details of the past fraud predictions for the specified event ID, event type, detector ID, and detector version ID that was generated in the specified time period. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetEventPredictionMetadataResultSchema) },
        },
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
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '484': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'x-amz-target': "'AWSHawksNestServiceFacade.GetEventPredictionMetadata'",
    }),
  ),
  validator('json', GetEventPredictionMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
