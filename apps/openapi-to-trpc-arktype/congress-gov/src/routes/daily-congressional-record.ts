import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DailyCongressionalRecordArticlesSchema,
  DailyCongressionalRecordIssueSchema,
  DailyCongressionalRecordSchema,
} from '../components'

const t = initTRPC.create()

export const dailyCongressionalRecordRouter = t.router({
  getDailyCongressionalRecord: t.procedure
    .input(
      type({
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(DailyCongressionalRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDailyCongressionalRecordVolumeNumber: t.procedure
    .input(
      type({
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        volumeNumber: 'number.integer',
      }),
    )
    .output(DailyCongressionalRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDailyCongressionalRecordVolumeNumberIssueNumber: t.procedure
    .input(
      type({
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        volumeNumber: 'number.integer',
        issueNumber: 'number.integer',
      }),
    )
    .output(DailyCongressionalRecordIssueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDailyCongressionalRecordVolumeNumberIssueNumberArticles: t.procedure
    .input(
      type({
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        volumeNumber: 'number.integer',
        issueNumber: 'number.integer',
      }),
    )
    .output(DailyCongressionalRecordArticlesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
