import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  AccessDeniedExceptionSchema,
  NoSuchEntityExceptionSchema,
  GetTelemetryMetadataResponseSchema,
  GetTelemetryMetadataRequestSchema,
} from '../components'

export const xAmzTargetInspectorServiceGetTelemetryMetadataHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.GetTelemetryMetadata',
  describeRoute({
    operationId: 'GetTelemetryMetadata',
    description: 'Information about the data that is collected for the specified assessment run.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetTelemetryMetadataResponseSchema) } },
      },
      '480': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'NoSuchEntityException',
        content: { 'application/json': { schema: resolver(NoSuchEntityExceptionSchema) } },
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
      'x-amz-target': "'InspectorService.GetTelemetryMetadata'",
    }),
  ),
  validator('json', GetTelemetryMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
