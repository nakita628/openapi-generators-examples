import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ScreenshotPayloadSchema,
  ScreenshotTestResponseSchema,
  StartScreenshotSuccessSchema,
  ZippedScreenshotsSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  post: t.procedure
    .input(ScreenshotPayloadSchema)
    .output(StartScreenshotSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestId: t.procedure
    .input(type({ test_id: 'string' }))
    .output(ScreenshotTestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestIdZip: t.procedure
    .input(type({ test_id: 'string' }))
    .output(ZippedScreenshotsSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
