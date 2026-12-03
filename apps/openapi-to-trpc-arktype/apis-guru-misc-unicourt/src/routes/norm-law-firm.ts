import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssociatedNormAttorneyResponseSchema,
  AssociatedNormJudgeResponseSchema,
  AssociatedNormPartyResponseSchema,
  CaseCountAnalyticsByNormLawFirmResponseSchema,
  NormLawFirmSchema,
} from '../components'

const t = initTRPC.create()

export const normLawFirmRouter = t.router({
  getNormLawFirmNormLawFirmId: t.procedure
    .input(
      type({
        normLawFirmId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(NormLawFirmSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormLawFirmNormLawFirmIdAssociatedNormAttorneys: t.procedure
    .input(
      type({
        normLawFirmId: type('string').narrow(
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
  getNormLawFirmNormLawFirmIdAssociatedNormJudges: t.procedure
    .input(
      type({
        normLawFirmId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
        'q?': type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        pageNumber: 'number.integer >= 1',
      }),
    )
    .output(AssociatedNormJudgeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormLawFirmNormLawFirmIdAssociatedNormParties: t.procedure
    .input(
      type({
        normLawFirmId: type('string').narrow(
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
  getNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirm: t.procedure
    .input(
      type({
        normLawFirmId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
        'q?': type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        pageNumber: 'number.integer >= 1',
      }),
    )
    .output(CaseCountAnalyticsByNormLawFirmResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
