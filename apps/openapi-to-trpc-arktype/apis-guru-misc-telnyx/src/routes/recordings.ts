import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaginationMetaSchema, RecordingSchema } from '../components'

const t = initTRPC.create()

export const recordingsRouter = t.router({
  getRecordings: t.procedure
    .input(
      type({
        'filter[conference_id]?': 'string',
        'filter[created_at][gte]?': 'string',
        'filter[created_at][lte]?': 'string',
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'data?': type(RecordingSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecordingsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': RecordingSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
