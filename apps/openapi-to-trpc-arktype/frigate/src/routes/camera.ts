import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cameraRouter = t.router({
  putCameraCameraNameSetFeatureSubCommand: t.procedure
    .input(
      type({
        camera_name: 'string',
        feature: 'string',
        sub_command: 'string | null',
        value: type('string').describe('The value to set for the feature'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCameraCameraNameSetFeature: t.procedure
    .input(
      type({
        camera_name: 'string',
        feature: 'string',
        'sub_command?': 'string | null',
        value: type('string').describe('The value to set for the feature'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
