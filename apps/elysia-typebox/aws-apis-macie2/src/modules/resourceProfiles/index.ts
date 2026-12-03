import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DataIdentifierTypeSchema,
  DetectionSchema,
  InternalServerExceptionSchema,
  ListResourceProfileArtifactsResponseSchema,
  ListResourceProfileDetectionsResponseSchema,
  ResourceNotFoundExceptionSchema,
  ResourceProfileArtifactSchema,
  ServiceQuotaExceededExceptionSchema,
  SuppressDataIdentifierSchema,
  ThrottlingExceptionSchema,
  UpdateResourceProfileDetectionsResponseSchema,
  ValidationExceptionSchema,
  BooleanSchema,
  ListOfDetectionSchema,
  ListOfResourceProfileArtifactSchema,
  LongSchema,
  StringSchema,
} from '../../components/schemas'
import { ResourceProfilesModel } from './model'

export const resourceProfiles = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DataIdentifierType: DataIdentifierTypeSchema,
    Detection: DetectionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListResourceProfileArtifactsResponse: ListResourceProfileArtifactsResponseSchema,
    ListResourceProfileDetectionsResponse: ListResourceProfileDetectionsResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceProfileArtifact: ResourceProfileArtifactSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    SuppressDataIdentifier: SuppressDataIdentifierSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateResourceProfileDetectionsResponse: UpdateResourceProfileDetectionsResponseSchema,
    ValidationException: ValidationExceptionSchema,
    Boolean: BooleanSchema,
    ListOfDetection: ListOfDetectionSchema,
    ListOfResourceProfileArtifact: ListOfResourceProfileArtifactSchema,
    Long: LongSchema,
    String: StringSchema,
  })
  .get('/resource-profiles/artifacts#resourceArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ResourceProfilesModel.ListResourceProfileArtifactsQuery,
    headers: ResourceProfilesModel.ListResourceProfileArtifactsHeaders,
    response: {
      200: 'ListResourceProfileArtifactsResponse',
      480: 'ResourceNotFoundException',
      481: 'ThrottlingException',
      482: 'ValidationException',
      483: 'InternalServerException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves information about objects that were selected from an S3 bucket for automated sensitive data discovery.',
      operationId: 'ListResourceProfileArtifacts',
    },
  })
  .get('/resource-profiles/detections#resourceArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ResourceProfilesModel.ListResourceProfileDetectionsQuery,
    headers: ResourceProfilesModel.ListResourceProfileDetectionsHeaders,
    response: {
      200: 'ListResourceProfileDetectionsResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ServiceQuotaExceededException',
      483: 'AccessDeniedException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves information about the types and amount of sensitive data that Amazon Macie found in an S3 bucket.',
      operationId: 'ListResourceProfileDetections',
    },
  })
  .patch('/resource-profiles/detections#resourceArn', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ResourceProfilesModel.UpdateResourceProfileDetectionsQuery,
    headers: ResourceProfilesModel.UpdateResourceProfileDetectionsHeaders,
    body: ResourceProfilesModel.UpdateResourceProfileDetectionsBody,
    response: {
      200: 'UpdateResourceProfileDetectionsResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ServiceQuotaExceededException',
      483: 'AccessDeniedException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Updates the sensitivity scoring settings for an S3 bucket.',
      operationId: 'UpdateResourceProfileDetections',
    },
  })
