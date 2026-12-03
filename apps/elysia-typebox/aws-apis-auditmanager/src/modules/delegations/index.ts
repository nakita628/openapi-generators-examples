import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AssessmentNameSchema,
  DelegationMetadataSchema,
  DelegationMetadataListSchema,
  DelegationStatusSchema,
  GetDelegationsResponseSchema,
  IamArnSchema,
  InternalServerExceptionSchema,
  NonEmptyStringSchema,
  TimestampSchema,
  TokenSchema,
  UUIDSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DelegationsModel } from './model'

export const delegations = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AssessmentName: AssessmentNameSchema,
    DelegationMetadata: DelegationMetadataSchema,
    DelegationMetadataList: DelegationMetadataListSchema,
    DelegationStatus: DelegationStatusSchema,
    GetDelegationsResponse: GetDelegationsResponseSchema,
    IamArn: IamArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    Timestamp: TimestampSchema,
    Token: TokenSchema,
    UUID: UUIDSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/delegations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DelegationsModel.GetDelegationsQuery,
    headers: DelegationsModel.GetDelegationsHeaders,
    response: {
      200: 'GetDelegationsResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: ' Returns a list of delegations from an audit owner to a delegate. ',
      operationId: 'GetDelegations',
    },
  })
