import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const notesRouter = t.router({
  getNotes: t.procedure
    .input(
      type({
        'target.id': type('string').describe('ID of the order.'),
        'perPage?': type('number.integer').describe('Number of notes per page. Maximum: 30.'),
        'page?': type('number.integer').describe('Number of the page to be retrieved.'),
        'reason?': 'string',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotes: t.procedure
    .input(
      type({
        description: type('string').describe(
          'Note description. Maximum number of characters: 2000.',
        ),
        domain: type('string').describe('Note domain.'),
        target: type({
          'id?': type('string').describe('Target ID.'),
          'type?': type('string').describe('Target type.'),
          'url?': type('string').describe('Target URL.'),
        }).describe('Target.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotesNoteId: t.procedure
    .input(type({ noteId: type('string').describe("Note's ID."), 'reason?': 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
