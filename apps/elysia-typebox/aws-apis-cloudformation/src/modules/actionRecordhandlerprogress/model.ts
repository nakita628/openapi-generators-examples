import { t, type UnwrapSchema } from 'elysia'

export const ActionRecordhandlerprogressModel = {
  GET_RecordHandlerProgressQuery: t.Object({
    BearerToken: t.String({ minLength: 1, maxLength: 128 }),
    OperationStatus: t.UnionEnum(['PENDING', 'IN_PROGRESS', 'SUCCESS', 'FAILED'], {
      default: undefined,
    }),
    CurrentOperationStatus: t.Optional(
      t.UnionEnum(['PENDING', 'IN_PROGRESS', 'SUCCESS', 'FAILED'], { default: undefined }),
    ),
    StatusMessage: t.Optional(t.String({ maxLength: 1024 })),
    ErrorCode: t.Optional(
      t.UnionEnum(
        [
          'NotUpdatable',
          'InvalidRequest',
          'AccessDenied',
          'InvalidCredentials',
          'AlreadyExists',
          'NotFound',
          'ResourceConflict',
          'Throttling',
          'ServiceLimitExceeded',
          'NotStabilized',
          'GeneralServiceException',
          'ServiceInternalError',
          'NetworkFailure',
          'InternalFailure',
          'InvalidTypeConfiguration',
          'HandlerInternalFailure',
          'NonCompliant',
          'Unknown',
          'UnsupportedTarget',
        ],
        { default: undefined },
      ),
    ),
    ResourceModel: t.Optional(t.String({ minLength: 1, maxLength: 16384 })),
    ClientRequestToken: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
    ),
    Action: t.Literal('RecordHandlerProgress'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_RecordHandlerProgressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RecordHandlerProgressQuery: t.Object({
    Action: t.Literal('RecordHandlerProgress'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_RecordHandlerProgressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRecordhandlerprogressModel = {
  [k in keyof typeof ActionRecordhandlerprogressModel]: UnwrapSchema<
    (typeof ActionRecordhandlerprogressModel)[k]
  >
}
