import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeletedNoteObjectSchema, NoteSchema } from '../components'

const t = initTRPC.create()

export const notesRouter = t.router({
  getNotesNoteId: t.procedure
    .input(type({ note_id: 'string' }))
    .output(NoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotesNoteId: t.procedure
    .input(type({ note_id: 'string' }))
    .output(DeletedNoteObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
