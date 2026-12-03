import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const templatesRouter = t.router({
  postTemplatesTemplateTokenCompile: t.procedure
    .input(
      type({
        'template-token': 'string',
        'doc-url-expires-in?': 'number.integer',
        'latex-compiler?': "'pdflatex' | 'lualatex'",
        'latex-runs ?': 'number.integer >= 1 & number.integer <= 3',
        'main-file-name?': 'string',
        'doc-file-name?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
