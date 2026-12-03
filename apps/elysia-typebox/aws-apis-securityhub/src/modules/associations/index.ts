import { Elysia } from 'elysia'
import {
  AssociationStatusSchema,
  BatchGetStandardsControlAssociationsResponseSchema,
  BatchUpdateStandardsControlAssociationsResponseSchema,
  InternalExceptionSchema,
  InvalidAccessExceptionSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  NonEmptyStringSchema,
  RelatedRequirementsListSchema,
  StandardsControlArnListSchema,
  StandardsControlAssociationDetailSchema,
  StandardsControlAssociationDetailsSchema,
  StandardsControlAssociationIdSchema,
  StandardsControlAssociationUpdateSchema,
  TimestampSchema,
  UnprocessedErrorCodeSchema,
  UnprocessedStandardsControlAssociationSchema,
  UnprocessedStandardsControlAssociationUpdateSchema,
  UnprocessedStandardsControlAssociationUpdatesSchema,
  UnprocessedStandardsControlAssociationsSchema,
} from '../../components/schemas'
import { AssociationsModel } from './model'

export const associations = new Elysia()
  .model({
    AssociationStatus: AssociationStatusSchema,
    BatchGetStandardsControlAssociationsResponse:
      BatchGetStandardsControlAssociationsResponseSchema,
    BatchUpdateStandardsControlAssociationsResponse:
      BatchUpdateStandardsControlAssociationsResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidAccessException: InvalidAccessExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    RelatedRequirementsList: RelatedRequirementsListSchema,
    StandardsControlArnList: StandardsControlArnListSchema,
    StandardsControlAssociationDetail: StandardsControlAssociationDetailSchema,
    StandardsControlAssociationDetails: StandardsControlAssociationDetailsSchema,
    StandardsControlAssociationId: StandardsControlAssociationIdSchema,
    StandardsControlAssociationUpdate: StandardsControlAssociationUpdateSchema,
    Timestamp: TimestampSchema,
    UnprocessedErrorCode: UnprocessedErrorCodeSchema,
    UnprocessedStandardsControlAssociation: UnprocessedStandardsControlAssociationSchema,
    UnprocessedStandardsControlAssociationUpdate:
      UnprocessedStandardsControlAssociationUpdateSchema,
    UnprocessedStandardsControlAssociationUpdates:
      UnprocessedStandardsControlAssociationUpdatesSchema,
    UnprocessedStandardsControlAssociations: UnprocessedStandardsControlAssociationsSchema,
  })
  .post('/associations/batchGet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AssociationsModel.BatchGetStandardsControlAssociationsHeaders,
    body: AssociationsModel.BatchGetStandardsControlAssociationsBody,
    response: {
      200: 'BatchGetStandardsControlAssociationsResponse',
      480: 'InternalException',
      481: 'LimitExceededException',
      482: 'InvalidAccessException',
      483: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        ' For a batch of security controls and standards, identifies whether each control is currently enabled or disabled in a standard. ',
      operationId: 'BatchGetStandardsControlAssociations',
    },
  })
  .patch('/associations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AssociationsModel.BatchUpdateStandardsControlAssociationsHeaders,
    body: AssociationsModel.BatchUpdateStandardsControlAssociationsBody,
    response: {
      200: 'BatchUpdateStandardsControlAssociationsResponse',
      480: 'InternalException',
      481: 'LimitExceededException',
      482: 'InvalidAccessException',
      483: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        ' For a batch of security controls and standards, this operation updates the enablement status of a control in a standard. ',
      operationId: 'BatchUpdateStandardsControlAssociations',
    },
  })
