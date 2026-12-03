import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BusinessItemResourceCollectionSchema,
  BusinessItemResourceSchema,
  HouseSchema,
  LaidPaperTypeSchema,
  LayingBodyResourceCollectionSchema,
  ParliamentaryProcessSchema,
  ProcedureDetailsResourceSchema,
  ProcedureResourceCollectionSchema,
  ProposedNegativeStatutoryInstrumentResourceCollectionSchema,
  ProposedNegativeStatutoryInstrumentResourceSchema,
  StatutoryInstrumentResourceCollectionSchema,
  StatutoryInstrumentResourceSchema,
  StatutoryInstrumentTypeSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1BusinessItemId: t.procedure
    .input(type({ id: 'string', 'LaidPaper?': LaidPaperTypeSchema }))
    .output(BusinessItemResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LayingBody: t.procedure.output(LayingBodyResourceCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Procedure: t.procedure.output(ProcedureResourceCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ProcedureId: t.procedure
    .input(type({ id: 'string' }))
    .output(ProcedureDetailsResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProposedNegativeStatutoryInstrument: t.procedure
    .input(
      type({
        'Name?': 'string',
        'RecommendedForProcedureChange?': 'boolean',
        'DepartmentId?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
        'LayingBodyId?': type('string').and(/^[a-zA-Z0-9]{8}$/),
        'Skip?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
        'Take?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
      }),
    )
    .output(ProposedNegativeStatutoryInstrumentResourceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProposedNegativeStatutoryInstrumentId: t.procedure
    .input(type({ id: 'string' }))
    .output(ProposedNegativeStatutoryInstrumentResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItems: t.procedure
    .input(type({ id: 'string' }))
    .output(BusinessItemResourceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatutoryInstrument: t.procedure
    .input(
      type({
        'Name?': 'string',
        'StatutoryInstrumentType?': StatutoryInstrumentTypeSchema,
        'ScheduledDebate?': 'boolean',
        'MotionToStop?': 'boolean',
        'ConcernsRaisedByCommittee?': 'boolean',
        'ParliamentaryProcessConcluded?': ParliamentaryProcessSchema,
        'DepartmentId?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
        'LayingBodyId?': type('string').and(/^[a-zA-Z0-9]{8}$/),
        'House?': HouseSchema,
        'Skip?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
        'Take?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
      }),
    )
    .output(StatutoryInstrumentResourceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatutoryInstrumentId: t.procedure
    .input(type({ id: 'string' }))
    .output(StatutoryInstrumentResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatutoryInstrumentIdBusinessItems: t.procedure
    .input(type({ id: 'string' }))
    .output(BusinessItemResourceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
