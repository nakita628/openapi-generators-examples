import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssociatedNormAttorneyResponseSchema,
  AssociatedNormLawFirmResponseSchema,
  AssociatedNormPartyResponseSchema,
  NormJudgeSchema,
} from '../components'

const t = initTRPC.create()

export const normJudgeRouter = t.router({
  getNormJudgeNormJudgeId: t.procedure
    .input(
      type({
        normJudgeId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(NormJudgeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormJudgeNormJudgeIdAssociatedNormAttorneys: t.procedure
    .input(
      type({
        normJudgeId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
        'q?': type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        pageNumber: 'number.integer >= 1',
      }),
    )
    .output(AssociatedNormAttorneyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormJudgeNormJudgeIdAssociatedNormLawFirms: t.procedure
    .input(
      type({
        normJudgeId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
        'q?': type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        pageNumber: 'number.integer >= 1',
      }),
    )
    .output(AssociatedNormLawFirmResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormJudgeNormJudgeIdAssociatedNormParties: t.procedure
    .input(
      type({
        normJudgeId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
        'q?': type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        pageNumber: 'number.integer >= 1',
      }),
    )
    .output(AssociatedNormPartyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
