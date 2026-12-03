import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const announcementsRouter = t.router({
  getAnnouncements: t.procedure
    .output(Paths1GetResponses200ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnnouncements: t.procedure
    .output(
      type({
        'announcement?': type({
          'creation_date?': 'string',
          'description?': 'string',
          'file_internal?': 'string',
          'filename?': 'string',
          'id?': 'string',
          'size?': 'number.integer',
          'src_ip_address?': 'string',
          'url?': type({ 'download?': 'string', 'href?': 'string', 'title?': 'string' }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
