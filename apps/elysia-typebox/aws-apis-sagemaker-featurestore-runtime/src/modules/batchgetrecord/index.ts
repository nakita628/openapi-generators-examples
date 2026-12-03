import { Elysia } from 'elysia'
import {
  AccessForbiddenSchema,
  BatchGetRecordErrorSchema,
  BatchGetRecordErrorsSchema,
  BatchGetRecordIdentifierSchema,
  BatchGetRecordResponseSchema,
  BatchGetRecordResultDetailSchema,
  BatchGetRecordResultDetailsSchema,
  FeatureGroupNameSchema,
  FeatureNameSchema,
  FeatureNamesSchema,
  FeatureValueSchema,
  InternalFailureSchema,
  MessageSchema,
  RecordSchema,
  RecordIdentifiersSchema,
  ServiceUnavailableSchema,
  UnprocessedIdentifiersSchema,
  ValidationErrorSchema,
  ValueAsStringSchema,
} from '../../components/schemas'
import { BatchgetrecordModel } from './model'

export const batchgetrecord = new Elysia()
  .model({
    AccessForbidden: AccessForbiddenSchema,
    BatchGetRecordError: BatchGetRecordErrorSchema,
    BatchGetRecordErrors: BatchGetRecordErrorsSchema,
    BatchGetRecordIdentifier: BatchGetRecordIdentifierSchema,
    BatchGetRecordResponse: BatchGetRecordResponseSchema,
    BatchGetRecordResultDetail: BatchGetRecordResultDetailSchema,
    BatchGetRecordResultDetails: BatchGetRecordResultDetailsSchema,
    FeatureGroupName: FeatureGroupNameSchema,
    FeatureName: FeatureNameSchema,
    FeatureNames: FeatureNamesSchema,
    FeatureValue: FeatureValueSchema,
    InternalFailure: InternalFailureSchema,
    Message: MessageSchema,
    Record: RecordSchema,
    RecordIdentifiers: RecordIdentifiersSchema,
    ServiceUnavailable: ServiceUnavailableSchema,
    UnprocessedIdentifiers: UnprocessedIdentifiersSchema,
    ValidationError: ValidationErrorSchema,
    ValueAsString: ValueAsStringSchema,
  })
  .post('/BatchGetRecord', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BatchgetrecordModel.BatchGetRecordHeaders,
    body: BatchgetrecordModel.BatchGetRecordBody,
    response: {
      200: 'BatchGetRecordResponse',
      480: 'ValidationError',
      481: 'InternalFailure',
      482: 'ServiceUnavailable',
      483: 'AccessForbidden',
    },
    detail: {
      tags: [],
      description: 'Retrieves a batch of <code>Records</code> from a <code>FeatureGroup</code>.',
      operationId: 'BatchGetRecord',
    },
  })
