import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { JsonSuccessBaseSchema, JsonSuccessSchema, SavedSnippetSchema } from '../components'

const t = initTRPC.create()

export const savedSnippetsRouter = t.router({
  getSavedSnippets: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'saved_snippets?': type(SavedSnippetSchema)
            .array()
            .describe(
              "An array of dictionaries containing data on all of the current user's\nsaved snippets.\n",
            ),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSavedSnippets: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'saved_snippet_id?': type('number.integer').describe(
            'The unique ID of the saved snippet created.\n',
          ),
          '+': 'reject',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSavedSnippetsSavedSnippetId: t.procedure
    .input(type({ saved_snippet_id: 'number.integer' }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSavedSnippetsSavedSnippetId: t.procedure
    .input(type({ saved_snippet_id: 'number.integer' }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
