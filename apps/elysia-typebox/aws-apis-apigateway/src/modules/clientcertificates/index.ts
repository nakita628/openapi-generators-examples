import { Elysia, t } from 'elysia'
import {
  BadRequestExceptionSchema,
  ClientCertificateSchema,
  ClientCertificatesSchema,
  ConflictExceptionSchema,
  LimitExceededExceptionSchema,
  ListOfClientCertificateSchema,
  MapOfStringToStringSchema,
  NotFoundExceptionSchema,
  OpSchema,
  PatchOperationSchema,
  StringSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { ClientcertificatesModel } from './model'

export const clientcertificates = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ClientCertificate: ClientCertificateSchema,
    ClientCertificates: ClientCertificatesSchema,
    ConflictException: ConflictExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListOfClientCertificate: ListOfClientCertificateSchema,
    MapOfStringToString: MapOfStringToStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    Op: OpSchema,
    PatchOperation: PatchOperationSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/clientcertificates/:clientcertificate_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ClientcertificatesModel.GetClientCertificateParams,
    headers: ClientcertificatesModel.GetClientCertificateHeaders,
    response: {
      200: 'ClientCertificate',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Gets information about the current ClientCertificate resource.',
      operationId: 'GetClientCertificate',
    },
  })
  .delete('/clientcertificates/:clientcertificate_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ClientcertificatesModel.DeleteClientCertificateParams,
    headers: ClientcertificatesModel.DeleteClientCertificateHeaders,
    response: {
      202: t.Void(),
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'NotFoundException',
      483: 'UnauthorizedException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Deletes the ClientCertificate resource.',
      operationId: 'DeleteClientCertificate',
    },
  })
  .patch('/clientcertificates/:clientcertificate_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ClientcertificatesModel.UpdateClientCertificateParams,
    headers: ClientcertificatesModel.UpdateClientCertificateHeaders,
    body: ClientcertificatesModel.UpdateClientCertificateBody,
    response: {
      200: 'ClientCertificate',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Changes information about an ClientCertificate resource.',
      operationId: 'UpdateClientCertificate',
    },
  })
  .get('/clientcertificates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ClientcertificatesModel.GetClientCertificatesQuery,
    headers: ClientcertificatesModel.GetClientCertificatesHeaders,
    response: {
      200: 'ClientCertificates',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Gets a collection of ClientCertificate resources.',
      operationId: 'GetClientCertificates',
    },
  })
  .post('/clientcertificates', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ClientcertificatesModel.GenerateClientCertificateHeaders,
    body: ClientcertificatesModel.GenerateClientCertificateBody,
    response: {
      201: 'ClientCertificate',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'UnauthorizedException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Generates a ClientCertificate resource.',
      operationId: 'GenerateClientCertificate',
    },
  })
