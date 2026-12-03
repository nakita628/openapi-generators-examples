import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RecordSchema } from '../components'

const t = initTRPC.create()

export const recordsRouter = t.router({
  getRecordsRecordIdFormat: t.procedure
    .input(type({ record_id: 'number.integer', format: "'json' | 'xml'", 'fields?': 'string' }))
    .output(RecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecordsRecordIdMoreLikeThisFormat: t.procedure
    .input(
      type({
        record_id: 'number.integer',
        format: "'json' | 'xml'",
        'fields?': 'string',
        'mlt_fields?': 'string',
        'filtering?': 'string',
      }),
    )
    .output(
      type({
        'page?': type('number.integer').describe('Current page.'),
        'per_page?': type('number.integer').describe(
          'Requested amount of records shown per page of results.',
        ),
        'records?': type(RecordSchema).array(),
        'request_url?': type('string').describe('The URL of current page of results.'),
        'result_count?': type('number.integer').describe(
          'Total number of matching search results.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
