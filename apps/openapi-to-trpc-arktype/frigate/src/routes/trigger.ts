import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TriggerTypeSchema } from '../components'

const t = initTRPC.create()

export const triggerRouter = t.router({
  postTriggerEmbedding: t.procedure
    .input(
      type({
        camera_name: 'string',
        name: 'string',
        type: TriggerTypeSchema,
        data: 'string',
        'threshold?': 'number >= 0 & number <= 1',
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTriggerEmbeddingCameraNameName: t.procedure
    .input(
      type({
        camera_name: 'string',
        name: 'string',
        type: TriggerTypeSchema,
        data: 'string',
        'threshold?': 'number >= 0 & number <= 1',
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTriggerEmbeddingCameraNameName: t.procedure
    .input(type({ camera_name: 'string', name: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
