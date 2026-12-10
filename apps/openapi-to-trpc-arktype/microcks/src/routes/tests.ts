import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CounterSchema,
  RequestResponsePairSchema,
  TestCaseResultSchema,
  TestRequestSchema,
  TestResultSchema,
  UnidirectionalEventSchema,
} from '../components'

const t = initTRPC.create()

export const testsRouter = t.router({
  postTests: t.procedure
    .input(TestRequestSchema)
    .output(TestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestsServiceServiceId: t.procedure
    .input(type({ serviceId: 'string' }))
    .output(type(TestResultSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestsServiceServiceIdCount: t.procedure
    .input(type({ serviceId: 'string' }))
    .output(CounterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestsId: t.procedure
    .input(type({ id: 'string' }))
    .output(TestResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestsIdMessagesTestCaseId: t.procedure
    .input(type({ id: 'string', testCaseId: 'string' }))
    .output(type(RequestResponsePairSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTestsIdTestCaseResult: t.procedure
    .input(
      type({
        id: 'string',
        operationName: type('string').describe('Name of related operation for this TestCase'),
      }),
    )
    .output(TestCaseResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestsIdEventsTestCaseId: t.procedure
    .input(type({ id: 'string', testCaseId: 'string' }))
    .output(type(UnidirectionalEventSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
