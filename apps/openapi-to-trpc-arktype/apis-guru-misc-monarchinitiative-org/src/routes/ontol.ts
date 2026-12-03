import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ontolRouter = t.router({
  getOntolIdentifier: t.procedure.input(type({ label: 'string[]' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOntolIdentifier: t.procedure.input(type({ label: 'string[]' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOntolInformationContentSubjectCategoryObjectCategorySubjectTaxon: t.procedure
    .input(
      type({
        subject_category: 'string',
        object_category: 'string',
        subject_taxon: 'string',
        'evidence?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntolLabeler: t.procedure.input(type({ id: 'string[]' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOntolSubgraphOntologyNode: t.procedure
    .input(
      type({
        node: 'string',
        ontology: 'string',
        'cnode?': 'string[]',
        'include_ancestors?': 'boolean',
        'include_descendants?': 'boolean',
        'relation?': 'string[]',
        'include_meta?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOntolSubgraphOntologyNode: t.procedure
    .input(
      type({
        node: 'string',
        ontology: 'string',
        'cnode?': 'string[]',
        'include_ancestors?': 'boolean',
        'include_descendants?': 'boolean',
        'relation?': 'string[]',
        'include_meta?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
