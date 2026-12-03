import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SearchResponseSchema,
  SuggestResponseSchema,
  UploadDocumentsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const _20130101Router = t.router({
  get20130101SearchFormatSdkPrettyTrueQ: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'expr?': 'string',
        'facet?': 'string',
        'fq?': 'string',
        'highlight?': 'string',
        'partial?': 'boolean',
        q: 'string',
        'q.options?': 'string',
        'q.parser?': "'simple' | 'structured' | 'lucene' | 'dismax'",
        'return?': 'string',
        'size?': 'number.integer',
        'sort?': 'string',
        'start?': 'number.integer',
        'stats?': 'string',
        format: "'sdk'",
        pretty: "'true'",
      }),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130101SuggestFormatSdkPrettyTrueQSuggester: t.procedure
    .input(
      type({
        q: 'string',
        suggester: 'string',
        'size?': 'number.integer',
        format: "'sdk'",
        pretty: "'true'",
      }),
    )
    .output(SuggestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130101DocumentsBatchFormatSdkContentType: t.procedure
    .input(
      type({
        format: "'sdk'",
        documents: type('string').describe('A batch of documents formatted in JSON or HTML.'),
      }),
    )
    .output(UploadDocumentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
