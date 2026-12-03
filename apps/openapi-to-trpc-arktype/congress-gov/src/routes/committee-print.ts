import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CommitteePrintDetailSchema,
  CommitteePrintDetailTextSchema,
  CommitteePrintSchema,
} from '../components'

const t = initTRPC.create()

export const committeePrintRouter = t.router({
  getCommitteePrint: t.procedure
    .input(
      type({
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    )
    .output(CommitteePrintSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteePrintCongress: t.procedure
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
    .output(CommitteePrintSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteePrintCongressChamber: t.procedure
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
    .output(CommitteePrintSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteePrintCongressChamberJacketNumber: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        chamber: "'house' | 'senate' | 'joint'",
        jacketNumber: 'number.integer',
        'format?': "'xml' | 'json'",
      }),
    )
    .output(CommitteePrintDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteePrintCongressChamberJacketNumberText: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        chamber: "'house' | 'senate' | 'joint'",
        jacketNumber: 'number.integer',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(CommitteePrintDetailTextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
