import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CommitteeBillsSchema,
  CommitteeDetailSchema,
  CommitteeHouseCommunicationSchema,
  CommitteeNominationsSchema,
  CommitteeReportsSchema,
  CommitteeSenateCommunicationSchema,
  CommitteesSchema,
} from '../components'

const t = initTRPC.create()

export const committeeRouter = t.router({
  getCommittee: t.procedure
    .input(
      type({
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    )
    .output(CommitteesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamber: t.procedure
    .input(
      type({
        chamber: "'house' | 'senate' | 'joint'",
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    )
    .output(CommitteesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCongress: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    )
    .output(CommitteesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCongressChamber: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        chamber: "'house' | 'senate' | 'joint'",
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    )
    .output(CommitteesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCode: t.procedure
    .input(
      type({
        chamber: "'house' | 'senate' | 'joint'",
        committeeCode: 'string',
        'format?': "'xml' | 'json'",
      }),
    )
    .output(CommitteeDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCongressChamberCommitteeCode: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        chamber: "'house' | 'senate' | 'joint'",
        committeeCode: 'string',
        'format?': "'xml' | 'json'",
      }),
    )
    .output(CommitteeDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCodeBills: t.procedure
    .input(
      type({
        chamber: "'house' | 'senate' | 'joint'",
        committeeCode: 'string',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    )
    .output(CommitteeBillsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCodeReports: t.procedure
    .input(
      type({
        chamber: "'house' | 'senate' | 'joint'",
        committeeCode: 'string',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    )
    .output(CommitteeReportsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCodeNominations: t.procedure
    .input(
      type({
        chamber: "'house' | 'senate' | 'joint'",
        committeeCode: 'string',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(CommitteeNominationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCodeHouseCommunication: t.procedure
    .input(
      type({
        chamber: 'string',
        committeeCode: 'string',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(CommitteeHouseCommunicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCodeSenateCommunication: t.procedure
    .input(
      type({
        chamber: 'string',
        committeeCode: 'string',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(CommitteeSenateCommunicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
