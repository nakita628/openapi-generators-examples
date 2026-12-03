import { Elysia, t } from 'elysia'
import {
  ForbiddenExceptionSchema,
  GetConnectionResponseSchema,
  GoneExceptionSchema,
  IdentitySchema,
  LimitExceededExceptionSchema,
  PayloadTooLargeExceptionSchema,
  StringSchema,
  TimestampIso8601Schema,
} from '../../components/schemas'
import { ConnectionsModel } from './model'

export const connections = new Elysia()
  .model({
    ForbiddenException: ForbiddenExceptionSchema,
    GetConnectionResponse: GetConnectionResponseSchema,
    GoneException: GoneExceptionSchema,
    Identity: IdentitySchema,
    LimitExceededException: LimitExceededExceptionSchema,
    PayloadTooLargeException: PayloadTooLargeExceptionSchema,
    String: StringSchema,
    TimestampIso8601: TimestampIso8601Schema,
  })
  .get('/@connections/:connectionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.GetConnectionParams,
    headers: ConnectionsModel.GetConnectionHeaders,
    response: {
      200: 'GetConnectionResponse',
      480: 'GoneException',
      481: 'LimitExceededException',
      482: 'ForbiddenException',
    },
    detail: {
      tags: [],
      description: 'Get information about the connection with the provided id.',
      operationId: 'GetConnection',
    },
  })
  .post('/@connections/:connectionId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.PostToConnectionParams,
    headers: ConnectionsModel.PostToConnectionHeaders,
    body: ConnectionsModel.PostToConnectionBody,
    response: {
      200: t.Void(),
      480: 'GoneException',
      481: 'LimitExceededException',
      482: 'PayloadTooLargeException',
      483: 'ForbiddenException',
    },
    detail: {
      tags: [],
      description: 'Sends the provided data to the specified connection.',
      operationId: 'PostToConnection',
    },
  })
  .delete('/@connections/:connectionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.DeleteConnectionParams,
    headers: ConnectionsModel.DeleteConnectionHeaders,
    response: {
      204: t.Void(),
      480: 'GoneException',
      481: 'LimitExceededException',
      482: 'ForbiddenException',
    },
    detail: {
      tags: [],
      description: 'Delete the connection with the provided id.',
      operationId: 'DeleteConnection',
    },
  })
