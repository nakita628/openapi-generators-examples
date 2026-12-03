import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EdgejobsEdgeJobCreateFromFileContentPayloadSchema,
  EdgejobsEdgeJobFileResponseSchema,
  EdgejobsFileResponseSchema,
  EdgejobsTaskContainerSchema,
  PortainerEdgeGroupSchema,
  PortainerEdgeJobSchema,
} from '../components'

const t = initTRPC.create()

export const edgeJobsRouter = t.router({
  getEdgeJobs: t.procedure.output(type(PortainerEdgeJobSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEdgeJobsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(PortainerEdgeJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEdgeJobsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'CronExpression?': 'string',
        'EdgeGroups?': 'number.integer[]',
        'Endpoints?': 'number.integer[]',
        'FileContent?': 'string',
        'Name?': 'string',
        'Recurring?': 'boolean',
      }),
    )
    .output(PortainerEdgeJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEdgeJobsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEdgeJobsIdFile: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(EdgejobsEdgeJobFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeJobsIdTasks: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(EdgejobsTaskContainerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeJobsIdTasksTaskIDLogs: t.procedure
    .input(type({ id: 'number.integer', taskID: 'number.integer' }))
    .output(EdgejobsFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEdgeJobsIdTasksTaskIDLogs: t.procedure
    .input(type({ id: 'number.integer', taskID: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEdgeJobsIdTasksTaskIDLogs: t.procedure
    .input(type({ id: 'number.integer', taskID: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEdgeJobsCreateFile: t.procedure.output(PortainerEdgeGroupSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEdgeJobsCreateString: t.procedure
    .input(EdgejobsEdgeJobCreateFromFileContentPayloadSchema)
    .output(PortainerEdgeGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
