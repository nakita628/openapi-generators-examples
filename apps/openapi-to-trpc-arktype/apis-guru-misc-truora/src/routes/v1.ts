import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BehaviourOutputSchema,
  CheckDetailsOutputSchema,
  CheckOutputSchema,
  ChecksOutputSchema,
  ContinuousCheckSchema,
  DatabaseSchema,
  GetContiuousCheckHistoryOutputSchema,
  HookOutputSchema,
  HookSchema,
  ListContinuousChecksOutputSchema,
  ReportOutputSchema,
  ReportsOutputSchema,
  ScoreConfigOutputSchema,
  ScoreConfigsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Behavior: t.procedure.output(BehaviourOutputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Checks: t.procedure
    .input(type({ 'start_key?': 'string', 'report_id?': 'string' }))
    .output(ChecksOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Checks: t.procedure.output(CheckOutputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ChecksHealth: t.procedure
    .input(
      type({
        'country?': 'string',
        'unixTimestampSeconds?': 'string',
        'unixtimezoneOffsetSeconds?': 'string',
      }),
    )
    .output(type(DatabaseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChecksCheckId: t.procedure
    .input(type({ check_id: 'string' }))
    .output(CheckOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChecksCheckIdDetails: t.procedure
    .input(type({ check_id: 'string', 'start_key?': 'string', 'lang?': 'string' }))
    .output(CheckDetailsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChecksCheckIdPdf: t.procedure
    .input(type({ 'lang?': 'string', check_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChecksCheckIdPdf: t.procedure.input(type({ check_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Config: t.procedure
    .input(type({ 'start_key?': 'string' }))
    .output(ScoreConfigsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Config: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Config: t.procedure.output(ScoreConfigOutputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV1Config: t.procedure
    .input(
      type({
        type: 'string',
        'country?': "'BR' | 'CL' | 'CO' | 'CR' | 'EC' | 'MX' | 'PE' | 'ALL'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContinuousChecks: t.procedure.output(ListContinuousChecksOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ContinuousChecks: t.procedure.output(ContinuousCheckSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ContinuousChecksContinuousCheckId: t.procedure
    .input(type({ continuous_check_id: 'number' }))
    .output(ContinuousCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ContinuousChecksContinuousCheckId: t.procedure
    .input(type({ continuous_check_id: 'number' }))
    .output(ContinuousCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContinuousChecksContinuousCheckIdHistory: t.procedure
    .input(type({ continuous_check_id: 'string' }))
    .output(GetContiuousCheckHistoryOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Hooks: t.procedure.output(HookOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Hooks: t.procedure.output(HookSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1HooksHookId: t.procedure.input(type({ hook_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV1HooksHookId: t.procedure
    .input(type({ hook_id: 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Reports: t.procedure
    .input(type({ 'start_key?': 'string', 'username?': 'string' }))
    .output(ReportsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Reports: t.procedure.output(ReportOutputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ReportsReportId: t.procedure
    .input(type({ report_id: 'string' }))
    .output(ReportOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReportsReportIdUpload: t.procedure
    .input(type({ report_id: 'string' }))
    .output(ReportOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
