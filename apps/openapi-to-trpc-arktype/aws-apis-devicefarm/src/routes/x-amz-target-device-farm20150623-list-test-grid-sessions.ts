import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DateTimeSchema,
  DeviceFarmArnSchema,
  ListTestGridSessionsResultSchema,
  TestGridSessionStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListTestGridSessionsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListTestGridSessions: t.procedure
    .input(
      type({
        'maxResult?': 'string',
        'nextToken?': 'string',
        projectArn: type(DeviceFarmArnSchema).and(
          type('unknown').describe('ARN of a <a>TestGridProject</a>.'),
        ),
        'status?': type(TestGridSessionStatusSchema).and(
          type('unknown').describe('Return only sessions in this state.'),
        ),
        'creationTimeAfter?': type(DateTimeSchema).and(
          type('unknown').describe('Return only sessions created after this time.'),
        ),
        'creationTimeBefore?': type(DateTimeSchema).and(
          type('unknown').describe('Return only sessions created before this time.'),
        ),
        'endTimeAfter?': type(DateTimeSchema).and(
          type('unknown').describe('Return only sessions that ended after this time.'),
        ),
        'endTimeBefore?': type(DateTimeSchema).and(
          type('unknown').describe('Return only sessions that ended before this time.'),
        ),
      }),
    )
    .output(ListTestGridSessionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
