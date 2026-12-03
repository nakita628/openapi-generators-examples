import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CheckSchema,
  ChecksSchema,
  FluxResponseSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  PostCheckSchema,
} from '../components'

const t = initTRPC.create()

export const checksRouter = t.router({
  getChecks: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        orgID: 'string',
      }),
    )
    .output(ChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChecks: t.procedure
    .input(PostCheckSchema)
    .output(CheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecksCheckID: t.procedure
    .input(type({ checkID: 'string' }))
    .output(CheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecksCheckID: t.procedure
    .input(type({ checkID: 'string', body: CheckSchema }))
    .output(CheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChecksCheckID: t.procedure.input(type({ checkID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchChecksCheckID: t.procedure
    .input(
      type({
        checkID: 'string',
        'description?': 'string',
        'name?': 'string',
        'status?': "'active' | 'inactive'",
      }),
    )
    .output(CheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecksCheckIDLabels: t.procedure
    .input(type({ checkID: 'string' }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChecksCheckIDLabels: t.procedure
    .input(type({ checkID: 'string', 'labelID?': 'string' }))
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChecksCheckIDLabelsLabelID: t.procedure
    .input(type({ checkID: 'string', labelID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecksCheckIDQuery: t.procedure
    .input(type({ checkID: 'string' }))
    .output(FluxResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
