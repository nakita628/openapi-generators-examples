import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionRecordHandlerProgressHandler = new Hono()
  .get(
    '/#Action=RecordHandlerProgress',
    tbValidator(
      'query',
      Type.Object({
        BearerToken: Type.String({ minLength: 1, maxLength: 128 }),
        OperationStatus: Type.Union([
          Type.Literal('PENDING'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('SUCCESS'),
          Type.Literal('FAILED'),
        ]),
        CurrentOperationStatus: Type.Optional(
          Type.Union([
            Type.Literal('PENDING'),
            Type.Literal('IN_PROGRESS'),
            Type.Literal('SUCCESS'),
            Type.Literal('FAILED'),
          ]),
        ),
        StatusMessage: Type.Optional(Type.String({ maxLength: 1024 })),
        ErrorCode: Type.Optional(
          Type.Union([
            Type.Literal('NotUpdatable'),
            Type.Literal('InvalidRequest'),
            Type.Literal('AccessDenied'),
            Type.Literal('InvalidCredentials'),
            Type.Literal('AlreadyExists'),
            Type.Literal('NotFound'),
            Type.Literal('ResourceConflict'),
            Type.Literal('Throttling'),
            Type.Literal('ServiceLimitExceeded'),
            Type.Literal('NotStabilized'),
            Type.Literal('GeneralServiceException'),
            Type.Literal('ServiceInternalError'),
            Type.Literal('NetworkFailure'),
            Type.Literal('InternalFailure'),
            Type.Literal('InvalidTypeConfiguration'),
            Type.Literal('HandlerInternalFailure'),
            Type.Literal('NonCompliant'),
            Type.Literal('Unknown'),
            Type.Literal('UnsupportedTarget'),
          ]),
        ),
        ResourceModel: Type.Optional(Type.String({ minLength: 1, maxLength: 16384 })),
        ClientRequestToken: Type.Optional(
          Type.String({ pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
        ),
        Action: Type.Literal('RecordHandlerProgress'),
        Version: Type.Literal('2010-05-15'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=RecordHandlerProgress',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('RecordHandlerProgress'),
        Version: Type.Literal('2010-05-15'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
