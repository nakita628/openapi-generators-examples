import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ClusterStatusResponseSchema,
  HealthCheckResponseSchema,
  TaskDeleteResponseSchema,
  TaskResponseSchema,
  TaskSchema,
  TasksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1StatusCluster: t.procedure.output(ClusterStatusResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Health: t.procedure.output(HealthCheckResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Tasks: t.procedure.output(TasksResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Tasks: t.procedure
    .input(type({ 'run?': "'now' | 'inspect'", task: TaskSchema }))
    .output(TaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TasksName: t.procedure
    .input(type({ name: 'string' }))
    .output(TaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TasksName: t.procedure
    .input(type({ name: 'string' }))
    .output(TaskDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
