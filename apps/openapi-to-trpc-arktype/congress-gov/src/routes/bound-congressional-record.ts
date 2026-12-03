import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BoundCongressionalRecordSchema } from '../components'

const t = initTRPC.create()

export const boundCongressionalRecordRouter = t.router({
  getBoundCongressionalRecord: t.procedure
    .input(
      type({
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(BoundCongressionalRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoundCongressionalRecordYear: t.procedure
    .input(
      type({
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        year: 'number.integer',
      }),
    )
    .output(BoundCongressionalRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoundCongressionalRecordYearMonth: t.procedure
    .input(
      type({
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        year: 'number.integer',
        month: 'number.integer',
      }),
    )
    .output(BoundCongressionalRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoundCongressionalRecordYearMonthDay: t.procedure
    .input(
      type({
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        year: 'number.integer',
        month: 'number.integer',
        day: 'number.integer',
      }),
    )
    .output(BoundCongressionalRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
