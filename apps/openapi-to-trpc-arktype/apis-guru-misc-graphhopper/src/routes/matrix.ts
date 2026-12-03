import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  JobIdSchema,
  MatrixRequestSchema,
  MatrixResponseSchema,
  SymmetricalMatrixRequestSchema,
  VehicleProfileIdSchema,
} from '../components'

const t = initTRPC.create()

export const matrixRouter = t.router({
  getMatrix: t.procedure
    .input(
      type({
        'point?': 'string[]',
        'from_point?': 'string[]',
        'to_point?': 'string[]',
        'point_hint?': 'string[]',
        'from_point_hint?': 'string[]',
        'to_point_hint?': 'string[]',
        'snap_prevention?': 'string[]',
        'curbside?': type("'any' | 'right' | 'left'").array(),
        'from_curbside?': type("'any' | 'right' | 'left'").array(),
        'to_curbside?': type("'any' | 'right' | 'left'").array(),
        'out_array?': 'string[]',
        'vehicle?': VehicleProfileIdSchema,
        'fail_fast?': 'boolean',
        'turn_costs?': 'boolean',
      }),
    )
    .output(MatrixResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMatrix: t.procedure
    .input(type(MatrixRequestSchema).or(SymmetricalMatrixRequestSchema))
    .output(MatrixResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMatrixCalculate: t.procedure
    .input(type(MatrixRequestSchema).or(SymmetricalMatrixRequestSchema))
    .output(JobIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMatrixSolutionJobId: t.procedure
    .input(type({ jobId: 'string' }))
    .output(MatrixResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
