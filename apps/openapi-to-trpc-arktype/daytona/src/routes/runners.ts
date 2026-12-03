import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateRunnerResponseSchema,
  CreateRunnerSchema,
  RunnerFullSchema,
  RunnerHealthcheckSchema,
  RunnerSchema,
  RunnerSnapshotDtoSchema,
} from '../components'

const t = initTRPC.create()

export const runnersRouter = t.router({
  getRunners: t.procedure
    .input(type({ 'regionId?': 'string' }))
    .output(type(RunnerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRunners: t.procedure
    .input(CreateRunnerSchema)
    .output(CreateRunnerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRunnersMe: t.procedure.output(RunnerFullSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRunnersBySandboxSandboxId: t.procedure
    .input(type({ sandboxId: 'string' }))
    .output(RunnerFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRunnersBySnapshotRef: t.procedure
    .input(type({ ref: 'string' }))
    .output(type(RunnerSnapshotDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRunnersId: t.procedure
    .input(type({ id: 'string' }))
    .output(RunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRunnersId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRunnersIdFull: t.procedure
    .input(type({ id: 'string' }))
    .output(RunnerFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRunnersIdScheduling: t.procedure
    .input(type({ id: 'string' }))
    .output(RunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRunnersIdDraining: t.procedure
    .input(type({ id: 'string' }))
    .output(RunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRunnersHealthcheck: t.procedure.input(RunnerHealthcheckSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
