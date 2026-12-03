import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SchemasTrainingResponseSchema } from '../components'

const t = initTRPC.create()

export const trainingsRouter = t.router({
  getTrainings: t.procedure
    .output(
      type({
        'next?': type('string | null').describe('URL to the next page of results'),
        'previous?': type('string | null').describe('URL to the previous page of results'),
        'results?': type(SchemasTrainingResponseSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrainingsTrainingId: t.procedure
    .input(type({ training_id: 'string' }))
    .output(SchemasTrainingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrainingsTrainingIdCancel: t.procedure
    .input(type({ training_id: 'string' }))
    .output(SchemasTrainingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
