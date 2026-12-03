import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EntityAnnotationResultSchema } from '../components'

const t = initTRPC.create()

export const nlpRouter = t.router({
  getNlpAnnotate: t.procedure
    .input(
      type({
        'content?': 'string',
        'include_category?': 'string[]',
        'exclude_category?': 'string[]',
        'min_length?': 'string',
        'longest_only?': 'boolean',
        'include_abbreviation?': 'boolean',
        'include_acronym?': 'boolean',
        'include_numbers?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNlpAnnotate: t.procedure
    .input(
      type({
        'content?': 'string',
        'include_category?': 'string[]',
        'exclude_category?': 'string[]',
        'min_length?': 'string',
        'longest_only?': 'boolean',
        'include_abbreviation?': 'boolean',
        'include_acronym?': 'boolean',
        'include_numbers?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNlpAnnotateEntities: t.procedure
    .input(
      type({
        'content?': 'string',
        'include_category?': 'string[]',
        'exclude_category?': 'string[]',
        'min_length?': 'string',
        'longest_only?': 'boolean',
        'include_abbreviation?': 'boolean',
        'include_acronym?': 'boolean',
        'include_numbers?': 'boolean',
      }),
    )
    .output(EntityAnnotationResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNlpAnnotateEntities: t.procedure
    .input(
      type({
        'content?': 'string',
        'include_category?': 'string[]',
        'exclude_category?': 'string[]',
        'min_length?': 'string',
        'longest_only?': 'boolean',
        'include_abbreviation?': 'boolean',
        'include_acronym?': 'boolean',
        'include_numbers?': 'boolean',
      }),
    )
    .output(EntityAnnotationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
