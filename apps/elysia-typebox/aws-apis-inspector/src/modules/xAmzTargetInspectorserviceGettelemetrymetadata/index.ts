import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  GetTelemetryMetadataRequestSchema,
  GetTelemetryMetadataResponseSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  LongSchema,
  MessageTypeSchema,
  NoSuchEntityExceptionSchema,
  TelemetryMetadataSchema,
  TelemetryMetadataListSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceGettelemetrymetadataModel } from './model'

export const xAmzTargetInspectorserviceGettelemetrymetadata = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    GetTelemetryMetadataRequest: GetTelemetryMetadataRequestSchema,
    GetTelemetryMetadataResponse: GetTelemetryMetadataResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Long: LongSchema,
    MessageType: MessageTypeSchema,
    NoSuchEntityException: NoSuchEntityExceptionSchema,
    TelemetryMetadata: TelemetryMetadataSchema,
    TelemetryMetadataList: TelemetryMetadataListSchema,
  })
  .post('/#X-Amz-Target=InspectorService.GetTelemetryMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetInspectorserviceGettelemetrymetadataModel.GetTelemetryMetadataHeaders,
    body: 'GetTelemetryMetadataRequest',
    response: {
      200: 'GetTelemetryMetadataResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'AccessDeniedException',
      483: 'NoSuchEntityException',
    },
    detail: {
      tags: [],
      description: 'Information about the data that is collected for the specified assessment run.',
      operationId: 'GetTelemetryMetadata',
    },
  })
