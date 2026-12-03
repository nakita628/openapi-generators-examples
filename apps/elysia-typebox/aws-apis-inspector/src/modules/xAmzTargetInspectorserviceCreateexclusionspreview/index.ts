import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  CreateExclusionsPreviewRequestSchema,
  CreateExclusionsPreviewResponseSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  NoSuchEntityExceptionSchema,
  PreviewGenerationInProgressExceptionSchema,
  ServiceTemporarilyUnavailableExceptionSchema,
  UUIDSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceCreateexclusionspreviewModel } from './model'

export const xAmzTargetInspectorserviceCreateexclusionspreview = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    CreateExclusionsPreviewRequest: CreateExclusionsPreviewRequestSchema,
    CreateExclusionsPreviewResponse: CreateExclusionsPreviewResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NoSuchEntityException: NoSuchEntityExceptionSchema,
    PreviewGenerationInProgressException: PreviewGenerationInProgressExceptionSchema,
    ServiceTemporarilyUnavailableException: ServiceTemporarilyUnavailableExceptionSchema,
    UUID: UUIDSchema,
  })
  .post('/#X-Amz-Target=InspectorService.CreateExclusionsPreview', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetInspectorserviceCreateexclusionspreviewModel.CreateExclusionsPreviewHeaders,
    body: 'CreateExclusionsPreviewRequest',
    response: {
      200: 'CreateExclusionsPreviewResponse',
      480: 'InvalidInputException',
      481: 'PreviewGenerationInProgressException',
      482: 'InternalException',
      483: 'AccessDeniedException',
      484: 'NoSuchEntityException',
      485: 'ServiceTemporarilyUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Starts the generation of an exclusions preview for the specified assessment template. The exclusions preview lists the potential exclusions (ExclusionPreview) that Inspector can detect before it runs the assessment. ',
      operationId: 'CreateExclusionsPreview',
    },
  })
