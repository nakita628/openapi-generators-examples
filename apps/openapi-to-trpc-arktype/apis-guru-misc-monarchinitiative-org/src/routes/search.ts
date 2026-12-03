import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AutocompleteResultsSchema, LayResultsSchema, SearchResultSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchEntityAutocompleteTerm: t.procedure
    .input(
      type({
        term: 'string',
        'fq?': 'string[]',
        'category?': 'string[]',
        'prefix?': 'string[]',
        'include_eqs?': 'boolean',
        'boost_fx?': 'string[]',
        'boost_q?': 'string[]',
        'taxon?': 'string[]',
        'rows?': 'number.integer',
        'start?': 'string',
        'highlight_class?': 'string',
        'min_match?': 'string',
        'exclude_groups?': 'boolean',
        'minimal_tokenizer?': 'boolean',
      }),
    )
    .output(AutocompleteResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchEntityHpoPlTerm: t.procedure
    .input(
      type({
        term: 'string',
        'rows?': 'number.integer',
        'start?': 'string',
        'phenotype_group?': 'string',
        'phenotype_group_label?': 'string',
        'anatomical_system?': 'string',
        'anatomical_system_label?': 'string',
        'highlight_class?': 'string',
      }),
    )
    .output(LayResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchEntityTerm: t.procedure
    .input(
      type({
        term: 'string',
        'fq?': 'string[]',
        'category?': 'string[]',
        'prefix?': 'string[]',
        'include_eqs?': 'boolean',
        'boost_fx?': 'string[]',
        'boost_q?': 'string[]',
        'taxon?': 'string[]',
        'rows?': 'number.integer',
        'start?': 'string',
        'highlight_class?': 'string',
        'min_match?': 'string',
        'exclude_groups?': 'boolean',
        'minimal_tokenizer?': 'boolean',
      }),
    )
    .output(SearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
