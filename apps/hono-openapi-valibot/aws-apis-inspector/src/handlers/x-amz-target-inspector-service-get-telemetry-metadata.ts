import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('InspectorService.GetTelemetryMetadata'),
    }),
  ),
  validator('json', GetTelemetryMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
