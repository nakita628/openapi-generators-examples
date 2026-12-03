import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  QueueJobResponseDtoSchema,
  QueueJobStatusSchema,
  QueueNameSchema,
  QueueResponseDtoSchema,
} from '../components'

const t = initTRPC.create()

export const queuesRouter = t.router({
  getQueues: t.procedure.output(type(QueueResponseDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQueuesName: t.procedure
    .input(type({ name: QueueNameSchema }))
    .output(QueueResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueuesName: t.procedure
    .input(
      type({
        name: QueueNameSchema,
        'isPaused?': type('boolean').describe('Whether to pause the queue'),
      }),
    )
    .output(QueueResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesNameJobs: t.procedure
    .input(type({ name: QueueNameSchema, 'status?': type(QueueJobStatusSchema).array() }))
    .output(type(QueueJobResponseDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueuesNameJobs: t.procedure
    .input(
      type({
        name: QueueNameSchema,
        'failed?': type('boolean').describe(
          'If true, will also remove failed jobs from the queue.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
