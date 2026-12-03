import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionRecordHandlerProgressRouter = t.router({
  getActionRecordHandlerProgress: t.procedure
    .input(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRecordHandlerProgress: t.procedure
    .input(type({ Action: "'RecordHandlerProgress'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
