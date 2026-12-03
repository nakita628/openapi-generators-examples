import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DraftSchema, JsonSuccessBaseSchema, JsonSuccessSchema } from '../components'

const t = initTRPC.create()

export const draftsRouter = t.router({
  getDrafts: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'count?': type('number.integer').describe(
            'The number of drafts the user currently has. Also the\nnumber of drafts returned under "drafts".\n',
          ),
          'drafts?': type(DraftSchema)
            .array()
            .describe(
              "Returns all of the current user's drafts, in order of last edit time\n(with the most recently edited draft appearing first).\n",
            ),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrafts: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'ids?': type('number.integer[]').describe(
            'An array of the IDs for the drafts that were just created in the same\norder as they were submitted.\n',
          ),
          '+': 'reject',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDraftsDraftId: t.procedure
    .input(type({ draft_id: 'number.integer' }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDraftsDraftId: t.procedure
    .input(type({ draft_id: 'number.integer' }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
