import { Elysia } from 'elysia'
import {
  ARNSchema,
  CreateLegalHoldOutputSchema,
  DateRangeSchema,
  GetLegalHoldOutputSchema,
  InvalidParameterValueExceptionSchema,
  LegalHoldSchema,
  LegalHoldStatusSchema,
  LegalHoldsListSchema,
  LimitExceededExceptionSchema,
  ListLegalHoldsOutputSchema,
  ListRecoveryPointsByLegalHoldOutputSchema,
  MissingParameterValueExceptionSchema,
  RecoveryPointMemberSchema,
  RecoveryPointSelectionSchema,
  RecoveryPointsListSchema,
  ResourceIdentifiersSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagValueSchema,
  VaultNamesSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { LegalHoldsModel } from './model'

export const legalHolds = new Elysia()
  .model({
    ARN: ARNSchema,
    CreateLegalHoldOutput: CreateLegalHoldOutputSchema,
    DateRange: DateRangeSchema,
    GetLegalHoldOutput: GetLegalHoldOutputSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    LegalHold: LegalHoldSchema,
    LegalHoldStatus: LegalHoldStatusSchema,
    LegalHoldsList: LegalHoldsListSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListLegalHoldsOutput: ListLegalHoldsOutputSchema,
    ListRecoveryPointsByLegalHoldOutput: ListRecoveryPointsByLegalHoldOutputSchema,
    MissingParameterValueException: MissingParameterValueExceptionSchema,
    RecoveryPointMember: RecoveryPointMemberSchema,
    RecoveryPointSelection: RecoveryPointSelectionSchema,
    RecoveryPointsList: RecoveryPointsListSchema,
    ResourceIdentifiers: ResourceIdentifiersSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    TagValue: TagValueSchema,
    VaultNames: VaultNamesSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .get('/legal-holds', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: LegalHoldsModel.ListLegalHoldsQuery,
    headers: LegalHoldsModel.ListLegalHoldsHeaders,
    response: {
      200: 'ListLegalHoldsOutput',
      480: 'InvalidParameterValueException',
      481: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description: 'This action returns metadata about active and previous legal holds.',
      operationId: 'ListLegalHolds',
    },
  })
  .post('/legal-holds', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: LegalHoldsModel.CreateLegalHoldHeaders,
    body: LegalHoldsModel.CreateLegalHoldBody,
    response: {
      200: 'CreateLegalHoldOutput',
      480: 'InvalidParameterValueException',
      481: 'MissingParameterValueException',
      482: 'ServiceUnavailableException',
      483: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'This action creates a legal hold on a recovery point (backup). A legal hold is a restraint on altering or deleting a backup until an authorized user cancels the legal hold. Any actions to delete or disassociate a recovery point will fail with an error if one or more active legal holds are on the recovery point.',
      operationId: 'CreateLegalHold',
    },
  })
  .get('/legal-holds/:legalHoldId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: LegalHoldsModel.GetLegalHoldParams,
    headers: LegalHoldsModel.GetLegalHoldHeaders,
    response: {
      200: 'GetLegalHoldOutput',
      480: 'InvalidParameterValueException',
      481: 'MissingParameterValueException',
      482: 'ServiceUnavailableException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'This action returns details for a specified legal hold. The details are the body of a legal hold in JSON format, in addition to metadata.',
      operationId: 'GetLegalHold',
    },
  })
  .get('/legal-holds/:legalHoldId/recovery-points', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: LegalHoldsModel.ListRecoveryPointsByLegalHoldParams,
    query: LegalHoldsModel.ListRecoveryPointsByLegalHoldQuery,
    headers: LegalHoldsModel.ListRecoveryPointsByLegalHoldHeaders,
    response: {
      200: 'ListRecoveryPointsByLegalHoldOutput',
      480: 'InvalidParameterValueException',
      481: 'MissingParameterValueException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'This action returns recovery point ARNs (Amazon Resource Names) of the specified legal hold.',
      operationId: 'ListRecoveryPointsByLegalHold',
    },
  })
