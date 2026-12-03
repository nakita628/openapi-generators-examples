import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AuditManagerArnSchema,
  ControlMetadataSchema,
  ControlMetadataListSchema,
  ControlNameSchema,
  ControlSourcesSchema,
  InternalServerExceptionSchema,
  ListControlsResponseSchema,
  TimestampSchema,
  TokenSchema,
  UUIDSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ControlsControltypeModel } from './model'

export const controlsControltype = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AuditManagerArn: AuditManagerArnSchema,
    ControlMetadata: ControlMetadataSchema,
    ControlMetadataList: ControlMetadataListSchema,
    ControlName: ControlNameSchema,
    ControlSources: ControlSourcesSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListControlsResponse: ListControlsResponseSchema,
    Timestamp: TimestampSchema,
    Token: TokenSchema,
    UUID: UUIDSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/controls#controlType', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ControlsControltypeModel.ListControlsQuery,
    headers: ControlsControltypeModel.ListControlsHeaders,
    response: {
      200: 'ListControlsResponse',
      480: 'AccessDeniedException',
      481: 'ValidationException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: ' Returns a list of controls from Audit Manager. ',
      operationId: 'ListControls',
    },
  })
