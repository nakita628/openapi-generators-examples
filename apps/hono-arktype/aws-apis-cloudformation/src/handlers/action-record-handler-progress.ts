import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionRecordHandlerProgressHandler = new Hono()
  .get(
    '/#Action=RecordHandlerProgress',
    sValidator(
      'query',
      type({
        BearerToken: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        OperationStatus: "'PENDING' | 'IN_PROGRESS' | 'SUCCESS' | 'FAILED'",
        'CurrentOperationStatus?': "'PENDING' | 'IN_PROGRESS' | 'SUCCESS' | 'FAILED'",
        'StatusMessage?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'ErrorCode?': type.enumerated(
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
        ),
        'ResourceModel?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
        'ClientRequestToken?': type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        Action: "'RecordHandlerProgress'",
        Version: "'2010-05-15'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=RecordHandlerProgress',
    sValidator('query', type({ Action: "'RecordHandlerProgress'", Version: "'2010-05-15'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
