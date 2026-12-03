import { Elysia } from 'elysia'
import {
  BatchGetSecurityControlsResponseSchema,
  ControlStatusSchema,
  InternalExceptionSchema,
  InvalidAccessExceptionSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  ListSecurityControlDefinitionsResponseSchema,
  NextTokenSchema,
  NonEmptyStringSchema,
  RegionAvailabilityStatusSchema,
  SecurityControlSchema,
  SecurityControlDefinitionSchema,
  SecurityControlDefinitionsSchema,
  SecurityControlsSchema,
  SeverityRatingSchema,
  UnprocessedErrorCodeSchema,
  UnprocessedSecurityControlSchema,
  UnprocessedSecurityControlsSchema,
} from '../../components/schemas'
import { SecuritycontrolsModel } from './model'

export const securitycontrols = new Elysia()
  .model({
    BatchGetSecurityControlsResponse: BatchGetSecurityControlsResponseSchema,
    ControlStatus: ControlStatusSchema,
    InternalException: InternalExceptionSchema,
    InvalidAccessException: InvalidAccessExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListSecurityControlDefinitionsResponse: ListSecurityControlDefinitionsResponseSchema,
    NextToken: NextTokenSchema,
    NonEmptyString: NonEmptyStringSchema,
    RegionAvailabilityStatus: RegionAvailabilityStatusSchema,
    SecurityControl: SecurityControlSchema,
    SecurityControlDefinition: SecurityControlDefinitionSchema,
    SecurityControlDefinitions: SecurityControlDefinitionsSchema,
    SecurityControls: SecurityControlsSchema,
    SeverityRating: SeverityRatingSchema,
    UnprocessedErrorCode: UnprocessedErrorCodeSchema,
    UnprocessedSecurityControl: UnprocessedSecurityControlSchema,
    UnprocessedSecurityControls: UnprocessedSecurityControlsSchema,
  })
  .post('/securityControls/batchGet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SecuritycontrolsModel.BatchGetSecurityControlsHeaders,
    body: SecuritycontrolsModel.BatchGetSecurityControlsBody,
    response: {
      200: 'BatchGetSecurityControlsResponse',
      480: 'InternalException',
      481: 'LimitExceededException',
      482: 'InvalidAccessException',
      483: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        ' Provides details about a batch of security controls for the current Amazon Web Services account and Amazon Web Services Region. ',
      operationId: 'BatchGetSecurityControls',
    },
  })
  .get('/securityControls/definitions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SecuritycontrolsModel.ListSecurityControlDefinitionsQuery,
    headers: SecuritycontrolsModel.ListSecurityControlDefinitionsHeaders,
    response: {
      200: 'ListSecurityControlDefinitionsResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description: ' Lists all of the security controls that apply to a specified standard. ',
      operationId: 'ListSecurityControlDefinitions',
    },
  })
