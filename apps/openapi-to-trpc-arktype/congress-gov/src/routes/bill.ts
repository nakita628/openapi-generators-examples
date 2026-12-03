import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActionsSchema,
  AmendmentsSchema,
  BillDetailSchema,
  BillSchema,
  BillSummariesSchema,
  CoSponsorSchema,
  CommitteeSchema,
  RelatedBillsSchema,
  SubjectsSchema,
  TextSchema,
  TitlesSchema,
} from '../components'

const t = initTRPC.create()

export const billRouter = t.router({
  getBill: t.procedure
    .input(
      type({
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    )
    .output(BillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongress: t.procedure
    .input(
      type({
        congress: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    )
    .output(BillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillType: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    )
    .output(BillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumber: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
        billNumber: 'number.integer >= 1',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    )
    .output(BillDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberActions: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
        billNumber: 'number.integer >= 1',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    )
    .output(ActionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberAmendments: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
        billNumber: 'number.integer >= 1',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    )
    .output(AmendmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberCommittees: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
        billNumber: 'number.integer >= 1',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(CommitteeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberCosponsors: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
        billNumber: 'number.integer >= 1',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
        'sort?': 'string',
      }),
    )
    .output(CoSponsorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberRelatedbills: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
        billNumber: 'number.integer >= 1',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(RelatedBillsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberSubjects: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
        billNumber: 'number.integer >= 1',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    )
    .output(SubjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberSummaries: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
        billNumber: 'number.integer >= 1',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(BillSummariesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberText: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
        billNumber: 'number.integer >= 1',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(TextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberTitles: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
        billNumber: 'number.integer >= 1',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    )
    .output(TitlesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
