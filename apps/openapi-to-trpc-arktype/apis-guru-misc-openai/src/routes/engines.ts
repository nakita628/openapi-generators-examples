import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateSearchResponseSchema, EngineSchema, ListEnginesResponseSchema } from '../components'

const t = initTRPC.create()

export const enginesRouter = t.router({
  getEngines: t.procedure.output(ListEnginesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEnginesEngineId: t.procedure
    .input(type({ engine_id: 'string' }))
    .output(EngineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnginesEngineIdSearch: t.procedure
    .input(
      type({
        engine_id: 'string',
        'documents?': type(type('string[]').and(type('1 <= unknown[] <= 200')))
          .or('null')
          .describe(
            'Up to 200 documents to search over, provided as a list of strings.\n\nThe maximum document length (in tokens) is 2034 minus the number of tokens in the query.\n\nYou should specify either `documents` or a `file`, but not both.\n',
          ),
        'file?': type('string | null').describe(
          'The ID of an uploaded file that contains documents to search over.\n\nYou should specify either `documents` or a `file`, but not both.\n',
        ),
        'max_rerank?': type('number.integer >= 1 | null').describe(
          'The maximum number of documents to be re-ranked and returned by search.\n\nThis flag only takes effect when `file` is set.\n',
        ),
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Query to search against the documents.'),
        'return_metadata?': type('boolean | null').describe(
          'A special boolean flag for showing metadata. If set to `true`, each document entry in the returned JSON will contain a "metadata" field.\n\nThis flag only takes effect when `file` is set.\n',
        ),
        'user?': type('string').describe(
          'A unique identifier representing your end-user, which can help OpenAI to monitor and detect abuse. [Learn more](/docs/guides/safety-best-practices/end-user-ids).\n',
        ),
      }),
    )
    .output(CreateSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
