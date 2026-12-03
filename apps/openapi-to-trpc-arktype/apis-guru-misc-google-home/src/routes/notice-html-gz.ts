import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const NOTICEHtmlGzRouter = t.router({
  getNOTICEHtmlGz: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
